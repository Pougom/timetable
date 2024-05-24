import bcrypt from "bcrypt";
import { randomBytes } from "crypto";

import pool from "./db.js";
import transporter from "./mail.js";
import {
  checkEmail,
  checkPassword,
  checkUsername,
} from "./utils/validation.js";

export async function login(req, res) {
  const { idString, password } = req.body;
  try {
    let user = undefined;

    // Check if provided idString is an email or username
    if (checkEmail(idString) === undefined) {
      const result = await pool.query("SELECT * FROM users WHERE email = $1", [
        idString,
      ]);
      user = result.rows[0];
    } else {
      const result = await pool.query(
        "SELECT * FROM users WHERE username = $1",
        [idString]
      );
      user = result.rows[0];
    }
    
    if (user && (await bcrypt.compare(password, user.password))) {
      req.session.userId = user.id;
      req.session.secret = randomBytes(64).toString("hex"); // Generiere ein eigenes Secret für die Session

      res.json({ message: "Logged in", userId: user.id });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: "Error logging in" });
  }
}

export async function register(req, res) {
  const { username, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  if (!username || !email || !password) {
    return res.status(400).send("Missing fields");
  }
  if (checkEmail(email)) {
    return res.status(400).send(checkEmail(email));
  } else if (checkPassword(password)) {
    return res.status(400).send(checkPassword(password));
  } else if (checkUsername(username)) {
    return res.status(400).send(checkUsername(username));
  }

  try {
    await pool.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id",
      [username, email, hashedPassword]
    );
    res
      .status(201)
      .send({ message: "User registered", userId: result.rows[0].id });
  } catch (err) {
    res.status(500).send("Error registering user");
  }
}

export async function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error logging out");
    }
    res.send({ message: "Logout successful" });
  });
}

export async function resetPassword(req, res) {
  const { email } = req.body;

  try {
    // Generate a new random password
    const newPassword = randomBytes(8).toString("hex");

    // Update the password in the database (you might want to hash it first)
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const sqlResult = await pool.query("UPDATE users SET password = $1 WHERE email = $2 RETURNING id", [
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
