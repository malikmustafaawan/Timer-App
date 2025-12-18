// // redux/reducer/timer_tasks_reducer.ts
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const TIMER_TASKS_KEY = "@TIMER_TASKS";

// const initialState = {
//   tasks: [],
// };

// export const timerTasksReducer = (state = initialState, action: any) => {
//   switch (action.type) {
//     case "ADD_TIMER_TASK":
//       const newTasks = [...state.tasks, action.payload];
//       AsyncStorage.setItem(TIMER_TASKS_KEY, JSON.stringify(newTasks));
//       return { tasks: newTasks };

//     case "LOAD_TIMER_TASKS":
//       return { tasks: action.payload || [] };

//     default:
//       return state;
//   }
// };

// // Actions
// export const addTimerTask = (task: any) => ({
//   type: "ADD_TIMER_TASK",
//   payload: task,
// });

// export const loadTimerTasks = () => async (dispatch: any) => {
//   try {
//     const jsonValue = await AsyncStorage.getItem(TIMER_TASKS_KEY);
//     const tasks = jsonValue ? JSON.parse(jsonValue) : [];
//     dispatch({ type: "LOAD_TIMER_TASKS", payload: tasks });
//   } catch (e) {
//     console.log("Failed to load timer tasks", e);
//   }
// };
