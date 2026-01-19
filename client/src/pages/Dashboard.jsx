import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

export default function Dashboard() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditingTitle(todo.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingTitle("");
  };

  const saveEdit = async (id) => {
    await editTodo(id, editingTitle);
    cancelEdit();
  };

  const fetchTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  const addTodo = async () => {
    if (!title.trim()) return;
    const res = await API.post("/todos", { title });
    setTodos([res.data, ...todos]);
    setTitle("");
  };

const editTodo = async (id, title) => {
  setTodos((prev) =>
    prev.map((t) =>
      t._id === id ? { ...t, title } : t
    )
  );

  await API.put(`/todos/${id}`, { title });
};


const toggleTodo = async (id, completed) => {
  
  setTodos((prev) =>
    prev.map((t) =>
      t._id === id ? { ...t, completed: !completed } : t
    )
  );

  
  try {
    await API.put(`/todos/${id}`, { completed: !completed });
  } catch (err) {
    console.error(err);
  }
};


const deleteTodo = async (id) => {
  setTodos((prev) => prev.filter((t) => t._id !== id));
  await API.delete(`/todos/${id}`);
};


  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-linear-to-br  p-6">
        <ThemeToggle />
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">📝 My Todos</h2>
            <button
              onClick={logout}
              className="text-sm text-white hover:text-black font-semibold transition bg-red-500 rounded-2xl h-10 w-20"
            >
              Logout
            </button>
          </div>

          <div className="flex gap-2 mb-6">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What do you need to do?"
              className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
            <button
              onClick={addTodo}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
            >
              Add
            </button>
          </div>

          <div className="space-y-3">
            {todos.length === 0 && (
              <p className="text-center text-slate-500 py-6">
                No todos yet. Add one above ✨
              </p>
            )}

            {todos.map((todo) => (
              <div
                key={todo._id}
                className="flex justify-between items-center border border-slate-200 rounded-lg px-4 py-2"
              >
                {editingId === todo._id ? (
                  <input
                    value={editingTitle}
                    placeholder="enter task"
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="flex-1 border rounded px-2 py-1 mr-3 text-black"
                  />
                ) : (
                  <>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo._id, todo.completed)}
                      className="  h-5 w-5 accent-green-600 cursor-pointer mr-4"   />

                    <span
                      className={`flex-1 ${
                        todo.completed
                          ? "line-through text-slate-400"
                          : "text-slate-800"
                      }`}
                    >
                      {todo.title}
                    </span>
                  </>
                )}

                {editingId === todo._id ? (
                  <>
                    <button
                      onClick={() => saveEdit(todo._id)}
                      className="text-green-600 font-semibold"
                    >
                      Save
                    </button>
                    <button onClick={cancelEdit} className="text-gray-500 ml-3">
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(todo)}
                      className="text-blue-500 font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className="text-red-500 ml-4 font-semibold"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
