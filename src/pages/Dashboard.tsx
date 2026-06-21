import { useEffect, useState, useCallback, useRef } from "react";
import { StatCard } from "@/components/StatCard";
import { BrandRank } from "@/components/BrandRank";
import { ChinaMap } from "@/components/ChinaMap";
import { MonthlyTrend } from "@/components/MonthlyTrend";
import { VehicleMix } from "@/components/VehicleMix";
import { ConclusionSummary } from "@/components/ConclusionSummary";
import { RegionCompare } from "@/components/RegionCompare";
import { dashboardApi } from "@/data/api";
import type { DashboardData, TimeDimension } from "@/data/types";
import {
  Car,
  TrendingUp,
  PieChart,
  Target,
  Clock,
  RefreshCw,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";

const dimensionOptions: { value: TimeDimension; label: string }[] = [
  { value: "monthly", label: "月度" },
  { value: "quarterly", label: "季度" },
  { value: "yearly", label: "年度" },
];

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dimension, setDimension] = useState<TimeDimension>("yearly");
  const containerRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(1);

  const fetchData = useCallback(async (dim: TimeDimension) => {
    setLoading(true);
    try {
      const result = await dashboardApi.getAllData(dim);
      setData(result);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(dimension);
  }, [dimension, fetchData]);

  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current) return;
      const baseWidth = 1920;
      const baseHeight = 1080;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const scaleX = viewportWidth / baseWidth;
      const scaleY = viewportHeight / baseHeight;
      const scale = Math.min(scaleX, scaleY);
      scaleRef.current = scale;
      containerRef.current.style.transform = `scale(${scale})`;
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDimensionChange = (dim: TimeDimension) => {
    if (dim !== dimension) {
      setDimension(dim);
    }
  };

  if (loading || !data) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-dashboard-bg">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-dashboard-primary border-t-transparent rounded-full animate-spin" />
          <div className="mt-4 text-dashboard-muted text-sm">数据加载中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-dashboard-bg overflow-hidden">
      <div
        ref={containerRef}
        className="relative origin-center flex-shrink-0"
        style={{
          width: 1920,
          height: 1080,
          transformOrigin: "center center",
        }}
      >
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
        <div className="scan-line pointer-events-none" />

        <div className="relative w-full h-full flex flex-col p-6 gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-dashboard-primary to-dashboard-accent flex items-center justify-center shadow-glow">
                <Car className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-dashboard-text tracking-wider glow-text-primary">
                  新能源汽车行业数据大屏
                </h1>
                <p className="text-xs text-dashboard-muted mt-0.5">
                  New Energy Vehicle Industry Dashboard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 p-0.5 rounded-md border border-dashboard-border bg-dashboard-panel/50">
                <Calendar className="w-3.5 h-3.5 text-dashboard-muted ml-2" />
                {dimensionOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleDimensionChange(opt.value)}
                    className={cn(
                      "px-3 py-1 rounded text-xs font-medium transition-all duration-200",
                      dimension === opt.value
                        ? "bg-dashboard-primary text-white shadow-glow"
                        : "text-dashboard-muted hover:text-dashboard-text"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-dashboard-muted text-sm">
                <Clock className="w-4 h-4" />
                <span className="font-mono">{data.coreStats.updateTime}</span>
              </div>
              <button
                onClick={() => fetchData(dimension)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-dashboard-border text-dashboard-muted text-sm hover:bg-dashboard-panel hover:text-dashboard-text transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                刷新
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <StatCard
              title="新能源销量"
              value={data.coreStats.totalSales / 10000}
              unit=""
              decimals={1}
              suffix="万辆"
              yoy={data.coreStats.yoyGrowth}
              icon={Car}
              color="primary"
              delay={100}
            />
            <StatCard
              title="同比增速"
              value={data.coreStats.yoyGrowth}
              decimals={1}
              suffix="%"
              icon={TrendingUp}
              color="success"
              delay={200}
            />
            <StatCard
              title="市场渗透率"
              value={data.coreStats.penetrationRate}
              decimals={1}
              suffix="%"
              yoy={3.8}
              icon={Target}
              color="accent"
              delay={300}
            />
            <StatCard
              title="整体汽车市场"
              value={data.coreStats.totalMarket / 10000}
              decimals={1}
              suffix="万辆"
              yoy={5.2}
              icon={PieChart}
              color="warning"
              delay={400}
            />
          </div>

          <div className="flex-1 grid grid-cols-12 gap-3 min-h-0">
            <div className="col-span-2 min-h-0">
              <ConclusionSummary conclusions={data.conclusions} />
            </div>
            <div className="col-span-2 min-h-0">
              <BrandRank data={data.brandRank} />
            </div>
            <div className="col-span-5 min-h-0">
              <ChinaMap data={data.provinceData} />
            </div>
            <div className="col-span-3 min-h-0 flex flex-col gap-3">
              <div className="flex-1 min-h-0">
                <MonthlyTrend data={data.monthlyTrend} />
              </div>
              <div className="flex-1 min-h-0">
                <RegionCompare data={data.provinceData} />
              </div>
            </div>
          </div>

          <div className="h-[210px] min-h-0">
            <VehicleMix data={data.vehicleMix} />
          </div>
        </div>
      </div>
    </div>
  );
}
