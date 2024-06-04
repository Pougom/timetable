import { authMiddleware } from "./auth.js";
import { app_db } from "./db.js";

export function usersRoutes(app) {
  app.post("/register", authMiddleware, register);

  app.get("/user", authMiddleware, async (req, res) => {
    try {
      const result = await app_db.query("SELECT * FROM users WHERE id = $1", [req.session.userId]);

      let user = result.rows[0];
      delete user.password;

      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });
}

export async function register(req, res) {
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
      return res.status(201).json({ message: "User registered", userId: result.rows[0].id });
    }
  } catch (err) {
    res.status(500).send("Error registering user");
  }
}
