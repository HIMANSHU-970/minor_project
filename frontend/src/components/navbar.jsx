import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [taskOpen, setTaskOpen] = useState(false);
  const [settingOpen, setSettingOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");

    navigate("/login");
  };

  // THEME TOGGLE
  const toggleTheme = () => {
    const currentTheme = localStorage.getItem("theme") || "dark";

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    localStorage.setItem("theme", newTheme);

    document.body.classList.remove("dark-theme", "light-theme");
    document.body.classList.add(`${newTheme}-theme`);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.body.classList.add(`${savedTheme}-theme`);
  }, []);

  return (
    <>
      <nav className="navbar">
        {/* LEFT */}
        <button
          className="menu-btn"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>

        {/* CENTER */}
        <h2 className="logo" onClick={() => navigate("/")}>
          HIMKA STORE
        </h2>

        {/* RIGHT */}
        {user && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </nav>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Menu</h3>

          <button onClick={() => setSidebarOpen(false)}>✕</button>
        </div>

        {/* HOME */}
        <Link to="/" onClick={() => setSidebarOpen(false)}>
          🏠 Home
        </Link>

        {user && (
          <>
            {/* TASKS */}
            <div className="menu-item" onClick={() => setTaskOpen(!taskOpen)}>
              📂 Tasks
            </div>

            {taskOpen && (
              <div className="submenu">
                <Link to="/todo" onClick={() => setSidebarOpen(false)}>
                  ✅ Todo App
                </Link>

                <Link to="/weather" onClick={() => setSidebarOpen(false)}>
                  🌤 Weather App
                </Link>

                <Link to="/expenses" onClick={() => setSidebarOpen(false)}>
                  💰 Expense Tracker
                </Link>

                <Link to="/movies" onClick={() => setSidebarOpen(false)}>
                  🎬 Movie Search
                </Link>

                {/* 🆕 HABIT TRACKER ADDED */}
                <Link to="/habits" onClick={() => setSidebarOpen(false)}>
                  🔥 Habit Tracker
                </Link>

                <Link to="/dictionary">
                   Dictionary
             </Link>
             
              </div>
            )}

            

            {/* SETTINGS */}
            <div
              className="menu-item"
              onClick={() => setSettingOpen(!settingOpen)}
            >
              ⚙️ Settings
            </div>

            {settingOpen && (
              <div className="submenu">
                <Link to="/profile" onClick={() => setSidebarOpen(false)}>
                  👤 Profile
                </Link>

                <Link
                  to="/account-settings"
                  onClick={() => setSidebarOpen(false)}
                >
                  ⚙️ Account Settings
                </Link>

                <button className="theme-btn" onClick={toggleTheme}>
                  🌙 / ☀️ Change Theme
                </button>

                <button
                  className="theme-btn logout-menu"
                  onClick={logout}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </>
        )}

        {/* NOT LOGGED IN */}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </>
  );
}

export default Navbar;