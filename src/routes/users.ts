import bcrypt from "bcrypt";
import { Response, Router } from "express";
import { PoolClient } from "pg";
import { authMiddleware, resetPassword } from "../auth.js";
import { app_db } from "../services/db.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import DatabaseError from "../types/DatabaseError.js";
import User from "../types/User.js";
import { checkEmail, checkName, checkPassword } from "../utils/validation.js";

const router = Router();

router.post("/", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  // Check if User is admin User
  try {
    if (!req.session?.userId && !(await isAdmin(Number(req.session.userId)))) {
      return res.status(401).send({ message: "Unauthorized" });
    }
  } catch (err) {
    return res.status(500).send({ message: "Error checking user" });
  }

  const { username, email, password } = req.body;

  if (checkEmail(email)) {
    return res.status(400).send(checkEmail(email));
  } else if (password != "" && checkPassword(password)) {
    return res.status(400).send(checkPassword(password));
  } else if (checkName(username)) {
    return res.status(400).send(checkName(username));
  }

  const client = (await app_db.connect()) as PoolClient;

  try {
    client.query("BEGIN");

    const hashedPassword = password == "" ? "" : await bcrypt.hash(password, 10);

    const sqlResult = await client.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id",
      [username, email, hashedPassword]
    );

    if (sqlResult.rowCount === 1) {
      if (password == "") await resetPassword(email, client);

      await client.query("COMMIT");
      return res.status(201).json({ message: "User registered", userId: sqlResult.rows[0].id });
    }
  } catch (err: any) {
    const dbError = err as DatabaseError;
    if (dbError?.code === "23505") {
      return res.status(406).json({ message: dbError?.detail || "User existiert bereits.", error: err });
    }
    res.status(500).json({ message: "Error registering user: " + err?.message || err });
  } finally {
    client.query("ROLLBACK");
    client.release();
  }
});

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

router.patch("/:id", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  if ((!req.session?.userId && Number(req.session.userId) !== id) || !(await isAdmin(Number(req.session.userId)))) {
    return res.status(401).send({ message: "Unauthorized" });
  }

  const { username, email, password, isadmin } = req.body;

  if (!username && !email && !password && isadmin == undefined) {
    return res.status(400).json({ message: "Nothing to update" });
  }
  const updatedUser = await getUser(id);

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  const client = (await app_db.connect()) as PoolClient;

  try {
    await client.query("BEGIN");

    if (username) {
      if (checkName(username)) {
        return res.status(400).send(checkName(username));
      } else if (username !== updatedUser.username) {
        await app_db.query("UPDATE users SET username = $1 WHERE id = $2", [username, id]);
      }
    }
    if (email) {
      if (checkEmail(email)) {
        return res.status(400).send(checkEmail(email));
      } else if (email !== updatedUser.email) {
        await app_db.query("UPDATE users SET email = $1 WHERE id = $2", [email, id]);
      }
    }
    if (password) {
      if (checkPassword(password)) {
        return res.status(400).send(checkPassword(password));
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      await app_db.query("UPDATE users SET password = $1 WHERE id = $2", [hashedPassword, id]);
    }
    if (isadmin !== undefined) {
      await app_db.query("UPDATE users SET isadmin = $1 WHERE id = $2", [isadmin, id]);
    }

    await client.query("COMMIT");
    return res.status(200).json({ message: "User updated" });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ message: "Server error" });
  } finally {
    if (client) client.release();
  }
});

router.delete("/:id", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  if ((!req.session?.userId && Number(req.session.userId) !== id) || !(await isAdmin(Number(req.session.userId)))) {
    return res.status(401).send({ message: "Unauthorized" });
  }

  try {
    const result = await app_db.query("DELETE FROM users WHERE id = $1", [id]);

    if (result.rowCount === 1) {
      return res.status(200).json({ message: "User deleted" });
    }

    res.status(404).json({ message: "User not found" });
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

export default router;
