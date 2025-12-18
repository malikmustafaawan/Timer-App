import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import { AppTextStyles } from "../components/style_sheet/text_stylesheet";
import { Colors } from "../components/app_color";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppButton from "../components/button";
import { AppButtonStyles } from "../components/style_sheet/button_stylesheet";
import { useState } from "react";
import { CustomTextInput } from "../components/input_text";
import { AppStyles } from "../components/style_sheet/show_list";
import { AppText } from "../components/text";
import { useLocalDataBase } from "../database/local_database";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { AppBar } from "../components/appbar";
import Icon from "react-native-vector-icons/Ionicons";

const Stack = createNativeStackNavigator();

export const MainToDoScreen = ({ navigation }: any) => {

  const { tasks, setTasks } = useLocalDataBase();
  const [search, setSearch] = useState("");
  const [multiSelect, setMultiSelect] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showActionButtons, setShowActionButtons] = useState(false);

  const addTask = (newTask: any) => {
    setTasks((params) => [...params, newTask]);
  };

  const priorityOrder = { High: 1, Medium: 2, Low: 3 };

  const filterTask = tasks
    .filter((task) => {
      const text = search.toLowerCase();
      return (
        task.title.toLowerCase().includes(text) ||
        task.priority.toLowerCase().includes(text)
      );
    })
    .sort(
      (a, b) =>
        priorityOrder[a.priority as keyof typeof priorityOrder] -
        priorityOrder[b.priority as keyof typeof priorityOrder]
    );

  const toggleSelect = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const deleteSelected = () => {
    if (selectedItems.length === 0) return;

    Alert.alert(
      "Delete Tasks",
      `Are you sure you want to delete ${selectedItems.length} task(s)?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setTasks(tasks.filter((t) => !selectedItems.includes(t.id)));
            setSelectedItems([]);
            setMultiSelect(false);
            setShowActionButtons(false);
          },
        },
      ]
    );
  };

  const cancelSelection = () => {
    setSelectedItems([]);
    setMultiSelect(false);
    setShowActionButtons(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>

      <AppBar   title = 'ToDo App' rightIcon={<Icon style={{alignItems:'flex-end',}} name="arrow-forward-circle-outline" size={26} color="#fff" onPress={() => navigation.navigate("AwsomeTaskScreen")}/>}
      />

      <View style={{ paddingHorizontal: wp("4%"), paddingTop: hp("1%") }}>
        <CustomTextInput
          placeholder="Search Task"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {showActionButtons && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: wp("3%"),
          }}
        >
          <AppText style={{ fontSize: hp("2%") }}>
            Selected: {selectedItems.length}
          </AppText>

          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              style={{
                backgroundColor: "red",
                paddingVertical: hp("1.2%"),
                paddingHorizontal: wp("4%"),
                borderRadius: wp("2%"),
              }}
              onPress={deleteSelected}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>Delete</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: "gray",
                paddingVertical: hp("1.2%"),
                paddingHorizontal: wp("4%"),
                borderRadius: wp("2%"),
                marginLeft: wp("2%"),
              }}
              onPress={cancelSelection}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <FlatList
        data={filterTask}
        keyExtractor={(item) => item.id}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp("6%"),paddingHorizontal: wp("4%") }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onLongPress={() => {
              setMultiSelect(true);
              setShowActionButtons(true);
            }}
            onPress={() => {
              if (multiSelect) return toggleSelect(item.id);

              navigation.navigate("TaskDetail", {
                task: item,
                updateTask: (updated: any) =>
                  setTasks((prev) =>
                    prev.map((t) => (t.id === updated.id ? updated : t))
                  ),
                deleteTask: (id: string) =>
                  setTasks((prev) => prev.filter((t) => t.id !== id)),
              });
            }}
          >
            <View
              style={[
                AppStyles.taskCard,
                {
                  flexDirection: "row",
                  alignItems: "center",
                  padding: wp("3%"),
                  marginVertical: hp("0.5%"),
                },
              ]}
            >
              {multiSelect && (
                <TouchableOpacity onPress={() => toggleSelect(item.id)}>
                  <View
                    style={{
                      width: wp("6%"),
                      height: wp("6%"),
                      borderRadius: wp("1%"),
                      borderWidth: 2,
                      borderColor: "#333",
                      marginRight: wp("3%"),
                      backgroundColor: selectedItems.includes(item.id)
                        ? "#9395D3"
                        : "#fff",
                    }}
                  />
                </TouchableOpacity>
              )}

              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <AppText
                    numberOfLines={1}
                    style={[
                      AppTextStyles.fontSize,
                      { maxWidth: wp("35%"), fontSize: hp("3%") },
                    ]}
                  >
                    {item.title}
                  </AppText>

                  <AppText
                    style={[AppTextStyles.desFontSize, { fontSize: hp("2%") }]}
                  >
                    Due: {item.dueDate}
                  </AppText>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: hp("0.5%"),
                  }}
                >
                  <AppText
                    numberOfLines={1}
                    style={{ maxWidth: wp("35%"), fontSize: hp("1.8%") }}
                  >
                    {item.description}
                  </AppText>

                  <View style={{ flexDirection: "row" }}>
                    <View style={[AppTextStyles.priorityContainer]}>
                      <AppText
                        style={{
                          fontSize: hp("1.5%"),
                          color: item.completed ? "green" : "red",
                        }}
                      >
                        {item.completed ? "Completed" : "Pending"}
                      </AppText>
                    </View>

                    <View
                      style={[
                        AppTextStyles.priorityContainer,
                        {
                          backgroundColor:
                            item.priority === "High"
                              ? "#FF6B6B"
                              : item.priority === "Medium"
                              ? "#FFD93D"
                              : "#6BCB77",
                          paddingHorizontal: wp("3%"),
                        },
                      ]}
                    >
                      <AppText
                        style={[
                          AppTextStyles.priorityText,
                          { fontSize: hp("1.5%") },
                        ]}
                      >
                        {item.priority}
                      </AppText>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {!multiSelect && (
        <View
          style={{
            position: "absolute",
            bottom: hp("3%"),
            right: wp("5%"),
            pointerEvents: "box-none",
          }}
        >
          <AppButton
            title="+"
            color={Colors.buttonColor}
            height={hp("7%")}
            width={wp("15%")}
            style={AppButtonStyles.floatingButton}
            onPress={() => navigation.navigate("AddTask", { addTask })}
          />
        </View>
      )}
    </View>
  );
};
