function HabitItem({ habit, markDone, deleteHabit }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 10,
        padding: 10,
        border: "1px solid gray",
        borderRadius: 8,
      }}
    >
      <div>
        <h3>{habit.name}</h3>

        <p>
          🔥 Streak: <b>{habit.streak}</b>
        </p>

        <p>
          Last Done: {habit.lastCompleted || "Not yet"}
        </p>
      </div>

      <div>
        <button onClick={() => markDone(habit._id)}>
          ✅ Done Today
        </button>

        <button onClick={() => deleteHabit(habit._id)}>
          ❌ Delete
        </button>
      </div>
    </div>
  );
}

export default HabitItem;