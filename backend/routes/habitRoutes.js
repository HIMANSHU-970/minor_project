const express = require("express");
const router = express.Router();

const Habit = require("../models/habitModel");

// GET ALL HABITS
router.get("/", async (req, res) => {
  try {
    const result = await Habit.getHabits();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// 🎯 HABIT SUGGESTIONS (ADD THIS NEW ROUTE)
router.get("/suggestions", (req, res) => {
  const suggestions = [
    "💧 Drink 2L water daily",
    "🏃 30 min walk",
    "📚 Read 10 pages",
    "💻 1 hour coding",
    "🧘 Meditation 10 min",
    "🛌 Sleep before 12 AM",
  ];

  res.json(suggestions);
});



// CREATE HABIT
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    const result = await Habit.addHabit(name);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// MARK DONE (🔥 STREAK LOGIC)
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await Habit.getHabitById(id);
    const habit = result.rows[0];

    if (!habit) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const today = new Date().toISOString().split("T")[0];

    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().split("T")[0];

    let streak = habit.streak || 0;

    if (habit.last_completed === today) {
      return res.json(habit);
    }

    if (habit.last_completed === yesterday) {
      streak += 1;
    } else {
      streak = 1;
    }

    const history = habit.history
      ? habit.history + "," + today
      : today;

    const updated = await Habit.updateHabit(
      id,
      streak,
      today,
      history
    );

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// DELETE HABIT
router.delete("/:id", async (req, res) => {
  try {
    await Habit.deleteHabit(req.params.id);
    res.json({ message: "Habit deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;