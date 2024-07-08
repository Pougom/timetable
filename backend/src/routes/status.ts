import { Router } from "express";
import { authMiddleware } from "src/auth.js";
import { checkAppDBConnection, checkSplanDBConnection } from "src/services/db.js";
import { checkMailConnection } from "src/services/mailer.js";
import AuthenticatedRequest from "src/types/AuthenticatedRequest.js";
import { serviceStatusLimiter } from "src/utils/rateLimiter.js";

const router = Router();

router.get("/mailserver", authMiddleware, serviceStatusLimiter, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkMailConnection(_req);
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});

router.get("/database/app", authMiddleware, serviceStatusLimiter, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkAppDBConnection(_req);
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});
router.get(
  "/database/splan",
  authMiddleware,
  serviceStatusLimiter,
  async (_req: AuthenticatedRequest, res: Response) => {
    try {
      const status = await checkSplanDBConnection(_req);
      res.json(status);
    } catch (error: Error | any) {
      res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
    }
  },
);

export default router;
