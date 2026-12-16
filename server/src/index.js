import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { authRouter } from "./routes/auth.js";
import { prisma } from "./lib/prisma.js";

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(",") ?? false,
  credentials: true
}));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", database: "connected", version: "3.0.0" });
  } catch {
    res.status(503).json({ status: "error", database: "unavailable" });
  }
});

app.use("/api/auth", authRouter);

app.use((req, res) => {
  res.status(404).json({ error: "NOT_FOUND", path: req.path });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
});

app.listen(port, () => {
  console.log(`DROP FLOW API listening on port ${port}`);
});

process.on("beforeExit", async () => {
  await prisma.$disconnect();
});