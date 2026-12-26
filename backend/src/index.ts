import http from "node:http";
import cors from "cors";
import express from "express";
import { Server } from "socket.io";
import { env } from "./config/env.js";
import { buildDashboardSnapshot } from "./data/store.js";
import { authRoutes } from "./routes/authRoutes.js";
import { systemRoutes } from "./routes/systemRoutes.js";
import { authenticateRequest } from "./services/authService.js";
import { createSimulationService } from "./services/simulationService.js";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    name: "Guardian Wi-Fi Security API",
    status: "ok"
  });
});

app.use("/api", authRoutes);
app.use("/api", authenticateRequest, systemRoutes);

io.on("connection", (socket) => {
  socket.emit("snapshot", buildDashboardSnapshot());
});

const simulation = createSimulationService(io);
simulation.start();

server.listen(env.port, () => {
  console.log(`Guardian backend listening on http://localhost:${env.port}`);
});
