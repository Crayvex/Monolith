import User from "../models/User.model.js";
import { generateTokenAndSetCookie } from "../utils/token.js";

// ── POST /api/auth/signup ─────────────────────────────────────────────────────
export const signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // Basic field validation
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // Check for existing user
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      const field = existing.email === email.toLowerCase() ? "Email" : "Username";
      return res
        .status(409)
        .json({ success: false, message: `${field} is already in use` });
    }

    // Create user (password hashed by pre-save hook)
    const user = await User.create({ username, email, password });

    generateTokenAndSetCookie(res, user._id);

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      user,
    });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join(", ");
      return res.status(400).json({ success: false, message });
    }
    next(err);
  }
};

// ── POST /api/auth/login ──────────────────────────────────────────────────────
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    // Explicitly select password (schema has select: false)
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );

    if (!user || !(await user.comparePassword(password))) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    generateTokenAndSetCookie(res, user._id);

    // Strip password from response via toJSON
    res.json({
      success: true,
      message: "Logged in successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/logout ─────────────────────────────────────────────────────
export const logout = (_req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
  });

  res.json({ success: true, message: "Logged out successfully" });
};

// ── GET /api/auth/me  (requires protect middleware) ───────────────────────────
export const getMe = (req, res) => {
  // req.user is already populated by the protect middleware
  res.json({ success: true, user: req.user });
};

// ── GET /api/auth/google/callback ─────────────────────────────────────────────
export const googleCallback = (req, res) => {
  // req.user is populated by passport
  generateTokenAndSetCookie(res, req.user._id);
  // Redirect back to the client application
  const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
  res.redirect(clientUrl);
};
