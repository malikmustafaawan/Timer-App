import { ScrollView, View } from "react-native"
import { AppTextStyles } from "../components/style_sheet/text_stylesheet"
import { Colors } from "../components/app_color"
import { AppText } from "../components/text"
import React, { useState } from "react"
import { CustomTextInput } from "../components/input_text"
import AppButton from "../components/button"
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { AppBar } from "../components/appbar"


export const TaskDetail=({route,navigation}:any)=>{

  const { task, updateTask } = route.params;
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [dueDate, setDueDate] = useState(task.dueDate);
  const [priority, setPriority] = useState(task.priority);
  const [completed, setCompleted] = useState(task.completed );
  const [category, setCategory] = useState(task.category);

  const handleUpdate = () => {
    const updatedTask = {
      id: Date.now().toString(),
      ...task,
      title,
      description,
      dueDate,
      priority,
      category,
      completed : false,
    };
    updateTask(updatedTask);
    navigation.goBack();
  };

  // const handleDelete = () => {
  //   Alert.alert(
  //     "Delete Task",
  //     "Are you sure you want to delete this task?",
  //     [
  //       { text: "Cancel", style: "cancel" },
  //       {
  //         text: "Delete",
  //         style: "destructive",
  //         onPress: () => {
  //           deleteTask(task.id);
  //           navigation.goBack();
  //         },
  //       },
  //     ]
  //   );
  // };

  const handleComplete = () => {
  const updatedTask = { ...task, completed: true };
  updateTask(updatedTask);    
  setCompleted(true);
  navigation.goBack();         
};
    return(
        <View style={{ flex: 1, backgroundColor: Colors.background }}>
          <View >
              <AppBar title="Detail Task" />
          </View>
          
                   
            <ScrollView                    
                    showsVerticalScrollIndicator={false}
                  >
            <View style={AppTextStyles.detailTaskPadding}>
              <AppText value={dueDate} onChangeText={setDueDate}>Due Date:{dueDate}</AppText>
            <AppText style={AppTextStyles.fontSize}>Priority: {priority}</AppText>
            <AppText style={AppTextStyles.fontSize}>Category: {task.category?task.category:'No Category'}</AppText>
            </View>
            <View style={AppTextStyles.detailTaskPadding}>
              <CustomTextInput
             label="Title"
             value={title}
             onChangeText={setTitle}
          />
            <CustomTextInput
            label="Description"
            value={description}
            multiline={true}
            onChangeText={setDescription}
            height={hp('20')}
          />
            </View>
                <View style={AppTextStyles.detailTaskPadding}>
                  <View style={{ marginTop: 20, gap: 15 ,flexDirection:'row' }}>
        <AppButton title="Edit Task" color={Colors.buttonColor} onPress={handleUpdate} height={hp('5%')} width={hp('15%')} />
        
          <AppButton title={completed ? "Completed" : "Complete"}
    color={completed ? "gray" : "green"}
    onPress={completed ? () => {} : handleComplete} height={hp('5%')} width={hp('15%')}/>
          
        
      </View>
                </View>
                <View style={{ marginBottom: hp("6%") }}/>
       </ScrollView>
        </View>
    )
}

