function HabitStats({ habits }) {
  const totalHabits = habits.length;

  const bestStreak = Math.max(
    ...habits.map((h) => h.streak || 0),
    0
  );

  const activeToday = habits.filter(
    (h) =>
      h.lastCompleted ===
      new Date().toISOString().split("T")[0]
  ).length;

  return (
    <div className="stats-grid">

      <div className="card">
        <h3>📌 Total Habits</h3>
        <p>{totalHabits}</p>
      </div>

      <div className="card">
        <h3>🏆 Best Streak</h3>
        <p>{bestStreak} days</p>
      </div>

      <div className="card">
        <h3>🔥 Today Completed</h3>
        <p>{activeToday}</p>
      </div>

    </div>
  );
}

export default HabitStats;