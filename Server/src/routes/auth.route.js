import { Router } from "express";
import passport from "passport";
import { signup, login, logout, getMe, googleCallback } from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { authLimiter } from "../middleware/rateLimiter.middleware.js";

const router = Router();

// Public — rate limited
router.post("/signup", authLimiter, signup);
router.post("/login",  authLimiter, login);
router.post("/logout", logout);

// Google OAuth routes
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${process.env.CLIENT_URL || 'http://localhost:5173'}/login` }),
  googleCallback
);

// Protected
router.get("/me", protect, getMe);

export default router;
