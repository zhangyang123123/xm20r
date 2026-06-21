import { useState, useMemo } from "react";
import ReactECharts from "echarts-for-react";
import type { ProvincePenetration } from "@/data/types";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface RegionCompareProps {
  data: ProvincePenetration[];
}

const compareColors = ["#1E90FF", "#00E5A0", "#8B5CF6", "#FFB800", "#FF4D6A"];

export function RegionCompare({ data }: RegionCompareProps) {
  const [selected, setSelected] = useState<string[]>(["广东", "上海"]);

  const toggleRegion = (province: string) => {
    setSelected((prev) => {
      if (prev.includes(province)) {
        if (prev.length <= 2) return prev;
        return prev.filter((p) => p !== province);
      }
      if (prev.length >= 5) return prev;
      return [...prev, province];
    });
  };

  const compareData = useMemo(() => {
    return selected
      .map((name) => data.find((d) => d.province === name))
      .filter((d): d is ProvincePenetration => d !== undefined);
  }, [selected, data]);

  const barOption = useMemo(() => {
    const regions = compareData.map((d) => d.province);
    const sales = compareData.map((d) => d.sales);
    const penetration = compareData.map((d) => d.penetration);
    const growth = compareData.map((d) => d.yoyGrowth);

    return {
      grid: {
        top: 45,
        bottom: 30,
        left: 55,
        right: 55,
      },
      legend: {
        show: true,
        top: 5,
        right: 5,
        textStyle: { color: "#7B8CA6", fontSize: 10 },
        itemWidth: 12,
        itemHeight: 8,
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(15, 31, 56, 0.95)",
        borderColor: "#1E3A5F",
        borderWidth: 1,
        textStyle: { color: "#E6F1FF", fontSize: 11 },
      },
      xAxis: {
        type: "category",
        data: regions,
        axisLine: { lineStyle: { color: "#1E3A5F" } },
        axisTick: { show: false },
        axisLabel: { color: "#7B8CA6", fontSize: 10 },
      },
      yAxis: [
        {
          type: "value",
          name: "销量(万辆)",
          nameTextStyle: { color: "#7B8CA6", fontSize: 9 },
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { lineStyle: { color: "rgba(30, 58, 95, 0.5)", type: "dashed" } },
          axisLabel: { color: "#7B8CA6", fontSize: 9, formatter: (v: number) => (v / 10000).toFixed(0) },
        },
        {
          type: "value",
          name: "渗透率(%)",
          nameTextStyle: { color: "#7B8CA6", fontSize: 9 },
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { color: "#7B8CA6", fontSize: 9, formatter: "{value}%" },
        },
      ],
      series: [
        {
          name: "销量",
          type: "bar",
          barWidth: 20,
          data: sales.map((v, i) => ({
            value: v,
            itemStyle: {
              color: compareColors[i % compareColors.length],
              borderRadius: [4, 4, 0, 0],
            },
          })),
          label: {
            show: true,
            position: "top",
            color: "#E6F1FF",
            fontSize: 9,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter: (p: any) => (p.value / 10000).toFixed(1) + "万",
          },
        },
        {
          name: "渗透率",
          type: "line",
          yAxisIndex: 1,
          data: penetration,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2, color: "#00E5A0" },
          itemStyle: { color: "#00E5A0", borderColor: "#0B1628", borderWidth: 2 },
          label: {
            show: true,
            position: "top",
            color: "#00E5A0",
            fontSize: 9,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter: (p: any) => p.value.toFixed(1) + "%",
          },
        },
        {
          name: "同比增速",
          type: "line",
          yAxisIndex: 1,
          data: growth,
          symbol: "diamond",
          symbolSize: 8,
          lineStyle: { width: 2, color: "#FFB800", type: "dashed" },
          itemStyle: { color: "#FFB800", borderColor: "#0B1628", borderWidth: 2 },
          label: {
            show: true,
            position: "bottom",
            color: "#FFB800",
            fontSize: 9,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter: (p: any) => "+" + p.value.toFixed(1) + "%",
          },
        },
      ],
    };
  }, [compareData]);

  const topProvinces = useMemo(() => {
    return [...data].sort((a, b) => b.sales - a.sales).slice(0, 15);
  }, [data]);

  return (
    <div className="dashboard-panel h-full flex flex-col">
      <span className="panel-corner panel-corner-tl" />
      <span className="panel-corner panel-corner-tr" />
      <span className="panel-corner panel-corner-bl" />
      <span className="panel-corner panel-corner-br" />

      <div className="panel-title">
        <span className="panel-title-bar" />
        <span className="panel-title-text">区域对比分析</span>
        <span className="ml-auto text-xs text-dashboard-muted">
          最多5个地区
        </span>
      </div>

      <div className="flex-1 flex flex-col p-3 gap-2 overflow-hidden">
        <div className="flex flex-wrap gap-1.5">
          {topProvinces.map((p) => {
            const isActive = selected.includes(p.province);
            return (
              <button
                key={p.province}
                onClick={() => toggleRegion(p.province)}
                className={cn(
                  "px-2 py-0.5 rounded text-xs border transition-all duration-200",
                  isActive
                    ? "bg-dashboard-primary/20 border-dashboard-primary text-dashboard-primary"
                    : "border-dashboard-border text-dashboard-muted hover:border-dashboard-primary/50 hover:text-dashboard-text"
                )}
              >
                {isActive && <X className="w-2.5 h-2.5 inline mr-0.5" />}
                {p.province}
              </button>
            );
          })}
        </div>

        {compareData.length >= 2 ? (
          <div className="flex-1 min-h-0">
            <ReactECharts
              option={barOption}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
              notMerge
            />
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-dashboard-muted text-xs">
            请至少选择2个地区进行对比
          </div>
        )}

        {compareData.length >= 2 && (
          <div className="grid grid-cols-3 gap-2">
            {compareData.slice(0, 3).map((d, i) => (
              <div
                key={d.province}
                className="p-2 rounded border border-dashboard-border/50 bg-dashboard-bg/50"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: compareColors[i % compareColors.length] }}
                  />
                  <span className="text-xs font-medium text-dashboard-text">
                    {d.province}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 text-xs">
                  <div>
                    <div className="text-dashboard-muted">销量</div>
                    <div className="font-mono font-semibold text-dashboard-primary">
                      {(d.sales / 10000).toFixed(1)}万
                    </div>
                  </div>
                  <div>
                    <div className="text-dashboard-muted">渗透率</div>
                    <div className="font-mono font-semibold text-dashboard-success">
                      {d.penetration}%
                    </div>
                  </div>
                  <div>
                    <div className="text-dashboard-muted">增速</div>
                    <div className="font-mono font-semibold text-dashboard-warning">
                      +{d.yoyGrowth}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
