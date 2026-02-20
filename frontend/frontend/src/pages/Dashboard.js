import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    await API.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Dashboard</h2>
        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Add Task */}
      <form onSubmit={addTask} className="card p-3 mb-3">
        <input
          className="form-control mb-2"
          placeholder="Task Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Description"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
        />

        <button className="btn btn-primary">
          Add Task
        </button>
      </form>

      {/* Search */}
      <input
        className="form-control mb-3"
        placeholder="Search tasks..."
        onChange={(e)=>setSearch(e.target.value)}
      />

      {/* Task List */}
      {filteredTasks.map(task => (
        <div key={task._id} className="card p-3 mb-2">
          <h5>{task.title}</h5>
          <p>{task.description}</p>
          <button
            className="btn btn-sm btn-danger"
            onClick={()=>deleteTask(task._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;