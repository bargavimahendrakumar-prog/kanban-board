import type { Task } from "../types/task";

type Props = {
  task: Task;
  deleteTask: (id: string) => void;
  editTask: (id: string, title: string) => void;
  moveTask: (id: string, status: Task["status"]) => void;
};

export default function TaskCard({
  task,
  deleteTask,
  editTask,
  moveTask,
}: Props) {
  return (
    <div className="bg-white p-2 m-2 shadow rounded">
      <h3>{task.title}</h3>

      <div className="flex gap-1 mt-2 flex-wrap">

        <button
          className="bg-pink-500 text-white px-2"
          onClick={() => {
            const newTitle = prompt("Edit task", task.title);
            if (newTitle) editTask(task.id, newTitle);
          }}
        >
          Edit
        </button>

        <button
          className="bg-pink-500 text-white px-2"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

        <button 
        className="bg-pink-500 text-white px-2"
        onClick={() => moveTask(task.id, "todo")}>
          ToDo
        </button>

        <button 
        className="bg-pink-500 text-white px-2"
        onClick={() => moveTask(task.id, "inprogress")}>
          Progress
        </button>

        <button
        className="bg-pink-500 text-white px-2"
        onClick={() => moveTask(task.id, "done")}>
          Done
        </button>

      </div>
    </div>
  );
}