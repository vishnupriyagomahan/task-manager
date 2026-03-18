import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Database Connection */
mongoose
  .connect("mongodb://127.0.0.1:27017/taskdb")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* Routes */
app.use("/api/tasks", taskRoutes);

/* Server */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});