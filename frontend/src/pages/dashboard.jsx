import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [priority, setPriority] = useState("medium");

  const [editingTaskId, setEditingTaskId] = useState(null);

  const navigate = useNavigate();

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.tasks);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Clear form
  const clearForm = () => {
    setTitle("");
    setDescription("");
    setStatus("pending");
    setPriority("medium");
    setEditingTaskId(null);
  };

  // Create / Update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const taskData = {
        title,
        description,
        status,
        priority,
      };

      if (editingTaskId) {
        await api.put(`/tasks/${editingTaskId}`, taskData);
        alert("Task updated successfully");
      } else {
        await api.post("/tasks", taskData);
        alert("Task created successfully");
      }

      clearForm();
      fetchTasks();
    } catch (error) {
      console.error("Task operation failed:", error);

      alert(
        error.response?.data?.message ||
          "Unable to save task"
      );
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTaskId(task._id);
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setPriority(task.priority);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete task
  const handleDelete = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/tasks/${taskId}`);

      alert("Task deleted successfully");

      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);

      alert(
        error.response?.data?.message ||
          "Unable to delete task"
      );
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h1>SecureTask Dashboard</h1>

      <p>Welcome to SecureTask!</p>

      <button onClick={handleLogout}>
        Logout
      </button>

      <hr />

      {/* Create / Update Task */}
      <h2>
        {editingTaskId
          ? "Update Task"
          : "Create New Task"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <br />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
          />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            placeholder="Enter task description"
            required
          />
        </div>

        <br />

        <div>
          <label>Status</label>
          <br />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">
              In Progress
            </option>
            <option value="completed">
              Completed
            </option>
          </select>
        </div>

        <br />

        <div>
          <label>Priority</label>
          <br />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <br />

        <button type="submit">
          {editingTaskId
            ? "Update Task"
            : "Create Task"}
        </button>

        {editingTaskId && (
          <button
            type="button"
            onClick={clearForm}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      {/* Task List */}
      <h2>Your Tasks</h2>

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <div>
          {tasks.map((task) => (
            <div
              key={task._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                marginBottom: "10px",
              }}
            >
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                <strong>Status:</strong>{" "}
                {task.status}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                {task.priority}
              </p>

              <button
                onClick={() => handleEdit(task)}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDelete(task._id)
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;