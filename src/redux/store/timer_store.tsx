import { legacy_createStore as createStore, combineReducers, applyMiddleware } from "redux";
import {thunk, ThunkDispatch} from "redux-thunk";
import { awesomeTaskReducer } from "../reducer/awesome_task_reducer";
import { timerReducer } from "../reducer/timer_reducer";



const rootReducer = combineReducers({
  tasks: awesomeTaskReducer,
  timer: timerReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;


export type AppDispatch = ThunkDispatch<RootState, any, any>;
