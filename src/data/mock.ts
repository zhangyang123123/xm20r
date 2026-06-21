import type {
  CoreStats,
  BrandSales,
  ProvincePenetration,
  MonthlyData,
  VehicleMix,
  ConclusionItem,
  TimeDimension,
} from "./types";

const monthlyCoreStats: CoreStats = {
  totalSales: 1258600,
  yoyGrowth: 35.8,
  penetrationRate: 44.6,
  totalMarket: 2825000,
  updateTime: "2025-06-21 10:30:00",
};

const quarterlyCoreStats: CoreStats = {
  totalSales: 3515900,
  yoyGrowth: 38.2,
  penetrationRate: 43.6,
  totalMarket: 8060000,
  updateTime: "2025-06-21 10:30:00",
};

const yearlyCoreStats: CoreStats = {
  totalSales: 11865420,
  yoyGrowth: 35.8,
  penetrationRate: 42.6,
  totalMarket: 27853200,
  updateTime: "2025-06-21 10:30:00",
};

export function getMockCoreStats(dimension: TimeDimension): CoreStats {
  if (dimension === "quarterly") return { ...quarterlyCoreStats };
  if (dimension === "yearly") return { ...yearlyCoreStats };
  return { ...monthlyCoreStats };
}

const monthlyBrandRank: BrandSales[] = [
  { brand: "比亚迪", sales: 325680, share: 25.9, yoy: 42.3 },
  { brand: "特斯拉", sales: 118560, share: 9.4, yoy: 18.5 },
  { brand: "吉利汽车", sales: 78620, share: 6.3, yoy: 55.2 },
  { brand: "长安汽车", sales: 69840, share: 5.6, yoy: 38.7 },
  { brand: "上汽通用五菱", sales: 56890, share: 4.5, yoy: 12.3 },
  { brand: "理想汽车", sales: 52360, share: 4.2, yoy: 68.5 },
  { brand: "奇瑞汽车", sales: 49870, share: 4.0, yoy: 45.8 },
  { brand: "长城汽车", sales: 45630, share: 3.6, yoy: 32.1 },
  { brand: "小鹏汽车", sales: 38920, share: 3.1, yoy: 78.6 },
  { brand: "蔚来汽车", sales: 32580, share: 2.6, yoy: 29.4 },
];

const quarterlyBrandRank: BrandSales[] = [
  { brand: "比亚迪", sales: 968500, share: 27.5, yoy: 44.1 },
  { brand: "特斯拉", sales: 342600, share: 9.7, yoy: 22.3 },
  { brand: "吉利汽车", sales: 228400, share: 6.5, yoy: 58.6 },
  { brand: "长安汽车", sales: 198600, share: 5.7, yoy: 41.2 },
  { brand: "理想汽车", sales: 156800, share: 4.5, yoy: 72.4 },
  { brand: "上汽通用五菱", sales: 148200, share: 4.2, yoy: 15.6 },
  { brand: "奇瑞汽车", sales: 142500, share: 4.1, yoy: 48.9 },
  { brand: "长城汽车", sales: 128600, share: 3.7, yoy: 35.4 },
  { brand: "小鹏汽车", sales: 112400, share: 3.2, yoy: 82.1 },
  { brand: "蔚来汽车", sales: 95200, share: 2.7, yoy: 31.8 },
];

const yearlyBrandRank: BrandSales[] = [
  { brand: "比亚迪", sales: 3256800, share: 27.4, yoy: 42.3 },
  { brand: "特斯拉", sales: 1185600, share: 10.0, yoy: 18.5 },
  { brand: "吉利汽车", sales: 786200, share: 6.6, yoy: 55.2 },
  { brand: "长安汽车", sales: 698400, share: 5.9, yoy: 38.7 },
  { brand: "上汽通用五菱", sales: 568900, share: 4.8, yoy: 12.3 },
  { brand: "理想汽车", sales: 523600, share: 4.4, yoy: 68.5 },
  { brand: "奇瑞汽车", sales: 498700, share: 4.2, yoy: 45.8 },
  { brand: "长城汽车", sales: 456300, share: 3.8, yoy: 32.1 },
  { brand: "小鹏汽车", sales: 389200, share: 3.3, yoy: 78.6 },
  { brand: "蔚来汽车", sales: 325800, share: 2.7, yoy: 29.4 },
];

