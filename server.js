import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import dotenv from "dotenv";

dotenv.config();



const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/todos", todoRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// auth routes
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
