export type IconKey =
  | "Users"
  | "ShoppingCart"
  | "TrendingUp"
  | "TrendingDown"
  | "DollarSign"
  | "Activity"
  | "Star"
  | "Clock"
  | "BarChart2"
  | "Globe"
  | "Package";

export type ColorKey = "blue" | "green" | "amber" | "violet" | "rose" | "cyan";

export interface StatCardData {
  label: string;
  value: string;
  icon: IconKey;
  color: ColorKey;
  change: string;
  up: boolean;
}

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
