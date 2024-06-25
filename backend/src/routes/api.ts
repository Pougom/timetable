import { Request, Response, Router } from "express";
import { authMiddleware, login, logout, resetPassword } from "../auth.js";
import { checkDatabaseConnection, checkSmtpConnection } from "../checkConnections.js";
import "../cron.js"; // Cronjob wird hier eingebunden, eine Ebene höher
import syncAppointmentsRoute from "../syncAppointments.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import courseRoutes from "./course.js";
import mediaRoutes from "./media.js";
import userRoutes from "./user.js";
import usersRoutes from "./users.js";

// Initiale Tests beim Start
checkDatabaseConnection();
checkSmtpConnection();

const router = Router();

// Beispielinhalt für api.js
export const someApiFunction = () => {
  console.log("API function called");
};

/**
 * Routes with Router
 */
router.use("/user", userRoutes);
router.use("/users", usersRoutes);
router.use("/course", courseRoutes);
router.use("/media", mediaRoutes);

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

router.post("/createInstance", syncAppointmentsRoute);

export default router;
