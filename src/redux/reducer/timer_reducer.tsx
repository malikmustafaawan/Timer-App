import { 
  START_TIMER, 
  STOP_TIMER, 
  PAUSE_TIMER, 
  RESUME_TIMER, 
  UPDATE_TIMER, 
  RESET_TIMER, 
  SET_TITLE 
} from "../action/tasks_timer_action";

const initialState = {
  activeTaskId: null, // Track which task the timer is running for
  title: "",
  running: false,
  isPaused: false,
  hours: 0,
  minutes: 0,
  seconds: 0,
  startTimestamp: 0,
  pauseTimestamp: 0,
  totalPausedTime: 0,
};

export const timerReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_TITLE:
      return { ...state, title: action.payload };
    
    case START_TIMER:
      return { 
        ...state, 
        running: true, 
        isPaused: false,
        activeTaskId: action.payload.taskId, 
        startTimestamp: action.payload.timestamp,
        totalPausedTime: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };
    
    case PAUSE_TIMER:
      return { 
        ...state, 
        isPaused: true,
        pauseTimestamp: action.payload
      };
    
    case RESUME_TIMER:
      const pauseDuration = action.payload - state.pauseTimestamp;
      return { 
        ...state, 
        isPaused: false,
        totalPausedTime: state.totalPausedTime + pauseDuration
      };
    
    case STOP_TIMER:
      return { ...state, running: false, isPaused: false };
    
    case UPDATE_TIMER:
      return { ...state, ...action.payload };
    
    case RESET_TIMER:
      return { 
        ...state, 
        running: false, 
        isPaused: false,
        activeTaskId: null,
        hours: 0, 
        minutes: 0, 
        seconds: 0, 
        startTimestamp: 0,
        pauseTimestamp: 0,
        totalPausedTime: 0
      };
    
    default:
      return state;
  }
};