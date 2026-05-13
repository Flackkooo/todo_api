const todoModel = require("../model/todoModel");

const getAllTodos = async (req, res) => {
  try {
    const todos = await todoModel.find();
    res
      .status(200)
      .json({message: "To-do list fetched successfully", data: todos});
  } catch (error) {
    res
      .status(500)
      .json({message: "Error fetching to-do list", error: error.message});
  }
};

const getOneTodo = async (req, res) => {
  try {
    const {id} = req.params;
    const todo = await todoModel.findById(id);
    res
      .status(200)
      .json({message: "To-do list fetched successfully", data: todo});
  } catch (error) {
    res
      .status(500)
      .json({message: "Error fetching to-do list", error: error.message});
  }
};

const createTodo = async (req, res) => {
  try {
    const {title, details} = req.body;
    const todo = await todoModel.create({
      title,
      details,
    });
    res
      .status(201)
      .json({message: "New to-do list successfully created", data: todo});
  } catch (error) {
    res
      .status(500)
      .json({message: "Error creating to-do list", error: error.message});
  }
};

const updateTodo = async (req, res) => {
  try {
    const {completed} = req.body;
    const todo = await todoModel.findByIdAndUpdate(
      req.params.id,
      {completed: true},
      {new: true},
    );
    res
      .status(200)
      .json({message: "To-do list updated sucessfully", data: todo});
  } catch (error) {
    res
      .status(500)
      .json({message: "Error updating to-do list", error: error.message});
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todo = await todoModel.findByIdAndDelete(req.params.id);
    res
      .status(200)
      .json({message: "To-do list deleted successfully", data: todo});
  } catch (error) {
    res
      .status(500)
      .json({message: "Error deleting list", error: error.message});
  }
};

module.exports = {getAllTodos, getOneTodo, createTodo, updateTodo, deleteTodo};
