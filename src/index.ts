import cors from "cors";
import express from "express";

import { env } from "./config/env";

const app = express();

const allowedOrigins = env.FRONTEND_ORIGIN === "*"
  ? true
  : env.FRONTEND_ORIGIN.split(",").map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins
  })
);
app.use(express.json({ limit: "256kb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    env: env.NODE_ENV
  });
});

app.get(`${env.API_PREFIX}/status`, (_req, res) => {
  res.status(200).json({
    message: "Backend is running",
    timestamp: new Date().toISOString()
  });
});

app.listen(env.PORT, () => {
  console.log(`Server listening on port ${env.PORT}`);
});
