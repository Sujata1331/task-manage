import { Task } from "@/types";

const TASKS_PREFIX = "tasks_";
const USERS_KEY = "users";

export const getTasksForUser = (username: string): Task[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(`${TASKS_PREFIX}${username}`);
  return data ? JSON.parse(data) : [];
};

export const saveTasksForUser = (username: string, tasks: Task[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(`${TASKS_PREFIX}${username}`, JSON.stringify(tasks));
};

export const getUsers = (): string[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveUser = (username: string): void => {
  if (typeof window === "undefined") return;
  const users = getUsers();
  if (!users.includes(username)) {
    users.push(username);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

export const getCurrentUser = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("currentUser");
};

export const setCurrentUser = (username: string | null): void => {
  if (typeof window === "undefined") return;
  if (username) {
    localStorage.setItem("currentUser", username);
  } else {
    localStorage.removeItem("currentUser");
  }
};

