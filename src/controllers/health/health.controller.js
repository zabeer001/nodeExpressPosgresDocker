import { healthCheckService } from "./services/healthCheck.health.service.js";

export async function healthCheck(req, res) {
  try {
    return await healthCheckService(req, res);
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: "error",
      database: "disconnected",
    });
  }
}
