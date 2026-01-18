import TaskItem from "./TaskItem";

function TaskList({ tasks }) {
  return (
    <ul className="mt-8 max-w-lg mx-auto space-y-4">
      {tasks.map((task, index) => (
        <TaskItem     
        key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask} />
      ))}
    </ul>
  );
}

export default TaskList;
