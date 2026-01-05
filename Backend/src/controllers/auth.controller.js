import { db } from "../config/db.js";
import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs"; // enable when DB supports hashing

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const [rows] = await db.query(
      "SELECT member_id, user_id, name, email_id, password FROM meddolic_user_details WHERE email_id = ?",
      [email]
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const user = rows[0];

    // Plain password check (temporary)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password"
      });
    }

    let role = "user";
    const adminPrefixes = ["ZT", "BDM", "HR"];
    if (adminPrefixes.some(prefix => user.user_id.startsWith(prefix))) {
      role = "admin";
    }

    const token = jwt.sign(
      {
        member_id: user.member_id,
        user_id: user.user_id,
        name: user.name,
        email: user.email_id,
        role
      },
      process.env.JWT_SECRET || "mySecretKey",
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        member_id: user.member_id,
        user_id: user.user_id,
        name: user.name,
        email: user.email_id,
        role
      }
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
