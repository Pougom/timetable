import { Response, Router } from "express";
import { authMiddleware } from "../auth.js";
import { app_db } from "../services/db.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";

const router = Router();

router.get("/", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).send({ message: "Unauthorized" });
    }
    const result = await app_db.query("SELECT * FROM users WHERE id = $1", [Number(req.session.userId)]);

    let user = result.rows[0];
    delete user.password;

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