export function getMockBrandRank(dimension: TimeDimension): BrandSales[] {
  if (dimension === "quarterly") return quarterlyBrandRank.map((i) => ({ ...i }));
  if (dimension === "yearly") return yearlyBrandRank.map((i) => ({ ...i }));
  return monthlyBrandRank.map((i) => ({ ...i }));
}

const baseProvinceData: Omit<ProvincePenetration, "yoyGrowth">[] = [
  { province: "北京", code: "110000", penetration: 58.2, sales: 685400 },
  { province: "上海", code: "310000", penetration: 56.8, sales: 725600 },
  { province: "广东", code: "440000", penetration: 48.5, sales: 1586200 },
  { province: "浙江", code: "330000", penetration: 52.3, sales: 896400 },
  { province: "江苏", code: "320000", penetration: 47.8, sales: 985700 },
  { province: "山东", code: "370000", penetration: 38.6, sales: 725800 },
  { province: "四川", code: "510000", penetration: 36.2, sales: 568400 },
  { province: "河南", code: "410000", penetration: 32.8, sales: 512300 },
  { province: "湖北", code: "420000", penetration: 39.4, sales: 486200 },
  { province: "福建", code: "350000", penetration: 44.2, sales: 425800 },
  { province: "河北", code: "130000", penetration: 30.5, sales: 398700 },
  { province: "湖南", code: "430000", penetration: 35.6, sales: 385400 },
  { province: "安徽", code: "340000", penetration: 37.2, sales: 356800 },
  { province: "辽宁", code: "210000", penetration: 28.4, sales: 289500 },
  { province: "陕西", code: "610000", penetration: 34.8, sales: 278600 },
  { province: "江西", code: "360000", penetration: 33.5, sales: 256400 },
  { province: "重庆", code: "500000", penetration: 41.2, sales: 312500 },
  { province: "天津", code: "120000", penetration: 45.6, sales: 245800 },
  { province: "云南", code: "530000", penetration: 28.9, sales: 215700 },
  { province: "广西", code: "450000", penetration: 26.8, sales: 198600 },
  { province: "山西", code: "140000", penetration: 25.6, sales: 185400 },
  { province: "贵州", code: "520000", penetration: 27.4, sales: 168900 },
  { province: "黑龙江", code: "230000", penetration: 22.3, sales: 156800 },
  { province: "吉林", code: "220000", penetration: 23.8, sales: 142500 },
  { province: "新疆", code: "650000", penetration: 18.5, sales: 98600 },
  { province: "甘肃", code: "620000", penetration: 21.2, sales: 85700 },
  { province: "内蒙古", code: "150000", penetration: 20.6, sales: 92400 },
  { province: "海南", code: "460000", penetration: 52.8, sales: 125600 },
  { province: "宁夏", code: "640000", penetration: 24.5, sales: 45800 },
  { province: "青海", code: "630000", penetration: 22.8, sales: 32500 },
  { province: "西藏", code: "540000", penetration: 15.6, sales: 12800 },
];

const yoyGrowthMap: Record<string, number> = {
  "北京": 28.5, "上海": 25.3, "广东": 38.6, "浙江": 35.2, "江苏": 33.8,
  "山东": 42.1, "四川": 45.6, "河南": 38.9, "湖北": 36.4, "福建": 32.7,
  "河北": 44.3, "湖南": 39.8, "安徽": 48.2, "辽宁": 22.6, "陕西": 41.5,
  "江西": 36.8, "重庆": 34.2, "天津": 26.8, "云南": 31.5, "广西": 28.9,
  "山西": 35.6, "贵州": 33.2, "黑龙江": 18.4, "吉林": 21.3, "新疆": 15.8,
  "甘肃": 19.6, "内蒙古": 22.4, "海南": 52.3, "宁夏": 24.7, "青海": 20.1,
  "西藏": 12.5,
};

const dimensionSalesFactor: Record<TimeDimension, number> = {
  monthly: 0.106,
  quarterly: 0.296,
  yearly: 1,
};

