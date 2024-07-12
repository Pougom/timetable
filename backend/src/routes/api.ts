import { Request, Response, Router } from "express";
import { authMiddleware, login, logout, resetPassword } from "../auth.js";
import cronRoutes from "../cron/cron.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import authRoutes from "./auth.js";
import courseRoutes from "./course.js";
import locationRoutes from "./location.js";
import mediaRoutes from "./media.js";
import settingRoutes from "./setting.js";
import statusRoutes from "./status.js";
import usersRoutes from "./users.js";

// Initiale Tests beim Start

const router = Router();

/**
 * Routes with Router
 */
router.use("/auth", authRoutes);
router.use("/user", usersRoutes);
router.use("/course", courseRoutes);
router.use("/media", mediaRoutes);
router.use("/cron", cronRoutes);
router.use("/status", statusRoutes);
router.use("/setting", settingRoutes);
router.use("/location", locationRoutes);

/**
 * API routes
 */
router.get("/ping", (_req: Request, res: Response) => {
  res.send({ message: "pong" });
});

router.post("/login", login);

// Logout
router.post("/logout", authMiddleware, logout);

router.post("/reset-password", (req: Request, res: Response) => {
  const { email } = req.body;

  try {
    resetPassword(email);

    res.status(200).send({ message: "Password reset email sent" });
  } catch (error: Error | any) {
    console.error("Error resetting password:", error);
    res.status(500).send({ message: "Error resetting password: " + error?.message || error });
  }
});

router.get("/checkAuth", authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  res.json({ authenticated: true, userId: Number(req.session.userId) });
});

export default router;
