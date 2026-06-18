const pool = require("../config/db");

// GET ALL HABITS
const getHabits = () => {
  return pool.query("SELECT * FROM habits ORDER BY id DESC");
};

// ADD HABIT
const addHabit = (name) => {
  return pool.query(
    "INSERT INTO habits (name, streak, last_completed, history) VALUES ($1, 0, NULL, '') RETURNING *",
    [name]
  );
};

// GET ONE HABIT
const getHabitById = (id) => {
  return pool.query("SELECT * FROM habits WHERE id = $1", [id]);
};

// UPDATE HABIT
const updateHabit = (id, streak, lastCompleted, history) => {
  return pool.query(
    `UPDATE habits 
     SET streak = $1, last_completed = $2, history = $3
     WHERE id = $4
     RETURNING *`,
    [streak, lastCompleted, history, id]
  );
};

// DELETE HABIT
const deleteHabit = (id) => {
  return pool.query("DELETE FROM habits WHERE id = $1", [id]);
};

module.exports = {
  getHabits,
  addHabit,
  getHabitById,
  updateHabit,
  deleteHabit,
};