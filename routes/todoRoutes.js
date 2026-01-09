import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  getTodos,
  addTodo,
  deleteTodo,  
  updateTodo
} from "../controllers/todoController.js";

const router = express.Router();

router.get("/", authMiddleware, getTodos);
router.post("/", authMiddleware, addTodo);
router.put("/:id", authMiddleware, updateTodo);
router.delete("/:id", authMiddleware, deleteTodo);



export default router;
