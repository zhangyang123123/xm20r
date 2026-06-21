import {
  getMockCoreStats,
  getMockBrandRank,
  getMockProvinceData,
  getMockMonthlyTrend,
  getMockVehicleMix,
  generateConclusions,
} from "./mock";
import type {
  CoreStats,
  BrandSales,
  ProvincePenetration,
  MonthlyData,
  VehicleMix,
  DashboardData,
  TimeDimension,
} from "./types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const dashboardApi = {
  async getCoreStats(dimension: TimeDimension): Promise<CoreStats> {
    await delay(200);
    return getMockCoreStats(dimension);
  },

  async getBrandRank(dimension: TimeDimension): Promise<BrandSales[]> {
    await delay(300);
    return getMockBrandRank(dimension);
  },

  async getProvinceData(dimension: TimeDimension): Promise<ProvincePenetration[]> {
    await delay(400);
    return getMockProvinceData(dimension);
  },

  async getMonthlyTrend(dimension: TimeDimension): Promise<MonthlyData[]> {
    await delay(300);
    return getMockMonthlyTrend(dimension);
  },

  async getVehicleMix(dimension: TimeDimension): Promise<VehicleMix> {
    await delay(350);
    return getMockVehicleMix(dimension);
  },

  async getAllData(dimension: TimeDimension): Promise<DashboardData> {
    const [coreStats, brandRank, provinceData, monthlyTrend, vehicleMix] =
      await Promise.all([
        this.getCoreStats(dimension),
        this.getBrandRank(dimension),
        this.getProvinceData(dimension),
        this.getMonthlyTrend(dimension),
        this.getVehicleMix(dimension),
      ]);
    const conclusions = generateConclusions(coreStats, brandRank, provinceData, vehicleMix, dimension);
    return { coreStats, brandRank, provinceData, monthlyTrend, vehicleMix, conclusions };
  },
};
