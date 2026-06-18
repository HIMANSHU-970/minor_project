function HabitHeatmap({ habits }) {
  const days = [];

  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);

    const dateStr = d.toISOString().split("T")[0];

    let count = 0;

    habits.forEach((h) => {
      if (h.history?.includes(dateStr)) {
        count++;
      }
    });

    days.push({
      date: dateStr,
      count,
    });
  }

  return (
    <div className="heatmap">
      <h2>📅 Activity Heatmap</h2>

      <div className="grid">
        {days.map((d, i) => (
          <div
            key={i}
            title={d.date}
            className="box"
            style={{
              background:
                d.count === 0
                  ? "#222"
                  : d.count === 1
                  ? "#14532d"
                  : "#22c55e",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default HabitHeatmap;