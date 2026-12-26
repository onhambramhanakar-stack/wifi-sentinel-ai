import { Router } from "express";
import { buildDashboardSnapshot, presentUsers, store } from "../data/store.js";

export const systemRoutes = Router();

systemRoutes.get("/dashboard", (_req, res) => {
  res.json(buildDashboardSnapshot());
});

systemRoutes.get("/sensors", (_req, res) => {
  res.json(store.sensors);
});

systemRoutes.get("/motion/live", (_req, res) => {
  res.json(store.motionTimeline);
});

systemRoutes.get("/occupancy", (_req, res) => {
  res.json(
    store.rooms.map((room) => ({
      roomId: room.id,
      roomName: room.name,
      occupancy: room.occupancy,
      capacity: room.capacity,
      motionScore: room.motionScore
    }))
  );
});

systemRoutes.get("/alerts", (_req, res) => {
  res.json(store.alerts);
});

systemRoutes.get("/analytics", (_req, res) => {
  res.json(store.analytics);
});

systemRoutes.get("/devices", (_req, res) => {
  res.json(store.devices);
});

systemRoutes.get("/cameras", (_req, res) => {
  res.json(store.cameras);
});

systemRoutes.get("/users", (_req, res) => {
  res.json(presentUsers());
});

systemRoutes.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    systemHealth: store.systemHealth
  });
});

