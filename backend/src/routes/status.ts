import { Response, Router } from "express";
import { authMiddleware } from "../auth.js";
import { app_db, checkDBConnection, splan_db } from "../services/db.js";
import { checkMailConnection } from "../services/mailer.js";
import { isAdmin } from "../services/user.js";
import AuthenticatedRequest from "../types/AuthenticatedRequest.js";
import { DatabaseServiceStatus, MailServiceStatus } from "../types/ServiceStatus.js";

const router = Router();

interface SavedServiceStatus {
  latency: number;
  isRunning: boolean;
  error: string;
  lastChecked: Date;
}

const POLLING_INTERVAL = Number(process.env.SERVICE_POLLING_INTERVAL) || 60000;

async function getServiceStatus(serviceKey: string): Promise<SavedServiceStatus | null> {
  try {
    const response = await app_db.query(
      "SELECT latency, is_running, error, last_checked FROM service_status WHERE type = $1 ORDER BY last_checked DESC LIMIT 1;",
      [serviceKey],
    );
    if (response.rowCount === 0) {
      return null;
    }
    return {
      latency: response.rows[0].latency,
      isRunning: response.rows[0].is_running,
      error: response.rows[0].error,
      lastChecked: response.rows[0].last_checked,
    };
  } catch (error: Error | any) {
    if (error instanceof Error) {
      console.error("Error at getting service status from database: ", error.message);
    }
  }
  return null;
}

async function setServiceStatus(serviceKey: string, status: DatabaseServiceStatus | MailServiceStatus): Promise<void> {
  try {
    await app_db.query(
      "INSERT INTO service_status (type, latency, is_running, last_checked) VALUES ($1, $2, $3, $4);",
      [serviceKey, status.latency, status.isRunning, status.lastChecked],
    );
  } catch (error: Error | any) {
    if (error instanceof Error) {
      console.error("Error at setting service status: ", error.message);
    }
  }
}

export async function queryNewStatus(
  serviceKey: string,
  checkFunction: (userId: number) => Promise<MailServiceStatus | DatabaseServiceStatus>,
  userId: number,
): Promise<MailServiceStatus | DatabaseServiceStatus> {
  const newStatus = await checkFunction(userId);
  setServiceStatus(serviceKey, newStatus);
  return newStatus;
}

async function checkMailConnectionRoute(userId: number): Promise<MailServiceStatus> {
  const status = await checkMailConnection();

  if (await isAdmin(userId)) {
    return {
      ...status,
      mail: process.env.SMTP_MAIL,
      port: process.env.SMTP_PORT,
      host: process.env.SMTP_HOST,
      user: process.env.SMTP_USER,
    };
  } else {
    return {
      ...status,
      mail: process.env.SMTP_MAIL,
    };
  }
}

router.get("/mailserver", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await getServiceStatus("mail");

    if (status === null || Date.now() - status.lastChecked.getTime() > POLLING_INTERVAL) {
      return res.json(await queryNewStatus("mail", checkMailConnectionRoute, Number(req.session.userId)));
    } else {
      return res.json(status);
    }
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing mailserver connection.", error: error?.message || error });
  }
});

async function checkAppDBConnection(userId: number): Promise<DatabaseServiceStatus> {
  const dbConnection = await checkDBConnection(app_db);

  if (await isAdmin(userId)) {
    return {
      ...dbConnection,
      name: process.env.DB_APP_NAME,
      port: process.env.DB_APP_PORT,
      host: process.env.DB_APP_HOST,
      user: process.env.DB_APP_USER,
    };
  } else {
    return dbConnection;
  }
}

async function checkSplanDBConnection(userId: number): Promise<DatabaseServiceStatus> {
  const dbConnection = await checkDBConnection(splan_db);

  if (await isAdmin(userId)) {
    return {
      ...dbConnection,
      name: process.env.DB_SPLAN_NAME,
      port: process.env.DB_SPLAN_PORT,
      host: process.env.DB_SPLAN_HOST,
      user: process.env.DB_SPLAN_USER,
    };
  } else {
    return dbConnection;
  }
}

router.get("/database/app", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await checkAppDBConnection(Number(req.session.userId));
    res.json(status);
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing app database connection.", error: error?.message || error });
  }
});

router.get("/database/splan", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const status = await getServiceStatus("splan-db");

    if (status === null || Date.now() - status.lastChecked.getTime() > POLLING_INTERVAL) {
      return res.json(await queryNewStatus("splan-db", checkSplanDBConnection, Number(req.session.userId)));
    } else {
      return res.json(status);
    }
  } catch (error: Error | any) {
    res.status(500).json({ message: "Error at testing splan database connection.", error: error?.message || error });
  }
});

export default router;
