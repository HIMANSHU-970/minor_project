const express = require("express");

const {
  getTodos,
  addTodo,
  deleteTodo,
  toggleTodo,
} = require("../controllers/todoController");

const router = express.Router();

router.get("/:userId", getTodos);

router.post("/", addTodo);

router.delete("/:id", deleteTodo);

router.put("/:id", toggleTodo);

module.exports = router;