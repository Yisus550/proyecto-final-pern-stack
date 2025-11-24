import { Router } from "express";
import jwt from "jsonwebtoken";
import UserController from "../controllers/UserController.js";
import protect from "../middlewares/auth.js";

const router = Router();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

router.post("/register", async (req, res) => {
  try {
    const user = await UserController.createUser(req, res);
    const token = generateToken(user.id);

    res.cookie("token", token, cookieOptions);
    res.status(201).json({ user });
  } catch (error) {
    res.status(500).json({ error: "Registration failed" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const user = await UserController.authenticateUser(req, res);
    const token = generateToken(user.id);

    res.cookie("token", token, cookieOptions);
    res.status(200).json({ user });
  } catch (error) {
    res.status(401).json({ error: "Authentication failed" });
  }
});

router.get("/me", protect, async (req, res) => {
  res.json(req.user);
});

router.post("/logout", (req, res) => {
  res.clearCookie("token", { ...cookieOptions, maxAge: 1 });
  res.status(200).json({ message: "Logout successful" });
});

export default router;
