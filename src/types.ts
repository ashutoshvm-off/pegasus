export interface Drone {
  id: string;
  name: string;
  serial: string;
  image: string;
  maxFlightTime: string;
  payload: string;
  customStats: {
    label: string;
    value: string;
  }[];
  actionText: string;
  category: string;
  iconName: 'plane' | 'box' | 'eye-off';
  description: string;
  speed: string;
  range: string;
}

export interface Milestone {
  id: string;
  quarter: string;
  title: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
  colorTheme: 'cyan' | 'purple';
  deliverables: string[];
}

export interface TelemetryLog {
  timestamp: string;
  level: 'info' | 'warn' | 'success';
  message: string;
}
