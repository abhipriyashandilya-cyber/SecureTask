import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [priority, setPriority] = useState("medium");

  const [editingTaskId, setEditingTaskId] = useState(null);

  const navigate = useNavigate();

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

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setStatus("pending");
    setPriority("medium");
    setEditingTaskId(null);
  };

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

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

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

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const getStatusClass = (taskStatus) => {
    return `badge status-${taskStatus}`;
  };

  const getPriorityClass = (taskPriority) => {
    return `badge priority-${taskPriority}`;
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✓</div>
          <span>SecureTask</span>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-item active">
            <span>▦</span>
            Dashboard
          </button>

    <button
  className="nav-item"
  type="button"
  onClick={() =>
    document.getElementById("task-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
>
  ✓ My Tasks
</button>
<button className="nav-item"
  type="button"
  onClick={() => navigate("/settings")}
>
  ⚙ Settings
</button>
        </nav>

        <div className="sidebar-bottom">
          <div className="security-card">
            <div className="security-icon">🔒</div>
            <div>
              <strong>Secure</strong>
              <small>Your data is protected</small>
            </div>
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <p className="welcome-label">WELCOME BACK</p>
            <h1>Good morning, Abhipriya 👋</h1>
            <p className="subtitle">
              Here's what's happening with your tasks today.
            </p>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <div className="profile-info">
              <strong>Abhipriya</strong>
              <span>Developer</span>
            </div>
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">✓</div>
            <div>
              <span>Total Tasks</span>
              <strong>{totalTasks}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <div>
              <span>Pending</span>
              <strong>{pendingTasks}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">↻</div>
            <div>
              <span>In Progress</span>
              <strong>{inProgressTasks}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <div>
              <span>Completed</span>
              <strong>{completedTasks}</strong>
            </div>
          </div>

        </section>

        {/* Create / Update Task */}
        <section className="task-form-card">

          <div className="section-heading">
            <div>
              <span className="section-icon">+</span>
              <div>
                <h2>
                  {editingTaskId
                    ? "Update Task"
                    : "Create New Task"}
                </h2>

                <p>
                  {editingTaskId
                    ? "Update the details of your task."
                    : "Add a new task to your workspace."}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group full-width">
                <label>Task Title</label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="e.g. Complete SecureTask API"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Description</label>

                <textarea
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Describe what needs to be completed..."
                  required
                />
              </div>

              <div className="form-group">
                <label>Status</label>

                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value)
                  }
                >
                  <option value="pending">
                    Pending
                  </option>

                  <option value="in-progress">
                    In Progress
                  </option>

                  <option value="completed">
                    Completed
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label>Priority</label>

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

            </div>

            <div className="form-actions">

              {editingTaskId && (
                <button
                  type="button"
                  className="btn secondary-btn"
                  onClick={clearForm}
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                className="btn primary-btn"
              >
                {editingTaskId
                  ? "Update Task"
                  : "+ Create Task"}
              </button>

            </div>

          </form>
        </section>

        {/* Tasks */}
        <section className="tasks-section">

          <div className="tasks-header">
            <div>
              <h2>Your Tasks</h2>
              <p>
                Manage and track your current work.
              </p>
            </div>

            <span className="task-count">
              {totalTasks} {totalTasks === 1 ? "Task" : "Tasks"}
            </span>
          </div>

          {loading ? (
            <div className="empty-state">
              <div className="loading-spinner"></div>
              <p>Loading your tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h3>No tasks yet</h3>
              <p>Create your first task to get started.</p>
            </div>
          ) : (
            <div className="task-list" id="task-list">

              {tasks.map((task) => (

                <article
                  className="task-card"
                  key={task._id}
                >

                  <div className="task-main">

                    <div className="task-title-row">
                      <h3>{task.title}</h3>

                      <span
                        className={getPriorityClass(
                          task.priority
                        )}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <p className="task-description">
                      {task.description}
                    </p>

                    <div className="task-meta">

                      <span
                        className={getStatusClass(
                          task.status
                        )}
                      >
                        {task.status === "in-progress"
                          ? "In Progress"
                          : task.status}
                      </span>

                      {task.createdAt && (
                        <span className="created-date">
                          Created{" "}
                          {new Date(
                            task.createdAt
                          ).toLocaleDateString()}
                        </span>
                      )}

                    </div>

                  </div>

                  <div className="task-actions">

                    <button
                      className="edit-btn"
                      onClick={() =>
                        handleEdit(task)
                      }
                    >
                      ✎ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(task._id)
                      }
                    >
                      🗑 Delete
                    </button>

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        <footer className="dashboard-footer">
          <span>SecureTask</span>
          <span>•</span>
          <span>Secure task management made simple.</span>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;

