import mysql from "mysql2/promise";
import nodemailer from "nodemailer";

// Beispielkonfigurationen, passe diese entsprechend an
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "password",
  database: "test",
};

const smtpConfig = {
  host: "smtp.example.com",
  port: 587,
  secure: false, // true für 465, false für andere Ports
  auth: {
    user: "user@example.com",
    pass: "userpass",
  },
};

export async function checkDatabaseConnection() {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    await connection.query("SELECT 1");
    console.log("Datenbank ist erreichbar");
  } catch (error) {
    console.error("Fehler beim Verbinden zur Datenbank:", error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

export async function checkSmtpConnection() {
  const transporter = nodemailer.createTransport(smtpConfig);
  try {
    await transporter.verify();
    console.log("SMTP-Server ist erreichbar");
  } catch (error) {
    console.error("Fehler beim Verbinden zum SMTP-Server:", error);
  }
}
