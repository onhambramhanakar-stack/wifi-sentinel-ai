import { Router } from "express";
import {
  authenticateRequest,
  getProfile,
  loginAccount,
  registerAccount,
  type AuthenticatedRequest
} from "../services/authService.js";

export const authRoutes = Router();

authRoutes.post("/login", async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    res.status(400).json({ message: "Email and password are required." });
    return;
  }

  const response = await loginAccount(email, password);

  if (!response) {
    res.status(401).json({ message: "Invalid credentials." });
    return;
  }

  res.json(response);
});

authRoutes.post("/register", async (req, res) => {
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!name || !email || !password) {
    res.status(400).json({ message: "Name, email, and password are required." });
    return;
  }

  try {
    const response = await registerAccount(name, email, password);
    res.status(201).json(response);
  } catch (error) {
    res.status(409).json({
      message: error instanceof Error ? error.message : "Unable to create account."
    });
  }
});

authRoutes.get("/profile", authenticateRequest, (req, res) => {
  const accountId = (req as AuthenticatedRequest).user?.sub;

  if (!accountId) {
    res.status(401).json({ message: "Missing authenticated user context." });
    return;
  }

  const profile = getProfile(accountId);

  if (!profile) {
    res.status(404).json({ message: "Profile not found." });
    return;
  }

  res.json(profile);
});