export function getMockProvinceData(dimension: TimeDimension): ProvincePenetration[] {
  const factor = dimensionSalesFactor[dimension];
  return baseProvinceData.map((p) => ({
    ...p,
    sales: Math.round(p.sales * factor),
    yoyGrowth: yoyGrowthMap[p.province] ?? 30,
  }));
}

const quarterlyTrend: MonthlyData[] = [
  { month: "2024-Q3", nevSales: 2535700, totalSales: 6469000, penetration: 39.2 },
  { month: "2024-Q4", nevSales: 3293700, totalSales: 7780000, penetration: 42.3 },
  { month: "2025-Q1", nevSales: 2607600, totalSales: 6439000, penetration: 40.5 },
  { month: "2025-Q2", nevSales: 3515900, totalSales: 8055000, penetration: 43.7 },
];

const yearlyTrend: MonthlyData[] = [
  { month: "2021", nevSales: 3521000, totalSales: 26275000, penetration: 13.4 },
  { month: "2022", nevSales: 6887000, totalSales: 26864000, penetration: 25.6 },
  { month: "2023", nevSales: 9495000, totalSales: 30094000, penetration: 31.6 },
  { month: "2024", nevSales: 11865420, totalSales: 27853200, penetration: 42.6 },
];

const monthlyTrend: MonthlyData[] = [
  { month: "2024-07", nevSales: 786500, totalSales: 2058000, penetration: 38.2 },
  { month: "2024-08", nevSales: 823400, totalSales: 2125000, penetration: 38.7 },
  { month: "2024-09", nevSales: 925800, totalSales: 2286000, penetration: 40.5 },
  { month: "2024-10", nevSales: 968400, totalSales: 2356000, penetration: 41.1 },
  { month: "2024-11", nevSales: 1056800, totalSales: 2528000, penetration: 41.8 },
  { month: "2024-12", nevSales: 1268500, totalSales: 2896000, penetration: 43.8 },
  { month: "2025-01", nevSales: 856200, totalSales: 2125000, penetration: 40.3 },
  { month: "2025-02", nevSales: 725800, totalSales: 1856000, penetration: 39.1 },
  { month: "2025-03", nevSales: 1025600, totalSales: 2458000, penetration: 41.7 },
  { month: "2025-04", nevSales: 1086400, totalSales: 2542000, penetration: 42.7 },
  { month: "2025-05", nevSales: 1168900, totalSales: 2685000, penetration: 43.5 },
  { month: "2025-06", nevSales: 1258600, totalSales: 2825000, penetration: 44.6 },
];

export function getMockMonthlyTrend(dimension: TimeDimension): MonthlyData[] {
  if (dimension === "quarterly") return quarterlyTrend.map((i) => ({ ...i }));
  if (dimension === "yearly") return yearlyTrend.map((i) => ({ ...i }));
  return monthlyTrend.map((i) => ({ ...i }));
}

const monthlyVehicleMix: VehicleMix = {
  byBody: [
    { category: "轿车", value: 485620 },
    { category: "SUV", value: 542860 },
    { category: "MPV", value: 68520 },
    { category: "皮卡", value: 28640 },
    { category: "其他", value: 32960 },
  ],
  byPowertrain: [
    { type: "纯电 BEV", value: 748520 },
    { type: "插混 PHEV", value: 325860 },
    { type: "增程 EREV", value: 85620 },
    { type: "氢燃料 FCV", value: 26540 },
  ],
};

const quarterlyVehicleMix: VehicleMix = {
  byBody: [
    { category: "轿车", value: 1382600 },
    { category: "SUV", value: 1528600 },
    { category: "MPV", value: 195200 },
    { category: "皮卡", value: 78600 },
    { category: "其他", value: 330900 },
  ],
  byPowertrain: [
    { type: "纯电 BEV", value: 2085200 },
    { type: "插混 PHEV", value: 925800 },
    { type: "增程 EREV", value: 242600 },
    { type: "氢燃料 FCV", value: 62400 },
  ],
};

