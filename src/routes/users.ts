import bcrypt from "bcrypt";
import { Response, Router } from "express";
import { authMiddleware } from "../auth.js";
import { app_db } from "../db.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import DatabaseError from "../types/DatabaseError.js";
import User from "../types/User.js";
import { checkEmail, checkName, checkPassword } from "../utils/validation.js";

import "../types/session.js";

const router = Router();

router.post("/add", authMiddleware, register);

router.get("/", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.session?.userId && !(await isAdmin(Number(req.session.userId)))) {
      return res.status(401).send({ message: "Unauthorized" });
    }

    const result = await app_db.query("SELECT * FROM users");

    for (const user of result.rows) {
      delete user.password;
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export async function getUser(id: number): Promise<User | null> {
  try {
    const result = await app_db.query("SELECT * FROM users WHERE id = $1", [id]);

    let user = result.rows[0];
    delete user.password;

    return user;
  } catch (err) {
    return null;
  }
}

async function isAdmin(id: number): Promise<boolean> {
  try {
    const user = await getUser(id);
    if (user?.isadmin) {
      return true;
    }
  } catch (err) {
    console.error("Error Querying User: ", err);
  }
  return false;
}

export async function register(req: AuthenticatedRequest, res: Response) {
  // Check if User is admin User
  try {
    if (!req.session?.userId && !(await isAdmin(Number(req.session.userId)))) {
      return res.status(401).send({ message: "Unauthorized" });
    }
  } catch (err) {
    return res.status(500).send({ message: "Error checking user" });
  }

  try {
    const { username, email, password } = req.body;

    if (checkEmail(email)) {
      return res.status(400).send(checkEmail(email));
    } else if (checkPassword(password)) {
      return res.status(400).send(checkPassword(password));
    } else if (checkName(username)) {
      return res.status(400).send(checkName(username));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const sqlResult = await app_db.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id",
      [username, email, hashedPassword]
    );

    if (sqlResult.rowCount === 1) {
      return res.status(201).json({ message: "User registered", userId: sqlResult.rows[0].id });
    }
  } catch (err) {
    const dbError = err as DatabaseError;
    if (dbError?.code === "23505") {
      return res.status(406).json({ message: dbError?.detail || "User existiert bereits.", error: err });
    }
    res.status(500).json({ message: "Error registering user" });
  }
}

export default router;
