export type TimeDimension = "monthly" | "quarterly" | "yearly";

export interface CoreStats {
  totalSales: number;
  yoyGrowth: number;
  penetrationRate: number;
  totalMarket: number;
  updateTime: string;
}

export interface BrandSales {
  brand: string;
  sales: number;
  share: number;
  yoy: number;
}

export interface ProvincePenetration {
  province: string;
  code: string;
  penetration: number;
  sales: number;
  yoyGrowth: number;
}

export interface MonthlyData {
  month: string;
  nevSales: number;
  totalSales: number;
  penetration: number;
}

export interface VehicleCategory {
  category: string;
  value: number;
}

export interface PowertrainMix {
  type: string;
  value: number;
}

export interface VehicleMix {
  byBody: VehicleCategory[];
  byPowertrain: PowertrainMix[];
}

export interface ConclusionItem {
  icon: string;
  text: string;
  trend?: "up" | "down" | "stable";
  highlight?: string;
}

export interface RegionCompareItem {
  province: string;
  sales: number;
  penetration: number;
  yoyGrowth: number;
  totalMarket: number;
}

export interface DashboardData {
  coreStats: CoreStats;
  brandRank: BrandSales[];
  provinceData: ProvincePenetration[];
  monthlyTrend: MonthlyData[];
  vehicleMix: VehicleMix;
  conclusions: ConclusionItem[];
}
