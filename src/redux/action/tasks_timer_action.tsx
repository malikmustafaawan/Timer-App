export const START_TIMER = "START_TIMER";
export const STOP_TIMER = "STOP_TIMER";
export const PAUSE_TIMER = "PAUSE_TIMER";
export const RESUME_TIMER = "RESUME_TIMER";
export const UPDATE_TIMER = "UPDATE_TIMER";
export const RESET_TIMER = "RESET_TIMER";
export const SET_TITLE = "SET_TITLE";

export const startTimer = (timestamp: number, taskId: string) => (dispatch: any) => {
  dispatch({ type: START_TIMER, payload: { timestamp, taskId } });
};

export const stopTimer = () => (dispatch: any) => {
  dispatch({ type: STOP_TIMER });
};

export const pauseTimer = (pauseTimestamp: number) => (dispatch: any) => {
  dispatch({ type: PAUSE_TIMER, payload: pauseTimestamp });
};

export const resumeTimer = (resumeTimestamp: number) => (dispatch: any) => {
  dispatch({ type: RESUME_TIMER, payload: resumeTimestamp });
};

export const updateTimer = () => (dispatch: any, getState: any) => {
  const state = getState().timer;
  if (!state.running || state.isPaused) return;

  let { hours, minutes, seconds } = state;

  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  dispatch({ type: UPDATE_TIMER, payload: { hours, minutes, seconds } });
};

export const resetTimer = () => (dispatch: any) => {
  dispatch({ type: RESET_TIMER });
};

export const setTitle = (title: string) => (dispatch: any) => {
  dispatch({ type: SET_TITLE, payload: title });
};