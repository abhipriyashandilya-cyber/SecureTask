import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  return (
    <div className="settings-page">

      <h1>Settings</h1>

      <p>Manage your SecureTask account settings.</p>

      <button onClick={() => navigate("/dashboard")}>
        ← Back to My Tasks
      </button>

    </div>
  );
}

export default Settings;