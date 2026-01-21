import React from "react";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { MainToDoScreen } from "./main_app";
// import { AddTask } from "./add_tasks";
// import { TaskDetail } from "./task_detail";
import { AwsomeTaskScreen } from "./awsome_project";
import { TimerTaskScreen } from "./project_tasks";
// import { Provider } from "react-redux";
// import { store } from "../redux/store/timer_store";
             

const Stack = createNativeStackNavigator();

export const AppStack = () => {
  return (    
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* <Stack.Screen name="MainToDo" component={MainToDoScreen} />
      <Stack.Screen name="AddTask" component={AddTask} />
      <Stack.Screen name="TaskDetail" component={TaskDetail} /> */}
      <Stack.Screen name="AwsomeTaskScreen" component={AwsomeTaskScreen}/>
      <Stack.Screen name="TimerTaskScreen" component={TimerTaskScreen} />
    </Stack.Navigator>
    
  );
};
