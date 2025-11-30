export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  category: string;
  completed: boolean;
  createdAt: string;
}

export interface User {
  username: string;
  password: string;
}

export type TaskStatus = "all" | "completed" | "pending";
export type TaskPriority = "all" | "Low" | "Medium" | "High";

