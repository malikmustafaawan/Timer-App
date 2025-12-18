import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export const useLocalDataBase = () => {

  const [tasks, setTasks] = useState<any[]>([]);

  const loadTasks = async () => {
    try {
      const saved = await AsyncStorage.getItem("TASKS");
      if (saved) setTasks(JSON.parse(saved));
    } catch (error) {
      console.log("Load error:", error);
    }
  };

  const saveTasks = async (tasksList: any[]) => {
    try {
      await AsyncStorage.setItem("TASKS", JSON.stringify(tasksList));
    } catch (error) {
      console.log("Save error:", error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

    return {
    tasks,
    setTasks,
    loadTasks,
    saveTasks
  };
};
