import nodemailer from "nodemailer";
import AuthenticatedRequest from "src/types/AuthenticatedRequest.js";
import { isAdmin } from "./userservice.js";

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

export async function checkMailConnection(req: AuthenticatedRequest) {
  const startTime = Date.now();
  let available = null;

  transporter.verify(function (error, success) {
    if (error) {
      console.debug("Mailserver connection status: ", success, error);
    }
    available = success;
  });
  while (available === null) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  console.log(transporter);
  const endTime = Date.now();
  const latency = endTime - startTime;

  if (await isAdmin(Number(req.session.userId))) {
    return {
      available: available,
      latency: latency,
      mailAddress: process.env.SMTP_MAIL,
      port: process.env.SMTP_PORT,
      host: process.env.SMTP_HOST,
      user: process.env.SMTP_USER,
    };
  } else {
    return {
      available: available,
      latency: latency,
      mailAddress: process.env.SMTP_MAIL,
      port: null,
      host: null,
      user: null,
    };
  }
}
