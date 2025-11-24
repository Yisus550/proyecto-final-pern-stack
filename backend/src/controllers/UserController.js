import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

export default class UserController {
  static async createUser(req, res) {
    const { name, email, password } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hashedPassword });

      return user;
    } catch (error) {
      console.log("Error during user creation:", error.message);
      return res.status(500).json({ error: "Registration failed" });
    }
  }

  static async authenticateUser(req, res) {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        throw new Error("User not found");
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new Error("Invalid credentials");
      }

      return user;
    } catch (error) {
      return res.status(401).json({ error: "Authentication failed" });
    }
  }
}
