import "dotenv/config";
import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.js";

const app = express();
const port = Number(process.env.PORT || 8080);

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
}));

app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "EARS Studio API",
    version: "0.3.0"
  });
});

app.use("/api/ai", aiRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    error: "An unexpected server error occurred."
  });
});

app.listen(port, () => {
  console.log(`EARS Studio API listening on port ${port}`);
});