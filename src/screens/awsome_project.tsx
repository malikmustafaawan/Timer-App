import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Modal, Alert } from "react-native";
import { Colors } from "../components/app_color";
import { AppBar } from "../components/appbar";
import AppButton from "../components/button";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useSelector, useDispatch } from "react-redux";
import { loadTasks, addTask, toggleStatus, deleteTask } from "../redux/action/awesome_task_action";
import { RootState } from "../redux/store/timer_store";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AwesomeProjectSheet } from "../components/style_sheet/awesome_project_stylesheet";
import { BeautifulAlert } from "../components/custom_alert";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


export const AwsomeTaskScreen = ({ navigation }: any) => {

  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTitleError, setNewTitleError] = useState('');
  const [newDescriptionError, setNewDescriptionError] = useState('');
  const [newDescription, setNewDescription] = useState("");
  const tasks = useSelector((state: RootState) => state.tasks.tasks) || [];
  const [taskTotalTime, setTaskTotalTime] = useState<any>({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [selectedTaskTitle, setSelectedTaskTitle] = useState<string>("");
  const [isDeleteAction, setIsDeleteAction] = useState(false);


  const showAlert = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  useEffect(() => {
    const loadTimes = async () => {
      const allTimes: any = {};

      for (let task of tasks) {
        const savedTime = await AsyncStorage.getItem(`taskTotalTime-${task.id}`);
        allTimes[task.id] = savedTime || "00:00:00";
      }

      setTaskTotalTime(allTimes);
    };

    if (tasks.length > 0) {
      loadTimes();
    }
  }, [tasks]);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(loadTasks() as any);
    }, [])
  );

  // Reset modal state when closing
  const handleCloseModal = () => {
    setShowModal(false);
    setNewTitle("");
    setNewDescription("");
    setNewTitleError("");
    setNewDescriptionError('');
  };

  const handleTitleChange = (text: string) => {
    if (text.length <= 25) {
      setNewTitle(text);
      if (text.trim()) setNewTitleError("");
    } else {
      setNewTitleError("Title must be 25 characters or less");
    }
  };
  const handleDescriptionChange = (text: string) => {
    if (text.length <= 50) {
      setNewDescription(text);
      if (text.trim()) setNewDescriptionError("");
    } else {
      setNewDescriptionError("Title must be 50 characters or less");
    }
  };

  const saveTaskHandler = () => {
    
    setNewTitleError('');
    setNewDescriptionError('');

    if(!newTitle.trim()){
      setNewTitleError('Title is required');
      return;
    }

    if (newTitle.length > 30) {
      setNewTitleError('Title must be 25 characters or less');
      return;
    }
    
    if (newDescription.length > 50) {
      setNewDescriptionError('Description must be 50 characters or less');
      return;
    }

    const newTask = { 
      id: Date.now().toString(), 
      title: newTitle, 
      description: newDescription, 
      status: "Pending", 
      day: 0, 
      hours: 0,
      min:0, 
    };
    dispatch(addTask(newTask) as any);
    handleCloseModal();
  };

  const handleDeleteTask = (taskId: string, taskTitle: string) => {
    setSelectedTaskId(taskId);
    setSelectedTaskTitle(taskTitle);
    setAlertTitle("Delete Project");
    setAlertMessage(`Are you sure you want to delete "${taskTitle}"`);
    setAlertVisible(true);
    setIsDeleteAction(true);
  };

  const handleConfirmDelete = () => {
    if (selectedTaskId) {
      dispatch(deleteTask(selectedTaskId) as any);
      setAlertVisible(false);
      setSelectedTaskId(null);
      setSelectedTaskTitle("");
      setIsDeleteAction(false);
    }
  };

  const handleStatusToggle = (taskId: string, taskTitle: string, currentStatus: string) => {
  // Only allow changing from Pending to Complete, not the other way
  if (currentStatus === "Pending") {
    setSelectedTaskId(taskId);
    setSelectedTaskTitle(taskTitle);
    setAlertTitle("Complete Project");
    setAlertMessage(`Are you sure you want to mark "${taskTitle}" as complete? If you complete your project it cannot reset again. Any running timer will be stopped automatically.`);
    setAlertVisible(true);
    setIsDeleteAction(false);
  }
  // If status is "Complete", do nothing (button click is ignored)
};

