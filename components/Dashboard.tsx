"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, getTasksForUser, saveTasksForUser } from "@/lib/storage";
import { Task } from "@/types";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import ThemeToggle from "./ThemeToggle";
import StatsCard from "./StatsCard";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "completed" | "pending">("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | "Low" | "Medium" | "High">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push("/");
      return;
    }
    setUser(currentUser);
    loadTasks();
  }, [router]);

  const loadTasks = () => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      const userTasks = getTasksForUser(currentUser);
      setTasks(userTasks);
    }
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser");
      router.push("/");
    }
  };

  const handleTaskCreated = () => {
    loadTasks();
    setShowForm(false);
  };

  const handleTaskUpdated = () => {
    loadTasks();
    setEditingTask(null);
    setShowForm(false);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = (taskId: string) => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      const updatedTasks = tasks.filter((t) => t.id !== taskId);
      saveTasksForUser(currentUser, updatedTasks);
      loadTasks();
    }
  };

  const handleToggleComplete = (taskId: string) => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      const updatedTasks = tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      saveTasksForUser(currentUser, updatedTasks);
      loadTasks();
    }
  };

  const handleReorder = (reorderedTasks: Task[]) => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      // Create a map of reordered task IDs to their new positions
      const reorderedIds = new Set(reorderedTasks.map(t => t.id));
      
      // Get tasks that are not in the filtered list (maintain their order)
      const nonFilteredTasks = tasks.filter(t => !reorderedIds.has(t.id));
      
      // Combine: reordered filtered tasks first, then non-filtered tasks
      const updatedTasks = [...reorderedTasks, ...nonFilteredTasks];
      
      saveTasksForUser(currentUser, updatedTasks);
      loadTasks();
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || 
      (statusFilter === "completed" && task.completed) ||
      (statusFilter === "pending" && !task.completed);
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
    const matchesCategory = categoryFilter === "all" || task.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const categories = Array.from(new Set(tasks.map((t) => t.category)));

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Task Manager
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Welcome, <span className="font-semibold">{user}</span>
              </span>
              <ThemeToggle />
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatsCard title="Total Tasks" value={stats.total} color="blue" />
            <StatsCard title="Completed" value={stats.completed} color="green" />
            <StatsCard title="Pending" value={stats.pending} color="orange" />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white outline-none"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as any)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white outline-none"
                >
                  <option value="all">All Priority</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white outline-none"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={() => {
                setEditingTask(null);
                setShowForm(true);
              }}
              className="w-full md:w-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition transform hover:scale-[1.02] active:scale-[0.98]"
            >
              + Add New Task
            </button>
          </div>
        </div>

        {showForm && (
          <TaskForm
            task={editingTask}
            onSave={editingTask ? handleTaskUpdated : handleTaskCreated}
            onCancel={() => {
              setShowForm(false);
              setEditingTask(null);
            }}
          />
        )}

        <TaskList
          tasks={filteredTasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
          onReorder={handleReorder}
        />
      </main>
    </div>
  );
}

