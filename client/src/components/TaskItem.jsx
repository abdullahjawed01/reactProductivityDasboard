function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      className={`flex items-center justify-between p-3 rounded-xl shadow
      ${task.completed ? "bg-green-200 line-through" : "bg-white"}`}
    >
      <span
        className="cursor-pointer"
        onClick={() => onToggle(task.id)}
      >
        <input type="checkbox" className="mr-4" />
      </span>
      {task.text}

      <button
        className="text-red-500 font-bold"
        onClick={() => onDelete(task.id)}
      >
        ✕
      </button>
    </li>
  );
}

export default TaskItem;
