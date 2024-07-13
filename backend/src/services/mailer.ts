import nodemailer from "nodemailer";
import { MailServiceStatus } from "src/types/ServiceStatus.js";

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

export async function checkMailConnection(): Promise<MailServiceStatus> {
  const startTime = Date.now();
  let isRunning = null;
  let message;

  transporter.verify((error) => {
    if (error) {
      console.debug("Mailserver not available: ", error.message);
      message = error.message;
      isRunning = false;
    } else {
      isRunning = true;
    }
  });

  while (isRunning == null && Date.now() - startTime < 10000) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const latency = isRunning == null ? -1 : Date.now() - startTime;

  return {
    latency: latency,
    isRunning: isRunning == null ? false : isRunning,
    error: message,
    lastChecked: new Date(),
  };
}
