import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
import { connectDb } from "./config/db.js";

import notesRoutes from "./routes/notesRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 2025;

app.use(express.json());
app.use(cors({
  origin : "http://localhost:5173",
  
}))

app.use((req, res, next) => {
  console.log(`req method is ${req.method} and url is ${req.url}`);
  next();
});
app.use("/api", notesRoutes);

app.listen(PORT, () => {
  connectDb();
  console.log(`The server is running on port ${PORT}`);
});
