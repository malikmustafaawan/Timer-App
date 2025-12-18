import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View, ScrollView } from "react-native";
import { AppTextStyles } from "../components/style_sheet/text_stylesheet";
import { Colors } from "../components/app_color";
import { CustomTextInput } from "../components/input_text";
import { AppText } from "../components/text";
import AppButton from "../components/button";
import { AppButtonStyles } from "../components/style_sheet/button_stylesheet";
import { Dropdown } from "react-native-element-dropdown";
import DateTimePicker from "@react-native-community/datetimepicker";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { AppBar } from "../components/appbar";

const categoryData = [
  { label: "Personal", value: "Personal" },
  { label: "Work", value: "Work" },
  { label: "Study", value: "Study" },
];

export const AddTask = ({ navigation, route }: any) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateObj, setDateObj] = useState(new Date());

  const getPriorityLabel = (priority: number | null): "Low" | "Medium" | "High" => {
    switch (priority) {
      case 1:
        return "Low";
      case 2:
        return "Medium";
      case 3:
        return "High";
      default:
        return "Medium";
    }
  };

  const handleAdd = () => {
    if (!title.trim()) {
      Alert.alert("Please enter a task title");
      return;
    }
    const wordCount = title.trim().split(/\s+/).length;
  if (wordCount > 100) {
    Alert.alert("Title cannot exceed 100 words");
    return;
  }
    

    if (!selected) {
    Alert.alert("Please select a priority");
    return;
  }

    if (!route.params || !route.params.addTask) {
      console.log("addTask NOT FOUND");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate.trim(),
      priority: getPriorityLabel(selected),
      category: category.trim(),
      status: "Pending",
    };

    route.params.addTask(newTask);
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <AppBar title="Add Task" />

      <ScrollView
        
        showsVerticalScrollIndicator={false}
      >
        <View style={AppTextStyles.detailTaskPadding}>
          <CustomTextInput
          label="Title"
          placeholder="Enter Task"
          value={title}
          onChangeText={(text:any) => {
          const words = text.trim().split(/\s+/);
           if (words.length <= 100) {
           setTitle(text);
        }
      }}
        />
        </View>
        
        <View style={AppTextStyles.detailTaskPadding}>
          <CustomTextInput
    label="Description"
    placeholder="Enter Task Description"
    height={hp('20%')}
    multiline={true}          
    value={description}
    onChangeText={setDescription}
  />
        </View>

        <View style={AppTextStyles.detailTaskPadding}>
          <AppText style={[AppTextStyles.text, { fontSize: hp("1.5%"), }]}>
          Due Date
        </AppText>
        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={{
            height: hp("6%"),
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: wp("2%"),
            justifyContent: "center",
            paddingHorizontal: wp("3%"),
            backgroundColor: Colors.white,
            
          }}
        >
          <Text style={{ color: dueDate ? "#000" : "#999", fontSize: hp("2%") }}>
            {dueDate || "00/00/0000"}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dateObj}
            mode="date"
            display="calendar"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) {
                setDateObj(selectedDate);
                const formatted =
                  selectedDate.getDate().toString().padStart(2, "0") +
                  "/" +
                  (selectedDate.getMonth() + 1).toString().padStart(2, "0") +
                  "/" +
                  selectedDate.getFullYear();
                setDueDate(formatted);
              }
            }}
          />
        )}
        </View>

        <View style={AppTextStyles.detailTaskPadding}>
          <AppText style={[AppTextStyles.text, { fontSize: hp("1.5%")}]}>
          Priority
        </AppText>
        <View style={[AppButtonStyles.rowButton]}>
          <AppButton
            title="Low"
            onPress={() => setSelected(1)}
            color={selected === 1 ? Colors.buttonColor : "#a09d9dff"}
            width={wp('20')}
            height={hp("6%")}
          />
          <AppButton
            title="Medium"
            onPress={() => setSelected(2)}
            color={selected === 2 ? Colors.buttonColor : "#a09d9dff"}
            width={wp('20')}
            height={hp("6%")}
          />
          <AppButton
            title="High"
            onPress={() => setSelected(3)}
            color={selected === 3 ? Colors.buttonColor : "#a09d9dff"}
            width={wp('20')}
            height={hp("6%")}
          />
        </View>
        </View>

          <View style={AppTextStyles.detailTaskPadding}>
            <AppText style={[AppTextStyles.text, { fontSize: hp("1.5%"), }]}>
          Category
        </AppText>
            <Dropdown
          style={{
            height: hp("6%"),
            borderColor: Colors.borderColor,
            borderWidth: 1,
            borderRadius: wp("2%"),
            paddingHorizontal: wp("3%"),
            backgroundColor: Colors.white,
            marginBottom: hp("2%"),
          }}
          placeholderStyle={{ color: "grey", fontSize: hp("2%") }}
          selectedTextStyle={{ color: "black", fontSize: hp("2%") }}
          data={categoryData}
          labelField="label"
          valueField="value"
          placeholder="Select Category"
          value={category}
          onChange={(item) => setCategory(item.value)}
        />

        </View>

        <View style={AppTextStyles.detailTaskPadding}>
             <AppButton
          title="Add Task"
          color={Colors.buttonColor}
          height={hp("6%")}
          
          onPress={handleAdd}
        />
        </View>
        <View style={{ marginBottom: hp("6%") }}/>

        
        
      </ScrollView>
    </View>
  );
};
