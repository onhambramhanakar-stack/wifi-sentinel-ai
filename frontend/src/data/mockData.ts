import type {
  AlertItem,
  AnalyticsPoint,
  AuthResponse,
  CameraFeed,
  DashboardSnapshot,
  DeviceRecord,
  MotionEvent,
  PredictionItem,
  ReportRecord,
  RoomSnapshot,
  SensorRecord,
  SystemHealth,
  UserRecord
} from "../types";

const timeLabel = (offsetMinutes = 0) =>
  new Date(Date.now() + offsetMinutes * 60_000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const baseRooms = (): RoomSnapshot[] => [
  {
    id: "room-lobby",
    name: "Main Lobby",
    floor: "Ground Floor",
    capacity: 25,
    occupancy: 6,
    motionScore: 58,
    signalStrength: 88,
    riskLevel: "medium",
    status: "monitoring",
    lastEvent: "Visitor cluster detected near reception"
  },
  {
    id: "room-board",
    name: "Board Room",
    floor: "Level 1",
    capacity: 16,
    occupancy: 3,
    motionScore: 22,
    signalStrength: 91,
    riskLevel: "low",
    status: "clear",
    lastEvent: "Calm after scheduled meeting"
  },
  {
    id: "room-lab",
    name: "R&D Lab",
    floor: "Level 2",
    capacity: 12,
    occupancy: 4,
    motionScore: 76,
    signalStrength: 84,
    riskLevel: "high",
    status: "alert",
    lastEvent: "Irregular late-hour movement signature"
  },
  {
    id: "room-server",
    name: "Server Room",
    floor: "Level 2",
    capacity: 4,
    occupancy: 1,
    motionScore: 12,
    signalStrength: 95,
    riskLevel: "low",
    status: "clear",
    lastEvent: "Stable maintenance-only presence"
  },
  {
    id: "room-training",
    name: "Training Hall",
    floor: "Level 3",
    capacity: 40,
    occupancy: 14,
    motionScore: 43,
    signalStrength: 80,
    riskLevel: "medium",
    status: "monitoring",
    lastEvent: "High occupancy with orderly movement"
  },
  {
    id: "room-warehouse",
    name: "Warehouse",
    floor: "Annex",
    capacity: 30,
    occupancy: 2,
    motionScore: 67,
    signalStrength: 72,
    riskLevel: "high",
    status: "alert",
    lastEvent: "Unexpected aisle traversal after hours"
  }
];

const baseAlerts = (): AlertItem[] => [
  {
    id: "alert-1",
    title: "After-hours motion anomaly",
    description: "The R&D Lab showed a motion pattern outside its approved schedule.",
    severity: "critical",
    roomName: "R&D Lab",
    status: "open",
    timestamp: timeLabel(-2)
  },
  {
    id: "alert-2",
    title: "Warehouse path deviation",
    description: "Movement path suggests traversal through a restricted loading zone.",
    severity: "warning",
    roomName: "Warehouse",
    status: "investigating",
    timestamp: timeLabel(-8)
  },
  {
    id: "alert-3",
    title: "Lobby occupancy spike",
    description: "Occupancy rose above baseline during an unscheduled interval.",
    severity: "info",
    roomName: "Main Lobby",
    status: "open",
    timestamp: timeLabel(-14)
  },
  {
    id: "alert-4",
    title: "Signal quality degraded",
    description: "Receiver node in Training Hall dropped below the preferred signal band.",
    severity: "warning",
    roomName: "Training Hall",
    status: "resolved",
    timestamp: timeLabel(-25)
  }
];

const baseMotionTimeline = (): MotionEvent[] => [
  {
    id: "motion-1",
    roomName: "R&D Lab",
    timestamp: timeLabel(-1),
    confidence: 0.94,
    intensity: 82,
    activity: "rapid traversal",
    source: "Signal model"
  },
  {
    id: "motion-2",
    roomName: "Warehouse",
    timestamp: timeLabel(-4),
    confidence: 0.91,
    intensity: 76,
    activity: "restricted aisle movement",
    source: "Wi-Fi drift engine"
  },
  {
    id: "motion-3",
    roomName: "Main Lobby",
    timestamp: timeLabel(-7),
    confidence: 0.87,
    intensity: 54,
    activity: "group arrival",
    source: "Fusion classifier"
  },
  {
    id: "motion-4",
    roomName: "Training Hall",
    timestamp: timeLabel(-11),
    confidence: 0.83,
    intensity: 49,
    activity: "seated to standing transition",
    source: "Occupancy engine"
  },
  {
    id: "motion-5",
    roomName: "Board Room",
    timestamp: timeLabel(-18),
    confidence: 0.78,
    intensity: 25,
    activity: "meeting wrap-up",
    source: "Signal model"
  }
];

const basePredictions = (): PredictionItem[] => [
  {
    id: "pred-1",
    roomName: "Warehouse",
    title: "Elevated intrusion probability",
    horizon: "Next 15 minutes",
    probability: 0.82,
    recommendedAction: "Dispatch guard patrol and validate camera feed."
  },
  {
    id: "pred-2",
    roomName: "Main Lobby",
    title: "Occupancy crest expected",
    horizon: "Next 30 minutes",
    probability: 0.67,
    recommendedAction: "Prepare overflow queueing and additional staffing."
  },
  {
    id: "pred-3",
    roomName: "Training Hall",
    title: "Signal instability likely",
    horizon: "Next 20 minutes",
    probability: 0.58,
    recommendedAction: "Review signal coverage and interference sources."
  }
];

const baseDevices = (): DeviceRecord[] => [
  {
    id: "device-1",
    name: "Wi-Fi Signal Node A1",
    roomName: "Main Lobby",
    type: "Signal Node",
    status: "online",
    battery: 96,
    signalStrength: 89,
    lastSeen: "Just now"
  },
  {
    id: "device-2",
    name: "Wi-Fi Signal Node A2",
    roomName: "Main Lobby",
    type: "Signal Node",
    status: "online",
    battery: 100,
    signalStrength: 93,
    lastSeen: "Just now"
  },
  {
    id: "device-3",
    name: "Wi-Fi Signal Node L2",
    roomName: "R&D Lab",
    type: "Signal Node",
    status: "warning",
    battery: 64,
    signalStrength: 81,
    lastSeen: "1 min ago"
  },
  {
    id: "device-4",
    name: "Wi-Fi Signal Node W1",
    roomName: "Warehouse",
    type: "Signal Node",
    status: "warning",
    battery: 88,
    signalStrength: 71,
    lastSeen: "2 min ago"
  },
  {
    id: "device-5",
    name: "Edge Gateway G1",
    roomName: "Server Room",
    type: "Gateway",
    status: "online",
    battery: 100,
    signalStrength: 97,
    lastSeen: "Just now"
  }
];

const baseCameras = (): CameraFeed[] => [
  {
    id: "cam-1",
    name: "Lobby Cam East",
    roomName: "Main Lobby",
    status: "online",
    motion: true,
    previewLabel: "Reception overview"
  },
  {
    id: "cam-2",
    name: "Lab Cam Secure",
    roomName: "R&D Lab",
    status: "online",
    motion: true,
    previewLabel: "Restricted bench aisle"
  },
  {
    id: "cam-3",
    name: "Warehouse Dock",
    roomName: "Warehouse",
    status: "warning",
    motion: true,
    previewLabel: "Dock corridor"
  }
];

const baseUsers = (): UserRecord[] => [
  {
    id: "user-1",
    name: "Ava Martinez",
    role: "Security Admin",
    email: "admin@guardian.local",
    status: "active",
    lastActive: "2 min ago"
  },
  {
    id: "user-2",
    name: "Rohan Singh",
    role: "Facilities Manager",
    email: "rohan@guardian.local",
    status: "active",
    lastActive: "9 min ago"
  },
  {
    id: "user-3",
    name: "Mei Chen",
    role: "Analyst",
    email: "mei@guardian.local",
    status: "invited",
    lastActive: "Invitation pending"
  }
];

const baseSensors = (): SensorRecord[] => [
  {
    id: "sensor-1",
    name: "Lobby Signal Window",
    roomName: "Main Lobby",
    metric: "Signal Strength",
    value: -47,
    unit: "dBm",
    trend: "steady"
  },
  {
    id: "sensor-2",
    name: "Lab Signal Variance",
    roomName: "R&D Lab",
    metric: "Signal Variance",
    value: 18.4,
    unit: "sigma",
    trend: "up"
  },
  {
    id: "sensor-3",
    name: "Warehouse Multipath",
    roomName: "Warehouse",
    metric: "Multipath",
    value: 9.8,
    unit: "index",
    trend: "up"
  },
  {
    id: "sensor-4",
    name: "Server Room SNR",
    roomName: "Server Room",
    metric: "SNR",
    value: 31.6,
    unit: "dB",
    trend: "steady"
  }
];

const baseReports = (): ReportRecord[] => [
  {
    id: "report-1",
    name: "Daily Occupancy Digest",
    type: "Occupancy",
    generatedAt: "07:00",
    owner: "System",
    status: "ready"
  },
  {
    id: "report-2",
    name: "Critical Alert Summary",
    type: "Alerts",
    generatedAt: "06:45",
    owner: "Ava Martinez",
    status: "ready"
  },
  {
    id: "report-3",
    name: "Weekly AI Forecast",
    type: "Predictions",
    generatedAt: "Running",
    owner: "Analytics Bot",
    status: "running"
  }
];

const baseAnalytics = (): AnalyticsPoint[] => [
  { name: "06:00", motion: 18, occupancy: 12, signal: 92, risk: 28 },
  { name: "08:00", motion: 34, occupancy: 38, signal: 90, risk: 35 },
  { name: "10:00", motion: 48, occupancy: 44, signal: 89, risk: 41 },
  { name: "12:00", motion: 55, occupancy: 51, signal: 87, risk: 46 },
  { name: "14:00", motion: 63, occupancy: 58, signal: 84, risk: 53 },
  { name: "16:00", motion: 52, occupancy: 47, signal: 86, risk: 44 },
  { name: "18:00", motion: 71, occupancy: 29, signal: 80, risk: 64 }
];

const baseSystemHealth = (): SystemHealth => ({
  signalEngine: "online",
  api: "online",
  ai: "online",
  devicesOnline: 4,
  networkScore: 92
});

const computeStats = (
  rooms: RoomSnapshot[],
  alerts: AlertItem[],
  devices: DeviceRecord[],
  predictions: PredictionItem[],
  health: SystemHealth
) => ({
  monitoredRooms: rooms.length,
  activeAlerts: alerts.filter((alert) => alert.status !== "resolved").length,
  occupancy: rooms.reduce((sum, room) => sum + room.occupancy, 0),
  deviceHealth: Math.round(
    (devices.filter((device) => device.status === "online").length / devices.length) * 100
  ),
  aiConfidence: Math.round(
    predictions.reduce((sum, prediction) => sum + prediction.probability, 0) /
      predictions.length *
      100
  ),
  networkHealth: health.networkScore
});

export const mockAuthResponse: AuthResponse = {
  token: "demo-token",
  user: {
    id: "user-1",
    name: "Ava Martinez",
    email: "admin@guardian.local",
    role: "Security Admin"
  }
};

export const createMockSnapshot = (): DashboardSnapshot => {
  const rooms = baseRooms();
  const alerts = baseAlerts();
  const predictions = basePredictions();
  const devices = baseDevices();
  const health = baseSystemHealth();

  return {
    generatedAt: new Date().toISOString(),
    stats: computeStats(rooms, alerts, devices, predictions, health),
    rooms,
    motionTimeline: baseMotionTimeline(),
    alerts,
    predictions,
    devices,
    cameras: baseCameras(),
    users: baseUsers(),
    sensors: baseSensors(),
    reports: baseReports(),
    analytics: baseAnalytics(),
    systemHealth: health
  };
};

export const mockDashboardSnapshot = createMockSnapshot();

export const evolveSnapshot = (snapshot: DashboardSnapshot): DashboardSnapshot => {
  const rooms = snapshot.rooms.map((room, index) => {
    const motionShift = Math.round(Math.sin(Date.now() / 60000 + index) * 6);
    const occupancyShift = index % 2 === 0 ? 1 : -1;
    const motionScore = clamp(room.motionScore + motionShift, 8, 96);
    const occupancy = clamp(room.occupancy + occupancyShift, 0, room.capacity);
    const signalStrength = clamp(room.signalStrength + (index % 3 === 0 ? -1 : 1), 65, 98);
    const riskLevel: RoomSnapshot["riskLevel"] =
      motionScore > 72 ? "high" : motionScore > 38 ? "medium" : "low";
    const status: RoomSnapshot["status"] =
      motionScore > 72 ? "alert" : motionScore > 38 ? "monitoring" : "clear";

    return {
      ...room,
      occupancy,
      motionScore,
      signalStrength,
      riskLevel,
      status,
      lastEvent:
        motionScore > 72
          ? "Live anomaly pattern requires review"
          : occupancy > room.capacity * 0.7
            ? "Crowding trend developing"
            : "Normal environmental signature"
    };
  });

  const leadRoom = [...rooms].sort((left, right) => right.motionScore - left.motionScore)[0];
  const newEvent: MotionEvent = {
    id: `motion-${Date.now()}`,
    roomName: leadRoom.name,
    timestamp: timeLabel(),
    confidence: Number((0.72 + leadRoom.motionScore / 400).toFixed(2)),
    intensity: leadRoom.motionScore,
    activity: leadRoom.motionScore > 72 ? "anomalous corridor movement" : "routine circulation",
    source: leadRoom.motionScore > 72 ? "Anomaly detector" : "Fusion classifier"
  };

  const predictions = snapshot.predictions.map((prediction, index) => ({
    ...prediction,
    probability: clamp(prediction.probability + (index === 0 ? 0.01 : -0.01), 0.32, 0.93)
  }));

  const alerts: AlertItem[] =
    leadRoom.motionScore > 74
      ? [
          {
            id: `alert-${Date.now()}`,
            title: "Live motion escalation",
            description: `${leadRoom.name} crossed the configured anomaly threshold.`,
            severity: leadRoom.name === "R&D Lab" ? "critical" : "warning",
            roomName: leadRoom.name,
            status: "open",
            timestamp: timeLabel()
          } satisfies AlertItem,
          ...snapshot.alerts
        ].slice(0, 6)
      : snapshot.alerts;

  const devices: DeviceRecord[] = snapshot.devices.map((device, index) => {
    const battery = clamp(device.battery - (index === 2 ? 1 : 0), 42, 100);
    const signalStrength = clamp(device.signalStrength + (index % 2 === 0 ? 1 : -1), 68, 98);
    const status: DeviceRecord["status"] =
      signalStrength < 75 ? "warning" : device.status === "offline" ? "offline" : "online";

    return {
      ...device,
      battery,
      signalStrength,
      status
    };
  });

  const analytics = [
    ...snapshot.analytics.slice(1),
    {
      name: timeLabel(),
      motion: Math.round(rooms.reduce((sum, room) => sum + room.motionScore, 0) / rooms.length),
      occupancy: rooms.reduce((sum, room) => sum + room.occupancy, 0),
      signal: Math.round(rooms.reduce((sum, room) => sum + room.signalStrength, 0) / rooms.length),
      risk: Math.round(rooms.reduce((sum, room) => sum + room.motionScore, 0) / rooms.length * 0.72)
    }
  ];

  const systemHealth: SystemHealth = {
    signalEngine: "online",
    api: "online",
    ai: leadRoom.motionScore > 88 ? "warning" : "online",
    devicesOnline: devices.filter((device) => device.status === "online").length,
    networkScore: Math.round(analytics[analytics.length - 1].signal)
  };

  return {
    ...snapshot,
    generatedAt: new Date().toISOString(),
    rooms,
    motionTimeline: [newEvent, ...snapshot.motionTimeline].slice(0, 6),
    alerts,
    predictions,
    devices,
    analytics,
    systemHealth,
    stats: computeStats(rooms, alerts, devices, predictions, systemHealth)
  };
};
