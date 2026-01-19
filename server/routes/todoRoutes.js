import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createTodo,
  getTodos,
  editTodos,
  completedTodos,
  deleteTodo,
} from "../controllers/todo.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTodo);
router.get("/", getTodos);
router.put("/:id", editTodos);
router.put("/:id", completedTodos);
router.delete("/:id", deleteTodo);

export default router;
