import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const register = async () => {
    await API.post("/auth/register", form);
    alert("Registered successfully");
  };

  const login = async () => {
    const res = await API.post("/auth/login", form);
    localStorage.setItem("token", res.data.token);
    alert("Login successful");
    fetchTasks();
  };

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    if (localStorage.getItem("token")) fetchTasks();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>🔐 Authentication</h2>

        <div className="inputs">
          <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
          <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>

        <div className="buttons">
          <button className="btn primary" onClick={register}>Register</button>
          <button className="btn secondary" onClick={login}>Login</button>
        </div>

        <hr />

        <h2>📋 Tasks</h2>

        <div className="task-input">
          <input value={title} placeholder="Enter task..." onChange={e => setTitle(e.target.value)} />
          <button className="btn primary" onClick={addTask}>Add</button>
        </div>

        <ul className="task-list">
          {tasks.map(t => (
            <li key={t._id}>
              {t.title}
              <button className="delete" onClick={() => deleteTask(t._id)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;