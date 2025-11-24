import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "../config/db.js";
import cors from "../config/cors.js";
import authRoute from "./routes/auth.js";

connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors);
app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
