import nodemailer from "nodemailer";
import { MailServiceStatus } from "src/types/ServiceStatus.js";
import { isAdmin } from "./user.js";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT), // Umwandlung in Zahl
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
}) as nodemailer.Transporter;

export default transporter;

export async function sendMail(to: string, subject: string, text: string, html?: string): Promise<any> {
  return await transporter.sendMail({
    from: `"WHS-Raumplanung" <${process.env.SMTP_MAIL}>`,
    to: to,
    subject: `WHS-Raumplanung - ${subject}`,
    text: text,
    html: html,
  });
}

export async function checkMailConnection(userId: number): Promise<MailServiceStatus> {
  const startTime = Date.now();
  let available = null;

  transporter.verify(function (error, success) {
    if (error) {
      console.debug("Mailserver not available: ", error.message);
    }
    available = success;
  });

  while (available === null || Date.now() - startTime < 10000) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const latency = available ? Date.now() - startTime : -1;

  if (await isAdmin(userId)) {
    return {
      latency: latency,
      port: process.env.SMTP_PORT,
      host: process.env.SMTP_HOST,
      user: process.env.SMTP_USER,
      mail: process.env.SMTP_MAIL,
    };
  } else {
    return {
      latency: latency,
      mail: process.env.SMTP_MAIL,
    };
  }
}
