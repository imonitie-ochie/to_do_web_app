import { useState, useEffect } from "react";
import { getTodos, addTodo, deleteTodo } from "./api/todo_api";

export default function Home({ user, onLogout }) {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        setTodos(data);
      } catch (err) {
        console.error("Error fetching todos:", err);
      }
    };
     console.log(setTodos)
    fetchTodos();
  }, [todos]);

  const handleAddTodo = async () => {
  if (!newTodo || newTodo.trim() === "") return;
  try {
    const created = await addTodo(newTodo);

    // Ensure it has _id (backend should send it)
    if (!created._id) created._id = Date.now().toString();

    setTodos((prev) => [...prev, created]);
    setNewTodo("");
  } catch (err) {
    console.error("Error adding todo:", err);
  }
};


  

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Welcome, {user?.name}</h1>
      <p className="user-info">Logged in as: {user?.email}</p>
      <button onClick={onLogout} className="delete-button">Logout</button>

      <div className="input-container">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="todo-input"
          placeholder="Add a new todo..."
        />
        <button onClick={handleAddTodo} className="add-button">Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className="todo-item">
            <div className="todo-content">
              <span className={todo.completed ? "completed" : ""}>
                {todo.content}
              </span>
            </div>
            <button
              onClick={() => handleDeleteTodo(todo._id)}
              className="delete-button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
