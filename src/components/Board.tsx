import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import TaskCard from "./TaskCard";
import type { Task } from "../types/task";
import { useState } from "react";

type Props = {
  tasks: Task[];
  addTask: (title: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, title: string) => void;
  moveTask: (id: string, status: Task["status"]) => void;
};

export default function Board({
  tasks,
  addTask,
  deleteTask,
  editTask,
  moveTask,
}: Props) {
  const [input, setInput] = useState("");

  console.log("BOARD RENDER");

  const onDragEnd = (result: any) => {
    console.log("DRAG:", result);

    if (!result.destination) return;

    const id = result.draggableId;
    const status = result.destination.droppableId as Task["status"];

    moveTask(id, status);
  };

  const renderColumn = (title: string, status: Task["status"]) => (
    <Droppable droppableId={status}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className="bg-pink-100 p-3 w-1/3 min-h-[400px]"
        >
          <h2 className="text-center font-bold">{title}</h2>

          {tasks
            .filter((t) => t.status === status)
            .map((task, index) => (
              <Draggable
                key={task.id}
                draggableId={task.id}
                index={index}
              >
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <TaskCard
                      task={task}
                      deleteTask={deleteTask}
                      editTask={editTask}
                      moveTask={moveTask}
                    />
                  </div>
                )}
              </Draggable>
            ))}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="p-4">

        {/* ADD TASK */}
        <div className="flex gap-2 mb-4 justify-center">
          <input
            className="border p-2"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task"
          />

          <button
            className="bg-green-500 text-white px-4"
            onClick={() => {
              addTask(input);
              setInput("");
            }}
          >
            Add
          </button>
        </div>

        {/* COLUMNS */}
        <div className="flex gap-4">
          {renderColumn("TO DO", "todo")}
          {renderColumn("IN PROGRESS", "inprogress")}
          {renderColumn("DONE", "done")}
        </div>

      </div>
    </DragDropContext>
  );
}