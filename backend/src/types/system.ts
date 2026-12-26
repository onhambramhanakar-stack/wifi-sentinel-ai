export type Severity = "critical" | "warning" | "info";
export type StatusLevel = "online" | "warning" | "offline";
export type RoomStatus = "clear" | "monitoring" | "alert";
export type RiskLevel = "low" | "medium" | "high";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AccountRecord extends AuthUser {
  passwordHash: string;
  status: "active" | "invited" | "suspended";
  lastActive: string;
}

export interface DashboardStats {
  monitoredRooms: number;
  activeAlerts: number;
  occupancy: number;
  deviceHealth: number;
  aiConfidence: number;
  networkHealth: number;
}

export interface RoomSnapshot {
  id: string;
  name: string;
  floor: string;
  capacity: number;
  occupancy: number;
  motionScore: number;
  signalStrength: number;
  riskLevel: RiskLevel;
  status: RoomStatus;
  lastEvent: string;
}

export interface MotionEvent {
  id: string;
  roomName: string;
  timestamp: string;
  confidence: number;
  intensity: number;
  activity: string;
  source: string;
}

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  roomName: string;
  status: "open" | "investigating" | "resolved";
  timestamp: string;
}

export interface PredictionItem {
  id: string;
  roomName: string;
  title: string;
  horizon: string;
  probability: number;
  recommendedAction: string;
}

export interface DeviceRecord {
  id: string;
  name: string;
  roomName: string;
  type: string;
  status: StatusLevel;
  battery: number;
  signalStrength: number;
  lastSeen: string;
}

export interface CameraFeed {
  id: string;
  name: string;
  roomName: string;
  status: StatusLevel;
  motion: boolean;
  previewLabel: string;
}

export interface UserRecord {
  id: string;
  name: string;
  role: string;
  email: string;
  status: "active" | "invited" | "suspended";
  lastActive: string;
}

export interface SensorRecord {
  id: string;
  name: string;
  roomName: string;
  metric: string;
  value: number;
  unit: string;
  trend: "up" | "down" | "steady";
}

export interface ReportRecord {
  id: string;
  name: string;
  type: string;
  generatedAt: string;
  owner: string;
  status: "ready" | "running" | "failed";
}

export interface AnalyticsPoint {
  name: string;
  motion: number;
  occupancy: number;
  signal: number;
  risk: number;
}

export interface SystemHealth {
  signalEngine: StatusLevel;
  api: StatusLevel;
  ai: StatusLevel;
  devicesOnline: number;
  networkScore: number;
}

export interface DashboardSnapshot {
  generatedAt: string;
  stats: DashboardStats;
  rooms: RoomSnapshot[];
  motionTimeline: MotionEvent[];
  alerts: AlertItem[];
  predictions: PredictionItem[];
  devices: DeviceRecord[];
  cameras: CameraFeed[];
  users: UserRecord[];
  sensors: SensorRecord[];
  reports: ReportRecord[];
  analytics: AnalyticsPoint[];
  systemHealth: SystemHealth;
}

export interface JwtPayloadShape {
  sub: string;
  email: string;
  role: string;
}

export interface ServerState {
  accounts: AccountRecord[];
  rooms: RoomSnapshot[];
  motionTimeline: MotionEvent[];
  alerts: AlertItem[];
  predictions: PredictionItem[];
  devices: DeviceRecord[];
  cameras: CameraFeed[];
  sensors: SensorRecord[];
  reports: ReportRecord[];
  analytics: AnalyticsPoint[];
  systemHealth: SystemHealth;
}