const yearlyVehicleMix: VehicleMix = {
  byBody: [
    { category: "轿车", value: 4856200 },
    { category: "SUV", value: 5428600 },
    { category: "MPV", value: 685200 },
    { category: "皮卡", value: 286400 },
    { category: "其他", value: 609020 },
  ],
  byPowertrain: [
    { type: "纯电 BEV", value: 7485200 },
    { type: "插混 PHEV", value: 3258600 },
    { type: "增程 EREV", value: 856200 },
    { type: "氢燃料 FCV", value: 265420 },
  ],
};

export function getMockVehicleMix(dimension: TimeDimension): VehicleMix {
  if (dimension === "quarterly") return { byBody: quarterlyVehicleMix.byBody.map((i) => ({ ...i })), byPowertrain: quarterlyVehicleMix.byPowertrain.map((i) => ({ ...i })) };
  if (dimension === "yearly") return { byBody: yearlyVehicleMix.byBody.map((i) => ({ ...i })), byPowertrain: yearlyVehicleMix.byPowertrain.map((i) => ({ ...i })) };
  return { byBody: monthlyVehicleMix.byBody.map((i) => ({ ...i })), byPowertrain: monthlyVehicleMix.byPowertrain.map((i) => ({ ...i })) };
}

export function generateConclusions(
  coreStats: CoreStats,
  brandRank: BrandSales[],
  provinceData: ProvincePenetration[],
  vehicleMix: VehicleMix,
  dimension: TimeDimension
): ConclusionItem[] {
  const dimLabel = dimension === "monthly" ? "本月" : dimension === "quarterly" ? "本季度" : "本年度";
  const conclusions: ConclusionItem[] = [];

  conclusions.push({
    icon: "trending-up",
    text: `${dimLabel}新能源渗透率达 ${coreStats.penetrationRate.toFixed(1)}%，同比提升 ${coreStats.yoyGrowth.toFixed(1)} 个百分点，渗透率持续攀升`,
    trend: coreStats.yoyGrowth > 0 ? "up" : "down",
    highlight: `${coreStats.penetrationRate.toFixed(1)}%`,
  });

  const topBrand = brandRank[0];
  conclusions.push({
    icon: "crown",
    text: `${topBrand.brand}以 ${(topBrand.sales / 10000).toFixed(1)} 万辆领跑，市占率 ${topBrand.share.toFixed(1)}%，同比增长 ${topBrand.yoy >= 0 ? "+" : ""}${topBrand.yoy}%`,
    trend: topBrand.yoy >= 0 ? "up" : "down",
    highlight: `${topBrand.brand}`,
  });

  const fastestBrand = [...brandRank].sort((a, b) => b.yoy - a.yoy)[0];
  conclusions.push({
    icon: "zap",
    text: `${fastestBrand.brand}增速最快，同比 +${fastestBrand.yoy}%，份额达 ${fastestBrand.share.toFixed(1)}%`,
    trend: "up",
    highlight: `+${fastestBrand.yoy}%`,
  });

  const topProvince = [...provinceData].sort((a, b) => b.penetration - a.penetration)[0];
  conclusions.push({
    icon: "map-pin",
    text: `${topProvince.province}渗透率最高达 ${topProvince.penetration}%，销量 ${(topProvince.sales / 10000).toFixed(1)} 万辆`,
    trend: "up",
    highlight: `${topProvince.province}`,
  });

  const totalBody = vehicleMix.byBody.reduce((s, d) => s + d.value, 0);
  const suvShare = ((vehicleMix.byBody.find((d) => d.category === "SUV")?.value ?? 0) / totalBody * 100).toFixed(1);
  conclusions.push({
    icon: "car",
    text: `SUV占比 ${suvShare}% 为最大细分市场，纯电BEV仍为主流动力类型`,
    trend: "stable",
    highlight: `${suvShare}%`,
  });

  return conclusions.slice(0, 5);
}

export const mockCoreStats = yearlyCoreStats;
export const mockBrandRank = yearlyBrandRank;
export const mockProvinceData = baseProvinceData.map((p) => ({
  ...p,
  yoyGrowth: yoyGrowthMap[p.province] ?? 30,
}));
export const mockMonthlyTrend = monthlyTrend;
export const mockVehicleMix = yearlyVehicleMix;
