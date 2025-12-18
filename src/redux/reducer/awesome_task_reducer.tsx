import { LOAD_TASKS, ADD_TASK, TOGGLE_STATUS, DELETE_TASK, updateTaskTime } from "../action/awesome_task_action";
import { AwesomeTask } from '../action/awesome_task_action';

interface AwesomeTaskState {
  tasks: AwesomeTask[];
}

const initialState: AwesomeTaskState = { 
  tasks: [],
  // timer: AwesomeTask[],
 };

export const awesomeTaskReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case LOAD_TASKS:
      return { ...state, tasks: action.payload || [] };
    case ADD_TASK:
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case TOGGLE_STATUS:
      return {
        ...state,
        tasks: state.tasks.map((t: any) =>
          t.id === action.payload ? { ...t, status: t.status === "Pending" ? "Complete" : "Pending" } : t
        ),
      };
    case DELETE_TASK:
      return { ...state, tasks: state.tasks.filter((t: any) => t.id !== action.payload) };
      
      case 'UPDATE_TASK_TIME':
  return {
    ...state,
    tasks: state.tasks.map(task =>
      task.id === action.payload.taskId
        ? { ...task, day: action.payload.day, hours: action.payload.hours, min: action.payload.min }
        : task
    ),
  };
  
    default:
      return state;
  }
};




