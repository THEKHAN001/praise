export type IconKey =
  | "Users"
  | "Users2"
  | "UserCheck"
  | "ShoppingCart"
  | "TrendingUp"
  | "TrendingDown"
  | "DollarSign"
  | "Activity"
  | "Sparkles"
  | "CalendarDays"
  | "Send"
  | "Eye"
  | "Star"
  | "Clock"
  | "BarChart2"
  | "Globe"
  | "Package"
  | "HandHeart"
  | "Handshake"
  | "Banknote";

export type ColorKey =
  | "blue"
  | "green"
  | "amber"
  | "violet"
  | "rose"
  | "cyan"
  | "purple";

export interface StatCardData {
  label: string;
  value: string;
  icon: IconKey;
  color: ColorKey;
  change: string;
  up: boolean;
}

export type StatCardMetricData = Omit<StatCardData, "label" | "icon" | "color">;

export interface AttendanceRecord {
  id: string;
  date: string;
  menCount: number;
  womenCount: number;
  totalAttendance: number;
  notes?: string;
}

export interface AttendanceChartData {
  date: string;
  men: number;
  women: number;
  total: number;
}
