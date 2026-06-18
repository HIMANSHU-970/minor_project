const pool = require("../config/db");

// GET TODOS
const getTodos = async (req, res) => {
  try {
    const { userId } = req.params;

    const todos = await pool.query(
      "SELECT * FROM todos WHERE user_id=$1 ORDER BY id DESC",
      [userId]
    );

    res.json(todos.rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// ADD TODO
const addTodo = async (req, res) => {
  try {
    const { userId, task } = req.body;

    const result = await pool.query(
      "INSERT INTO todos(user_id, task) VALUES($1,$2) RETURNING *",
      [userId, task]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE TODO
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM todos WHERE id=$1",
      [id]
    );

    res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// COMPLETE TODO
const toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      `UPDATE todos
       SET completed = NOT completed
       WHERE id=$1`,
      [id]
    );

    res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTodos,
  addTodo,
  deleteTodo,
  toggleTodo,
};