import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";

export const LOAD_TASKS = "LOAD_TASKS";
export const ADD_TASK = "ADD_TASK";
export const TOGGLE_STATUS = "TOGGLE_STATUS";
export const DELETE_TASK = "DELETE_TASK";

const STORAGE_KEY = "@AWESOME_TASKS";


export interface AwesomeTask {
  id: string;
  title: string;
  description: string;
  status: string;
  day: number;
  hours: number;
  min: number;
}

export const loadTasks = () => async (dispatch: any) => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    const tasks = jsonValue ? JSON.parse(jsonValue) : [];
    dispatch({ type: LOAD_TASKS, payload: tasks });
  } catch (e) {
    console.log("Failed to load tasks", e);
  }
};

const saveTasks = async (tasks: any[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.log("Failed to save tasks", e);
  }
};

export const addTask = (task: any) => async (dispatch: any, getState: any) => {
  dispatch({ type: ADD_TASK, payload: task });
  saveTasks(getState().tasks.tasks);
};

export const toggleStatus = (taskId: string) => async (dispatch: any, getState: any) => {
  dispatch({ type: TOGGLE_STATUS, payload: taskId });
  saveTasks(getState().tasks.tasks);
};

export const deleteTask = (taskId: string) => async (dispatch: any, getState: any) => {
  dispatch({ type: DELETE_TASK, payload: taskId });
  saveTasks(getState().tasks.tasks);
};

export const updateTaskTime = ({ taskId, day, hours, min }: any) => (dispatch: any, getState: any) => {
    dispatch({
    type: 'UPDATE_TASK_TIME',
    payload: { taskId, day, hours, min },
  });

  const tasks = getState().tasks.tasks;
  AsyncStorage.setItem("@AWESOME_TASKS", JSON.stringify(tasks))
    .catch((e) => console.log("Failed to save tasks", e));
};
