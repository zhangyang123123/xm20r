## 1. 架构设计

```mermaid
flowchart TD
    A["浏览器"] --> B["React 18 + TypeScript"]
    B --> C["Tailwind CSS 样式层"]
    B --> D["ECharts 5 图表引擎"]
    D --> D1["中国地图 GeoJSON"]
    B --> E["Zustand 状态管理"]
    B --> F["Mock 数据层"]
    F --> F1["类型定义 (types)"]
    F --> F2["模拟数据 (mock)"]
    F --> F3["API 接口层 (预留)"]
```

## 2. 技术描述
- **前端框架**：React 18 + TypeScript + Vite
- **样式方案**：Tailwind CSS 3 + 自定义 CSS 变量
- **图表库**：Apache ECharts 5（含中国地图扩展）
- **状态管理**：Zustand（轻量状态管理）
- **数据层**：本地 Mock 数据 + 类型安全的 API 抽象层（预留接口对接能力）
- **图标**：lucide-react

## 3. 目录结构
```
src/
├── components/          # 组件目录
│   ├── StatCard.tsx     # 核心指标卡
│   ├── BrandRank.tsx    # 品牌销量排行
│   ├── ChinaMap.tsx     # 全国渗透率地图
│   ├── MonthlyTrend.tsx # 月度销量趋势
│   └── VehicleMix.tsx   # 车型结构分布
├── data/                # 数据层
│   ├── types.ts         # TypeScript 类型定义
│   ├── mock.ts          # Mock 数据生成
│   └── api.ts           # API 接口层（预留）
├── hooks/               # 自定义 Hooks
│   └── useCountUp.ts    # 数字滚动动画 Hook
├── pages/               # 页面
│   └── Dashboard.tsx    # 大屏主页面
├── App.tsx              # 应用入口
├── main.tsx             # React 挂载
└── index.css            # 全局样式与 Tailwind
```

## 4. 数据类型定义
```typescript
// 核心指标
interface CoreStats {
  totalSales: number;           // 总销量（辆）
  yoyGrowth: number;            // 同比增速（%）
  penetrationRate: number;      // 市场渗透率（%）
  totalMarket: number;          // 整体汽车市场销量
}

// 品牌销量
interface BrandSales {
  brand: string;                // 品牌名称
  sales: number;                // 销量
  share: number;                // 市场份额
  yoy: number;                  // 同比
}

// 省份渗透率
interface ProvincePenetration {
  province: string;             // 省份名称
  code: string;                 // 省份编码
  penetration: number;          // 渗透率
  sales: number;                // 销量
}

// 月度趋势
interface MonthlyData {
  month: string;                // 月份 YYYY-MM
  nevSales: number;             // 新能源销量
  totalSales: number;           // 整体销量
  penetration: number;          // 渗透率
}

// 车型结构
interface VehicleCategory {
  category: string;             // 车型分类
  value: number;                // 销量/占比
}

interface PowertrainMix {
  type: string;                 // 动力类型 BEV/PHEV/EREV
  value: number;
}
```

## 5. API 接口层（预留对接）
```typescript
// src/data/api.ts
export const dashboardApi = {
  getCoreStats: (): Promise<CoreStats> => ...,
  getBrandRank: (): Promise<BrandSales[]> => ...,
  getProvinceData: (): Promise<ProvincePenetration[]> => ...,
  getMonthlyTrend: (): Promise<MonthlyData[]> => ...,
  getVehicleMix: (): Promise<{
    byBody: VehicleCategory[];
    byPowertrain: PowertrainMix[];
  }> => ...,
};
```
当前所有方法均返回 Mock 数据，后续接真实接口时只需修改此处实现，组件层无需改动。

## 6. 大屏自适应方案
- 使用 CSS `aspect-ratio: 16/9` 固定容器比例
- 利用 CSS `transform: scale()` 按视口等比缩放
- 内部采用 `vw/vh` + `rem` 混合单位确保等比
- 设置 `min-width` 和 `max-width` 限制边界
