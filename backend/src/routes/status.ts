import { Response, Router } from "express";
import { authMiddleware } from "../auth.js";
import { checkAppDBConnection, checkSplanDBConnection } from "../services/db.js";
import { checkMailConnection } from "../services/mailer.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import { serviceStatusLimiter } from "../utils/rateLimiter.js";

const router = Router();

router.get("/mailserver", authMiddleware, serviceStatusLimiter, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkMailConnection(Number(req.session.userId));
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});

router.get("/database/app", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkAppDBConnection(Number(req.session.userId));
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing app database connection.", error: error?.message || error });
  }
});

router.get("/database/splan", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkSplanDBConnection(Number(req.session.userId));
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing splan database connection.", error: error?.message || error });
  }
});

export default router;
