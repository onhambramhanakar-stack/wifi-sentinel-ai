import { v4 as uuid } from "uuid";
import type { Server } from "socket.io";
import { buildDashboardSnapshot, store } from "../data/store.js";
import { generatePredictions } from "./aiClient.js";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const timeLabel = () =>
  new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  });

export function createSimulationService(io: Server) {
  let intervalId: NodeJS.Timeout | null = null;

  async function tick() {
    store.rooms = store.rooms.map((room, index) => {
      const motionShift = Math.round(Math.sin(Date.now() / 60000 + index) * 6);
      const occupancyShift = index % 2 === 0 ? 1 : -1;
      const motionScore = clamp(room.motionScore + motionShift, 8, 96);
      const occupancy = clamp(room.occupancy + occupancyShift, 0, room.capacity);
      const signalStrength = clamp(room.signalStrength + (index % 3 === 0 ? -1 : 1), 65, 98);

      return {
        ...room,
        occupancy,
        motionScore,
        signalStrength,
        riskLevel: motionScore > 72 ? "high" : motionScore > 38 ? "medium" : "low",
        status: motionScore > 72 ? "alert" : motionScore > 38 ? "monitoring" : "clear",
        lastEvent:
          motionScore > 72
            ? "Live anomaly pattern requires review"
            : occupancy > room.capacity * 0.7
              ? "Crowding trend developing"
              : "Normal environmental signature"
      };
    });

    const leadRoom = [...store.rooms].sort((left, right) => right.motionScore - left.motionScore)[0];

    const event = {
      id: uuid(),
      roomName: leadRoom.name,
      timestamp: timeLabel(),
      confidence: Number((0.72 + leadRoom.motionScore / 400).toFixed(2)),
      intensity: leadRoom.motionScore,
      activity: leadRoom.motionScore > 72 ? "anomalous corridor movement" : "routine circulation",
      source: leadRoom.motionScore > 72 ? "Anomaly detector" : "Fusion classifier"
    };

    store.motionTimeline = [event, ...store.motionTimeline].slice(0, 6);
    store.predictions = await generatePredictions(store.rooms);
    store.devices = store.devices.map((device, index) => ({
      ...device,
      battery: clamp(device.battery - (index === 2 ? 1 : 0), 42, 100),
      signalStrength: clamp(device.signalStrength + (index % 2 === 0 ? 1 : -1), 68, 98),
      status: device.signalStrength < 75 ? "warning" : device.status === "offline" ? "offline" : "online",
      lastSeen: "Just now"
    }));
    store.sensors = store.sensors.map((sensor, index) => ({
      ...sensor,
      value: Number((sensor.value + (index % 2 === 0 ? 0.4 : -0.2)).toFixed(1)),
      trend: index % 2 === 0 ? "up" : "steady"
    }));
    store.cameras = store.cameras.map((camera) => ({
      ...camera,
      motion: camera.roomName === leadRoom.name || leadRoom.motionScore > 66
    }));

    if (leadRoom.motionScore > 74) {
      const nextAlert = {
        id: uuid(),
        title: "Live motion escalation",
        description: `${leadRoom.name} crossed the configured anomaly threshold.`,
        severity: leadRoom.name === "R&D Lab" ? "critical" : "warning",
        roomName: leadRoom.name,
        status: "open",
        timestamp: timeLabel()
      } as const;

      store.alerts = [nextAlert, ...store.alerts].slice(0, 6);
      io.emit("alert:new", nextAlert);
    }

    store.analytics = [
      ...store.analytics.slice(1),
      {
        name: timeLabel(),
        motion: Math.round(store.rooms.reduce((sum, room) => sum + room.motionScore, 0) / store.rooms.length),
        occupancy: store.rooms.reduce((sum, room) => sum + room.occupancy, 0),
        signal: Math.round(store.rooms.reduce((sum, room) => sum + room.signalStrength, 0) / store.rooms.length),
        risk: Math.round(store.rooms.reduce((sum, room) => sum + room.motionScore, 0) / store.rooms.length * 0.72)
      }
    ];

    store.systemHealth = {
      signalEngine: "online",
      api: "online",
      ai: leadRoom.motionScore > 88 ? "warning" : "online",
      devicesOnline: store.devices.filter((device) => device.status === "online").length,
      networkScore: store.analytics[store.analytics.length - 1].signal
    };

    io.emit("snapshot", buildDashboardSnapshot());
  }

  return {
    start() {
      if (!intervalId) {
        intervalId = setInterval(() => {
          void tick();
        }, 6000);
      }
    },
    stop() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }
  };
}
