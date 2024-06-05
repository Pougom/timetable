import bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import { Request, Response } from "express";
import session from "express-session";

import { app_db } from "./db.js";
import transporter from "./mail.js";
import { checkEmail, checkName, checkPassword } from "./utils/validation.js";

// Typdefinitionen importieren
import "./types/session";

interface SessionRequest extends Request {
  session: session.Session & Partial<session.SessionData> & { userId?: string };
}

export async function login(req: SessionRequest, res: Response) {
  try {
    const { idString, password } = req.body;

    let result;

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

export async function register(req: SessionRequest, res: Response) {
  // Check if User is admin User
  try {
    const sqlResult = await app_db.query("SELECT * FROM users WHERE id = $1", [req.session.userId]);
    const user = sqlResult.rows[0];
    if (user.isAdmin === false) {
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
    res.status(500).send("Error registering user");
  }
}

export async function logout(req: SessionRequest, res: Response) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error logging out");
    }
    res.send({ message: "Logout successful" });
  });
}

export async function resetPassword(req: Request, res: Response) {
  const { email } = req.body;

  try {
    // Generate a new random password
    const newPassword = randomBytes(8).toString("hex");

    // Update the password in the database (you might want to hash it first)
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const sqlResult = await app_db.query("UPDATE users SET password = $1 WHERE email = $2 RETURNING id", [
      hashedPassword,
      email,
    ]);

    if (sqlResult.rowCount === 0) {
      return res.status(404).send({ message: "User not found!" });
    }

    // Send the email
    await transporter.sendMail({
      from: `"WHS-Raumplanung" <${process.env.SNMP_MAIL}>`,
      to: email,
      subject: "WHS-Raumplanung - Password Reset",
      text: `Your new password is: ${newPassword}`,
      html: `<p>Your new password is: <strong>${newPassword}</strong></p>`,
    });

    res.status(200).send({ message: "Password reset email sent" });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).send({ message: "Error resetting password" });
  }
}
