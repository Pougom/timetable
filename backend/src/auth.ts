import bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import { NextFunction, Response } from "express";
import { PoolClient, QueryResult } from "pg";
import { app_db } from "./services/db.js";
import { sendMail } from "./services/mailer.js";
import AuthenticatedRequest from "./types/AuthenticatedRequest.js";
import { checkEmail } from "./utils/validation.js";

// Middleware zum Schutz geschützter Routen
export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

export async function login(req: AuthenticatedRequest, res: Response) {
  try {
    const { idString, password } = req.body;

    let result = undefined as QueryResult | undefined;

    // Check if provided idString is an email or username
    if (checkEmail(idString) === undefined) {
      result = await app_db.query("SELECT * FROM users WHERE email = $1", [idString]);
    } else {
      result = await app_db.query("SELECT * FROM users WHERE username = $1", [idString]);
    }
    const user = result.rows[0];

    if (user && (await bcrypt.compare(password, user.password))) {
      req.session.userId = user.id;

      res.json({ message: "Logged in", userId: user.id });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: "Error logging in" });
  }
}

export async function logout(req: AuthenticatedRequest, res: Response) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error logging out");
    }
    res.send({ message: "Logout successful" });
  });
}

export async function resetPassword(email: string, client?: PoolClient): Promise<any> {
  // Generate a new random password
  const newPassword = randomBytes(8).toString("hex");

  // Update the password in the database (you might want to hash it first)
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  const sqlQuery = "UPDATE users SET password = $1 WHERE email = $2 RETURNING id";
  let sqlResult;
  if (client) {
    sqlResult = await client.query(sqlQuery, [hashedPassword, email]);
  } else {
    sqlResult = await app_db.query(sqlQuery, [hashedPassword, email]);
  }

  if (sqlResult.rowCount === 0) {
    throw new Error("User not found!");
  }

  // Send the email
  return await sendMail(
    email,
    "Password Reset",
    `Your new password is: ${newPassword}`,
    `<p>Your new password is: <strong>${newPassword}</strong></p>`,
  );
}
