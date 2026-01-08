import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import { connectDb } from "./config/db.js";

import notesRoutes from "./routes/notesRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 2025;
const __dirname = path.resolve();

app.use(express.json());

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}

app.use((req, res, next) => {
  console.log(`req method is ${req.method} and url is ${req.url}`);
  next();
});
app.use("/api", notesRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  connectDb();
  console.log(`The server is running on port ${PORT}`);
});
