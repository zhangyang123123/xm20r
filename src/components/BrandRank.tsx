import ReactECharts from "echarts-for-react";
import type { BrandSales } from "@/data/types";
import { useMemo } from "react";

interface BrandRankProps {
  data: BrandSales[];
}

export function BrandRank({ data }: BrandRankProps) {
  const option = useMemo(() => {
    const sorted = [...data].sort((a, b) => a.sales - b.sales);
    const brands = sorted.map((d) => d.brand);
    const sales = sorted.map((d) => d.sales);
    const maxSales = Math.max(...sales);

    return {
      grid: {
        top: 10,
        bottom: 20,
        left: 70,
        right: 80,
      },
      xAxis: {
        type: "value",
        show: false,
        max: maxSales * 1.15,
      },
      yAxis: {
        type: "category",
        data: brands,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: "#E6F1FF",
          fontSize: 12,
          fontFamily: "Inter, PingFang SC, sans-serif",
          fontWeight: 500,
        },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "rgba(15, 31, 56, 0.95)",
        borderColor: "#1E3A5F",
        borderWidth: 1,
        textStyle: { color: "#E6F1FF", fontSize: 12 },
        formatter: (params: any[]) => {
          const item = params[0];
          const brandData = sorted[item.dataIndex];
          const salesText = (brandData.sales / 10000).toFixed(1);
          return `
            <div style="padding: 4px;">
              <div style="font-weight: 600; margin-bottom: 6px;">${brandData.brand}</div>
              <div>销量：<span style="color: #1E90FF; font-weight: 600;">${salesText} 万辆</span></div>
              <div>份额：<span style="color: #00E5A0;">${brandData.share}%</span></div>
              <div>同比：<span style="color: ${brandData.yoy >= 0 ? "#00E5A0" : "#FF4D6A"};">${brandData.yoy >= 0 ? "+" : ""}${brandData.yoy}%</span></div>
            </div>
          `;
        },
      },
      series: [
        {
          type: "bar",
          data: sales,
          barWidth: 12,
          label: {
            show: true,
            position: "right",
            color: "#E6F1FF",
            fontSize: 11,
            fontWeight: 600,
            fontFamily: "JetBrains Mono, monospace",
            formatter: (params: any) => {
              return (params.value / 10000).toFixed(1) + "万";
            },
          },
          itemStyle: {
            borderRadius: [0, 4, 4, 0],
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: "rgba(30, 144, 255, 0.2)" },
                { offset: 0.5, color: "rgba(30, 144, 255, 0.7)" },
                { offset: 1, color: "#1E90FF" },
              ],
            },
          },
          emphasis: {
            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  { offset: 0, color: "rgba(0, 229, 160, 0.3)" },
                  { offset: 0.5, color: "rgba(0, 229, 160, 0.8)" },
                  { offset: 1, color: "#00E5A0" },
                ],
              },
              shadowColor: "rgba(0, 229, 160, 0.5)",
              shadowBlur: 10,
            },
          },
          animationDelay: (idx: number) => idx * 80,
          animationDuration: 1000,
          animationEasing: "cubicOut",
        },
      ],
    };
  }, [data]);

  return (
    <div className="dashboard-panel h-full flex flex-col">
      <span className="panel-corner panel-corner-tl" />
      <span className="panel-corner panel-corner-tr" />
      <span className="panel-corner panel-corner-bl" />
      <span className="panel-corner panel-corner-br" />

      <div className="panel-title">
        <span className="panel-title-bar" />
        <span className="panel-title-text">品牌销量排行 TOP 10</span>
      </div>

      <div className="flex-1 p-2">
        <ReactECharts
          option={option}
          style={{ height: "100%", width: "100%" }}
          opts={{ renderer: "canvas" }}
          notMerge
        />
      </div>
    </div>
  );
}