const handleConfirmComplete = () => {
  if (selectedTaskId) {
    dispatch(toggleStatus(selectedTaskId) as any);
    setAlertVisible(false);
    setSelectedTaskId(null);
    setSelectedTaskTitle("");
    setIsDeleteAction(false);
  }
};

  const handleCancelComplete = () => {
    setAlertVisible(false);
    setSelectedTaskId(null);
    setSelectedTaskTitle("");
    setIsDeleteAction(false);
  };

  const formatTimeWithDays = (timeString: string) => {
    const [hours, minutes, seconds] = timeString.split(":").map(Number);
    
    const days = Math.floor(hours / 8);
    const remainingHours = hours % 8;
    
    return `${days}d ${remainingHours}h ${minutes}m`;
  };

  return (
    <SafeAreaProvider>
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <AppBar title="Time Tracker" />

      <AppButton
        title="Add Project"
        color={Colors.buttonColor}
        height={hp("7%")}
        width={wp("93%")}
        style={{ alignSelf: "center", marginVertical: hp("2%") }}
        onPress={() => setShowModal(true)}
      />

      <Modal 
        visible={showModal} 
        transparent 
        animationType="slide" 
        onRequestClose={handleCloseModal}
      >
        <View style={AwesomeProjectSheet.modalContainer}>
          <View style={AwesomeProjectSheet.modalBox}>
            <Text style={AwesomeProjectSheet.modalTitle}>Add New Project</Text>
            <Text style={AwesomeProjectSheet.inputLabel}>Project Title</Text>
            <TextInput 
              style={[AwesomeProjectSheet.modalInput, newTitleError ? { borderColor: "red", borderWidth: 1 } : {}]} 
              placeholder="Project Title" 
              value={newTitle}
              maxLength={25}
              onChangeText={handleTitleChange} 
            />
            <Text style={AwesomeProjectSheet.characterCount}>
              {newTitle.length}/25
            </Text>
            {newTitleError ? (
              <Text style={AwesomeProjectSheet.errorText}>
                {newTitleError}
              </Text>
            ) : null}
            <Text style={AwesomeProjectSheet.inputLabel}>Project Description</Text>
            <TextInput
  style={[
    AwesomeProjectSheet.modalInput,
    { height: 80, textAlignVertical: "top" }, 
    newDescriptionError ? { borderColor: "red", borderWidth: 1 } : {}
  ]}
  placeholder="Project Description"
  value={newDescription}
  onChangeText={handleDescriptionChange} 
  multiline
  maxLength={50}
/>

            <Text style={AwesomeProjectSheet.characterCount}>
              {newDescription.length}/50
            </Text>
            {newDescriptionError ? (
              <Text style={AwesomeProjectSheet.errorText}>
                {newDescriptionError}
              </Text>
            ) : null}
            <View style={AwesomeProjectSheet.modalBtns}>
              <TouchableOpacity 
                style={[AwesomeProjectSheet.modalBtn, { backgroundColor: "red" }]} 
                onPress={handleCloseModal}
              >
                <Text style={AwesomeProjectSheet.btnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[AwesomeProjectSheet.modalBtn, { backgroundColor: "green" }]} 
                onPress={saveTaskHandler}
              >
                <Text style={AwesomeProjectSheet.btnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <ScrollView contentContainerStyle={{ paddingBottom: hp("5%") }}>
        {tasks.map((task: any) => {
          return (
            <TouchableOpacity 
              key={task.id} 
              style={AwesomeProjectSheet.card} 
              activeOpacity={0.8}
              onPress={() => navigation.navigate("TimerTaskScreen", { taskId: task.id, taskTitle: task.title, })}
            >
              <View style={AwesomeProjectSheet.row}>
                <Text
                  style={AwesomeProjectSheet.titleText}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {task.title}
                </Text>
                <TouchableOpacity
                  style={[AwesomeProjectSheet.statusBtn, { backgroundColor: task.status === "Pending" ? "red" : "green" }]}
                  onPress={() => handleStatusToggle(task.id, task.title, task.status)}
                >
                  <Text style={{ color: "#fff", fontWeight: "700" }}>{task.status}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDeleteTask(task.id, task.title)}
                  hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                  >
                  <Icon name="delete" size={25} color="black" />
                </TouchableOpacity>
              </View>
              <View style={AwesomeProjectSheet.row}>
                <Text 
                  numberOfLines={2}
                  style={{ maxWidth: wp("50%"), fontSize: hp("1.8%") }}
                >
                  {task.description}
                </Text>
                <Text style={AwesomeProjectSheet.timeText}>
                  {taskTotalTime[task.id] ? formatTimeWithDays(taskTotalTime[task.id]) : "0d 0h 0m"}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      
      <BeautifulAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        confirmText="OK"
        cancelText="Cancel"
        iconName={isDeleteAction ? "delete-forever" : "check-circle"}
        iconColor={isDeleteAction ? "#FF5252" : "#4CAF50"}
        onConfirm={isDeleteAction ? handleConfirmDelete : handleConfirmComplete}
        onClose={handleCancelComplete}
      />
    </SafeAreaView>
    </SafeAreaProvider>
  );
};