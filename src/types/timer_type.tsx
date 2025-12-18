export interface Task {
  id: string;
  title: string;
  startTime: string;
  stopTime: string;
  totalTime: string;
  seconds: number;
  running: boolean;
}

export interface TimerState {
  activeTask: Task;
  completedTasks: Task[];
}
