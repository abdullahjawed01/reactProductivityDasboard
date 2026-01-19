
import Todo from "../models/Todo.js";

export const createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    user: req.userId,
  });
  res.status(201).json(todo);
};

export const getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.userId });
  res.json(todos);
};


export const editTodos = async (req, res) => {
  try {
    const updateData = {};

    if (req.body.title !== undefined) {
      updateData.title = req.body.title;
    }

    if (req.body.completed !== undefined) {
      updateData.completed = req.body.completed;
    }

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      updateData,
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const completedTodos = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { completed: true },
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
  } catch (error) {
    res.status(400).json(error);
  }
}


export const deleteTodo = async (req, res) => {
  await Todo.findOneAndDelete({
    _id: req.params.id,
    user: req.userId,
  });
  res.json({ message: "Deleted" });
};
