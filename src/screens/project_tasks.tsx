import React, { useState, useEffect, useRef} from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ScrollView,} from "react-native";
import { AppBar } from "../components/appbar";
import { Colors } from "../components/app_color";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store/timer_store";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { 
  startTimer, 
  stopTimer, 
  pauseTimer, 
  resumeTimer, 
  setTitle, 
  resetTimer, 
  updateTimer 
} from "../redux/action/tasks_timer_action";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { ProjectTaskSheet } from "../components/style_sheet/project_task_stylesheet";
import { BeautifulAlert } from "../components/custom_alert";
import { CustomTextInput } from "../components/input_text";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


export const TimerTaskScreen = ({ navigation, route }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const timer = useSelector((state: RootState) => state.timer);
  const [title, setLocalTitle] = useState(timer.title);
  const [records, setRecords] = useState<any>([]);
  const tasks = useSelector((state: RootState) => state.tasks.tasks) || [];
  const { taskId, taskTitle } = route.params;
  const intervalRef = useRef<any>(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");  
  const currentTask = tasks.find((task: any) => task.id === taskId);
  const isTaskComplete = currentTask?.status === "Complete";
  const [search, setSearch] = useState("");
  const [isTimerInputFocused, setIsTimerInputFocused] = useState(false);


  const showAlert = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  // Filter records based on search query
  const filteredRecords = records.filter((record: any) => {
    const searchText = search.toLowerCase();
    return record.title.toLowerCase().includes(searchText);
  });   
  
  useEffect(() => {
    const loadRecords = async () => {
      const stored = await AsyncStorage.getItem(`timerRecords-${taskId}`);
      if (stored) setRecords(JSON.parse(stored));
    };
    loadRecords();
  }, [taskId]);

  const getElapsedTime = () => {
    if (!timer.startTimestamp) return { hours: 0, minutes: 0, seconds: 0 };
    
    const now = timer.isPaused ? timer.pauseTimestamp : Date.now();
    const elapsed = Math.floor((now - timer.startTimestamp - timer.totalPausedTime) / 1000);
    
    const hours = Math.floor(elapsed / 3600);
    const minutes = Math.floor((elapsed % 3600) / 60);
    const seconds = elapsed % 60;
    
    return { hours, minutes, seconds };
  };

  const format12Hour = (dateString: Date) => {
    const date = new Date(dateString);
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
  
    hours = hours % 12;
    if (hours === 0) hours = 12;
    return {
      time: `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`,
      period: ampm
    };
  };

  const autoStopTimer = async () => {
    if (!timer.running) return;

    const stopTimeMs = Date.now();
    const elapsed = getElapsedTime();
    
    const startTimeFormatted = timer.startTimestamp ? format12Hour(new Date(timer.startTimestamp)) : { time: "--:--:--", period: "" };
    const stopTimeFormatted = format12Hour(new Date(stopTimeMs));
    
    const newRecord = {
      title: title || "Auto-saved",
      startTime: startTimeFormatted.time,
      startPeriod: startTimeFormatted.period,
      stopTime: stopTimeFormatted.time,
      stopPeriod: stopTimeFormatted.period,
      totalTime: `${String(elapsed.hours).padStart(2,"0")}:${String(elapsed.minutes).padStart(2,"0")}:${String(elapsed.seconds).padStart(2,"0")}`,
    };

    const stored = await AsyncStorage.getItem(`timerRecords-${taskId}`);
    const existingRecords = stored ? JSON.parse(stored) : [];
    const updatedRecords = [newRecord, ...existingRecords];
    
    setRecords(updatedRecords);
    await AsyncStorage.setItem(`timerRecords-${taskId}`, JSON.stringify(updatedRecords));

    let totalSecondsAll = 0;
    updatedRecords.forEach((rec: any) => {
      const [h, m, s] = rec.totalTime.split(":").map(Number);
      totalSecondsAll += h * 3600 + m * 60 + s;
    });

    const totalHours = Math.floor(totalSecondsAll / 3600);
    const totalMinutes = Math.floor((totalSecondsAll % 3600) / 60);
    const totalSecs = totalSecondsAll % 60;

    const formattedTotal = `${String(totalHours).padStart(2, "0")}:${String(totalMinutes).padStart(2, "0")}:${String(totalSecs).padStart(2, "0")}`;

    await AsyncStorage.setItem(`taskTotalTime-${taskId}`, formattedTotal);
    await AsyncStorage.removeItem(`timerState-${taskId}`);

    dispatch(resetTimer());
    setLocalTitle("");
    dispatch(setTitle(""));

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      const loadTimerState = async () => {
        try {
          const currentTaskData = tasks.find((task: any) => task.id === taskId);
          
          if (currentTaskData?.status === "Complete" && timer.running) {
            await autoStopTimer();
            return;
          }

          const savedState = await AsyncStorage.getItem(`timerState-${taskId}`);
          
          if (savedState) {
            const state = JSON.parse(savedState);
            
            if (currentTaskData?.status === "Complete" && state.running) {
              await autoStopTimer();
              return;
            }
            
            setLocalTitle(state.title || "");
            dispatch(setTitle(state.title || ""));
            
            if (state.running && currentTaskData?.status !== "Complete") {
              dispatch(startTimer(state.startTimestamp));
              
              if (state.isPaused) {
                dispatch(pauseTimer(state.pauseTimestamp));
              } else {
                dispatch(updateTimer());
                
                if (intervalRef.current) clearInterval(intervalRef.current);
                intervalRef.current = setInterval(() => {
                  dispatch(updateTimer());
                }, 1000);
              }
            }
          } else {
            // If no saved state, clear the title
            setLocalTitle("");
            dispatch(setTitle(""));
          }
        } catch (error) {
          console.log("Error loading timer state:", error);
        }
      };

      loadTimerState();

      return () => {
        // timer title reset
        if (!timer.running) {
          setLocalTitle("");
          dispatch(setTitle(""));
        }
      };
    }, [taskId, tasks])
  );

  useEffect(() => {
    const saveTimerState = async () => {
      try {
        if (timer.running) {
          const state = {
            title,
            running: timer.running,
            isPaused: timer.isPaused,
            startTimestamp: timer.startTimestamp,
            pauseTimestamp: timer.pauseTimestamp,
            totalPausedTime: timer.totalPausedTime,
            hours: timer.hours,
            minutes: timer.minutes,
            seconds: timer.seconds
          };
          await AsyncStorage.setItem(`timerState-${taskId}`, JSON.stringify(state));
        } else {
          await AsyncStorage.removeItem(`timerState-${taskId}`);
        }
      } catch (error) {
        console.log("Error saving timer state:", error);
      }
    };

    saveTimerState();
  }, [timer, title, taskId]);

  useEffect(() => {
    const checkTaskStatus = async () => {
      if (isTaskComplete && timer.running) {
        await autoStopTimer();
      }
    };

    checkTaskStatus();
  }, [isTaskComplete, timer.running]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleStart = () => {
    const inputTitle = title?.trim();  

    if (!inputTitle) {
      showAlert("Title Required", "Please enter a project task before saving.");
      return;
    }

    if (!timer.running) {
      const now = Date.now();
      dispatch(startTimer(now));

      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        dispatch(updateTimer());
      }, 1000);
    } else if (timer.isPaused) {
      const now = Date.now();
      dispatch(resumeTimer(now));
      
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        dispatch(updateTimer());
      }, 1000);
    }
  };

  const handlePause = () => {
    if (!timer.running || timer.isPaused) return;

    const now = Date.now();
    dispatch(pauseTimer(now));

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleStop = async () => {
    if (!timer.running) return;

    const stopTimeMs = Date.now();
    const elapsed = getElapsedTime();
    
    const startTimeFormatted = timer.startTimestamp ? format12Hour(new Date(timer.startTimestamp)) : { time: "--:--:--", period: "" };
    const stopTimeFormatted = format12Hour(new Date(stopTimeMs));
    
    const newRecord = {
      title: title || "Untitled",
      startTime: startTimeFormatted.time,
      startPeriod: startTimeFormatted.period,
      stopTime: stopTimeFormatted.time,
      stopPeriod: stopTimeFormatted.period,
      totalTime: `${String(elapsed.hours).padStart(2,"0")}:${String(elapsed.minutes).padStart(2,"0")}:${String(elapsed.seconds).padStart(2,"0")}`,
    };

    const updatedRecords = [newRecord, ...records];
    setRecords(updatedRecords);
    await AsyncStorage.setItem(`timerRecords-${taskId}`, JSON.stringify(updatedRecords));

    let totalSecondsAll = 0;
    updatedRecords.forEach((rec: any) => {
      const [h, m, s] = rec.totalTime.split(":").map(Number);
      totalSecondsAll += h * 3600 + m * 60 + s;
    });

    const totalHours = Math.floor(totalSecondsAll / 3600);
    const totalMinutes = Math.floor((totalSecondsAll % 3600) / 60);
    const totalSecs = totalSecondsAll % 60;

    const formattedTotal = `${String(totalHours).padStart(2, "0")}:${String(totalMinutes).padStart(2, "0")}:${String(totalSecs).padStart(2, "0")}`;

    await AsyncStorage.setItem(`taskTotalTime-${taskId}`, formattedTotal);
    await AsyncStorage.removeItem(`timerState-${taskId}`);

    dispatch(resetTimer());
    setLocalTitle("");
    dispatch(setTitle(""));

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleTitleChange = (text: string) => {
    setLocalTitle(text);
    dispatch(setTitle(text));
  };

  const renderRecord = ({ item }: { item: any}) => (
    <View style={ProjectTaskSheet.recordRowCard}>
  <View style={ProjectTaskSheet.titleColumn}>
    <Text style={ProjectTaskSheet.recordLabel}>Title</Text>
    <Text style={ProjectTaskSheet.recordValue}>{item.title}</Text>
  </View>
  <View style={ProjectTaskSheet.smallColumn}>
    <Text style={ProjectTaskSheet.recordLabel}>Start</Text>
    <Text style={ProjectTaskSheet.recordValue}>{item.startTime}</Text>
    <Text style={ProjectTaskSheet.periodText}>{item.startPeriod}</Text>
  </View>
  <View style={ProjectTaskSheet.smallColumn}>
    <Text style={ProjectTaskSheet.recordLabel}>Stop</Text>
    <Text style={ProjectTaskSheet.recordValue}>{item.stopTime}</Text>
    <Text style={ProjectTaskSheet.periodText}>{item.stopPeriod}</Text>
  </View>
  <View style={ProjectTaskSheet.smallColumn}>
    <Text style={ProjectTaskSheet.recordLabel}>Total</Text>
    <Text style={ProjectTaskSheet.recordValue}>h:m:s</Text>
    <Text style={ProjectTaskSheet.recordValue}>{item.totalTime}</Text>
  </View>
</View>

  );

  const getTotalRecordedTime = () => {
    let totalSeconds = 0;

    records.forEach((rec: any) => {
      const [h, m, s] = rec.totalTime.split(":").map(Number);
      totalSeconds += h * 3600 + m * 60 + s;
    });

    if (timer.running) {
      const currentElapsed = getElapsedTime();
      totalSeconds += currentElapsed.hours * 3600 + currentElapsed.minutes * 60 + currentElapsed.seconds;
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const displayTime = timer.running ? getElapsedTime() : { hours: timer.hours, minutes: timer.minutes, seconds: timer.seconds };

  return (
    <SafeAreaProvider>
    <SafeAreaView  style={{ flex: 1, backgroundColor: Colors.background }}>
      <AppBar
        title={`${taskTitle} Tasks`}
        leftIcon={
          <Icon
            name="arrow-back"
            size={26}
            color="#fff"
            onPress={() => navigation.goBack()}
          />
        }
      />

      {isTaskComplete && (
        <View style={ProjectTaskSheet.completeBanner}>
          <Icon name="check-circle" size={24} color="#fff" />
          <Text style={ProjectTaskSheet.completeText}>This task is marked as complete</Text>
        </View>
      )}

      {/* Total Task Time Section */}
      <View style={ProjectTaskSheet.summaryCard}>
        <Text style={ProjectTaskSheet.summaryLabel}>Total Task Time</Text>
        <Text style={ProjectTaskSheet.summaryValue}>{getTotalRecordedTime()}</Text>
      </View>

      {/* Search Input */}
      <View style={{ paddingHorizontal: wp("3%")}}>
        <CustomTextInput
          placeholder="Search Task"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Records List */}
      <FlatList
        data={filteredRecords}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderRecord}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 15, paddingTop: 10, paddingBottom: 10 }}
        ListEmptyComponent={
          search ? (
            <View style={{ padding: 20, alignItems: 'center' }}>
              <Text style={{ color: '#999', fontSize: hp("2%") }}>
                No tasks found matching "{search}"
              </Text>
            </View>
          ) : null
        }
      />

      {/* Timer Card at Bottom with KeyboardAvoidingView */}
      <KeyboardAvoidingView
        behavior="position"
        keyboardVerticalOffset={-10}
        enabled={isTimerInputFocused}
      >
        <View style={ProjectTaskSheet.card}>
          <TextInput
            style={[ProjectTaskSheet.input, isTaskComplete && ProjectTaskSheet.inputDisabled]}
            placeholder="Enter Task Title"
            placeholderTextColor="#777"
            value={title}
            onChangeText={handleTitleChange}
            onFocus={() => setIsTimerInputFocused(true)}
            onBlur={() => setIsTimerInputFocused(false)}
            editable={!isTaskComplete}
          />

          <View style={ProjectTaskSheet.row}>
            <Text style={ProjectTaskSheet.timerText}>
              {String(displayTime.hours).padStart(2, "0")}:
              {String(displayTime.minutes).padStart(2, "0")}:
              {String(displayTime.seconds).padStart(2, "0")}
            </Text>

            <View style={{ flexDirection: "row" }}>
  { !timer.running ? (
    // Timer not started yet
    <TouchableOpacity
      style={[ProjectTaskSheet.startBtn, isTaskComplete && ProjectTaskSheet.btnDisabled]}
      onPress={handleStart}
      disabled={isTaskComplete}
    >
      <Text style={ProjectTaskSheet.btnText}>Start</Text>
    </TouchableOpacity>
  ) : timer.isPaused ? (
    // Timer paused
    <TouchableOpacity
      style={[ProjectTaskSheet.startBtn, isTaskComplete && ProjectTaskSheet.btnDisabled]}
      onPress={handleStart} // same handler resumes the timer
      disabled={isTaskComplete}
    >
      <Text style={ProjectTaskSheet.btnText}>Resume</Text>
    </TouchableOpacity>
  ) : (
    // Timer running
    <TouchableOpacity
      style={[ProjectTaskSheet.startBtn, isTaskComplete && ProjectTaskSheet.btnDisabled]}
      onPress={handlePause}
      disabled={isTaskComplete}
    >
      <Text style={ProjectTaskSheet.btnText}>Pause</Text>
    </TouchableOpacity>
  )}

  <TouchableOpacity
    style={[ProjectTaskSheet.stopBtn, isTaskComplete && ProjectTaskSheet.btnDisabled]}
    onPress={handleStop}
    disabled={isTaskComplete && !timer.running}
  >
    <Text style={ProjectTaskSheet.btnText}>Stop</Text>
  </TouchableOpacity>
</View>

          </View>
        </View>
      </KeyboardAvoidingView>

      <BeautifulAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </SafeAreaView>
    </SafeAreaProvider>
  );
};