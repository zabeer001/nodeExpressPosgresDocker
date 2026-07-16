import { AppDataSource } from "../../../lib/db.js";

export async function healthCheckService(req, res) {
  await AppDataSource.query("SELECT 1");

  return res.status(200).json({
    success: true,
    status: "ok",
    database: "connected",
  });
}
