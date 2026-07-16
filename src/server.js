import "dotenv/config";

import cors from "cors";
import express from "express";

import { connectDB } from "./lib/db.js";
import routes from "./routes/index.route.js";

const app = express();
const port = process.env.PORT || 3000;
const host = process.env.HOST || "0.0.0.0";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Express + PostgreSQL API is running",
    endpoints: ["/health", "/products", "/api/health", "/api/products"],
  });
});

app.use("/", routes);

async function startServer() {
  try {
    await connectDB();

    app.listen(port, host, () => {
      console.log(`API listening on http://${host}:${port}`);
    });
  } catch (error) {
    console.error("Failed to initialize database connection", error);
    process.exit(1);
  }
}

startServer();
