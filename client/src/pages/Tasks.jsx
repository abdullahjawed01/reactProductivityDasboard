import { useState } from "react";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import ThemeToggle from "../components/ThemeToggle";

function Tasks() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (input.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input,
        completed: false,
      },
    ]);

    setInput("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <>
      <ThemeToggle />
      <div className="h-10"></div>

      <h1 className="text-4xl text-center font-bold bg-blue-400 h-20 text-white mx-100 rounded-2xl place-content-center">
        My Tasks
      </h1>

      <TaskInput
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onAddTask={addTask}
      />

      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </>
  );
}

export default Tasks;
