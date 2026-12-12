export const TaskStatus = {
  PENDING: "pending",
  FINISHED: "finished",
} as const;

export type TaskStatusType = typeof TaskStatus[keyof typeof TaskStatus];

export function isTaskStatus(value: unknown): value is TaskStatusType {
  return Object.values(TaskStatus).some((status) => status === value);
}

export interface Task {
  id: number;
  title: string;
  status: TaskStatusType;
}

export interface CreateTaskInput {
  title: string;
  status?: string;
}

export interface NewTaskPayload {
  title: string;
  status: TaskStatusType;
}

export interface UpdateTaskPayload {
  title?: string;
  status?: TaskStatusType;
}
