
import { useState } from "react";
import Navbar from "./components/Navbar";
import Board from "./components/Board";
import type { Task } from "./types/task";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  console.log("APP:", tasks);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      status: "todo",
    };

    console.log("ADD:", newTask);
    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id: string) => {
    console.log("DELETE:", id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const editTask = (id: string, title: string) => {
    console.log("EDIT:", id, title);
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t))
    );
  };

  const moveTask = (id: string, status: Task["status"]) => {
    console.log("MOVE:", id, status);
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  return (
    <>
      <Navbar />

      <Board
        tasks={tasks}
        addTask={addTask}
        deleteTask={deleteTask}
        editTask={editTask}
        moveTask={moveTask}
      />
    </>
  );
}