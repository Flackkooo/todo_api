const express = require("express");

const {
  getAllTodos,
  createTodo,
  getOneTodo,
  updateTodo,
  deleteTodo,
} = require("../controller/todoController");

const router = express.Router();

router.get("/getAllTodos", getAllTodos);
router.get("/getOneTodo/:id", getOneTodo);
router.post("/createTodo", createTodo);
router.patch("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);

module.exports = router;
