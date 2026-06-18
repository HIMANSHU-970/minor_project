import { useEffect, useState } from "react";
import axios from "axios";
import "../css/habit.css";

export default function Habbittracker() {
  const [habits, setHabits] = useState([]);
  const [name, setName] = useState("");

  const fetchHabits = async () => {
    const res = await axios.get("http://localhost:5001/api/habits");
    setHabits(res.data);
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const addHabit = async () => {
    if (!name) return;
    await axios.post("http://localhost:5001/api/habits", { name });
    setName("");
    fetchHabits();
  };

  const markDone = async (id) => {
    await axios.put(`http://localhost:5001/api/habits/${id}`);
    fetchHabits();
  };

  const deleteHabit = async (id) => {
    await axios.delete(`http://localhost:5001/api/habits/${id}`);
    fetchHabits();
  };

  const completedToday = (h) => {
    return (
      h.last_completed === new Date().toISOString().split("T")[0]
    );
  };

  const totalCompletedToday = habits.filter(completedToday).length;

  return (
    <div className="habit-dashboard">

      {/* TITLE */}
      <h1>🔥 Habit Tracker Dashboard</h1>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stats-card">
          <h3>Total Habits</h3>
          <p>{habits.length}</p>
        </div>

        <div className="stats-card">
          <h3>Completed Today</h3>
          <p>{totalCompletedToday}</p>
        </div>

        <div className="stats-card">
          <h3>Active Streaks</h3>
          <p>{habits.filter(h => h.streak > 0).length}</p>
        </div>
      </div>

      {/* INPUT */}
      <div className="habit-input">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add new habit..."
        />
        <button onClick={addHabit}>Add</button>
      </div>

      {/* EMPTY STATE */}
      {habits.length === 0 ? (
        <div className="empty">
          👉 No habits yet. Add your first habit 🚀
        </div>
      ) : (
        <div className="habit-list">

          {habits.map((h) => (
            <div className="habit-card" key={h.id}>

              <h2>{h.name}</h2>

              <div className="streak">
                🔥 {h.streak || 0} day streak
              </div>

              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${Math.min((h.streak / 30) * 100, 100)}%` }}
                />
              </div>

              <p className="today">
                {completedToday(h)
                  ? "🟢 Completed Today"
                  : "⚪ Not done today"}
              </p>

              <button onClick={() => markDone(h.id)}>
                ✔ Mark Done
              </button>

              <button onClick={() => deleteHabit(h.id)}>
                🗑 Delete
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}