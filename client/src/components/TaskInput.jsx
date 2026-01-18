function TaskInput({ value, onChange, onAddTask }) {
  return (
    <div className="flex justify-center h-20">
      <input
        className="border rounded-2xl place-self-center h-10 m-4 pl-2"
        type="text"
        placeholder="Enter your task"
        value={value}
        onChange={onChange}
      />
      <button
        className="bg-blue-400 rounded-2xl m-2 p-2 w-20 h-10 place-self-center text-white"
        onClick={onAddTask}
      >
        ADD
      </button>
    </div>
  );
}

export default TaskInput;
