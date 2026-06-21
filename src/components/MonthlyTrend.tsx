import ReactECharts from "echarts-for-react";
import type { MonthlyData } from "@/data/types";
import { useMemo } from "react";

interface MonthlyTrendProps {
  data: MonthlyData[];
}

export function MonthlyTrend({ data }: MonthlyTrendProps) {
  const option = useMemo(() => {
    const months = data.map((d) => d.month.slice(5) + "月");
    const nevSales = data.map((d) => d.nevSales);
    const totalSales = data.map((d) => d.totalSales);
    const penetration = data.map((d) => d.penetration);

    return {
      grid: {
        top: 50,
        bottom: 30,
        left: 60,
        right: 60,
      },
      legend: {
        show: true,
        top: 10,
        right: 10,
        textStyle: {
          color: "#7B8CA6",
          fontSize: 12,
        },
        itemWidth: 16,
        itemHeight: 8,
        itemGap: 20,
        data: [
          { name: "新能源销量", icon: "roundRect" },
          { name: "整体市场", icon: "roundRect" },
          { name: "渗透率", icon: "circle" },
        ],
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(15, 31, 56, 0.95)",
        borderColor: "#1E3A5F",
        borderWidth: 1,
        textStyle: { color: "#E6F1FF", fontSize: 12 },
        axisPointer: {
          type: "cross",
          lineStyle: {
            color: "rgba(30, 144, 255, 0.3)",
            type: "dashed",
          },
        },
        formatter: (params: any[]) => {
          const month = params[0].axisValue;
          let html = `<div style="font-weight: 600; margin-bottom: 8px;">2025年${month}</div>`;
          params.forEach((p: any) => {
            const unit =
              p.seriesName === "渗透率"
                ? "%"
                : "万辆";
            const value =
              p.seriesName === "渗透率"
                ? p.value.toFixed(1)
                : (p.value / 10000).toFixed(1);
            html += `<div style="display: flex; align-items: center; gap: 6px; margin: 4px 0;">
              <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ${p.color};"></span>
              <span>${p.seriesName}：</span>
              <span style="font-weight: 600; color: ${p.color};">${value}${unit}</span>
            </div>`;
          });
          return html;
        },
      },
      xAxis: {
        type: "category",
        data: months,
        axisLine: {
          lineStyle: { color: "#1E3A5F" },
        },
        axisTick: { show: false },
        axisLabel: {
          color: "#7B8CA6",
          fontSize: 11,
        },
      },
      yAxis: [
        {
          type: "value",
          name: "销量(万辆)",
          nameTextStyle: {
            color: "#7B8CA6",
            fontSize: 10,
            padding: [0, 30, 0, 0],
          },
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: {
            lineStyle: {
              color: "rgba(30, 58, 95, 0.5)",
              type: "dashed",
            },
          },
          axisLabel: {
            color: "#7B8CA6",
            fontSize: 10,
            formatter: (val: number) => (val / 10000).toFixed(0),
          },
        },
        {
          type: "value",
          name: "渗透率(%)",
          nameTextStyle: {
            color: "#7B8CA6",
            fontSize: 10,
          },
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: {
            color: "#7B8CA6",
            fontSize: 10,
            formatter: "{value}%",
          },
          min: 0,
          max: 60,
        },
      ],
      series: [
        {
          name: "新能源销量",
          type: "line",
          data: nevSales,
          smooth: true,
          symbol: "circle",
          symbolSize: 6,
          lineStyle: {
            width: 2.5,
            color: "#1E90FF",
            shadowColor: "rgba(30, 144, 255, 0.5)",
            shadowBlur: 8,
          },
          itemStyle: {
            color: "#1E90FF",
            borderColor: "#0B1628",
            borderWidth: 2,
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(30, 144, 255, 0.35)" },
                { offset: 1, color: "rgba(30, 144, 255, 0)" },
              ],
            },
          },
          animationDelay: (idx: number) => idx * 100,
        },
        {
          name: "整体市场",
          type: "line",
          data: totalSales,
          smooth: true,
          symbol: "circle",
          symbolSize: 5,
          lineStyle: {
            width: 2,
            type: "dashed",
            color: "#8B5CF6",
          },
          itemStyle: {
            color: "#8B5CF6",
            borderColor: "#0B1628",
            borderWidth: 2,
          },
          animationDelay: (idx: number) => idx * 100 + 200,
        },
        {
          name: "渗透率",
          type: "line",
          yAxisIndex: 1,
          data: penetration,
          smooth: true,
          symbol: "diamond",
          symbolSize: 8,
          lineStyle: {
            width: 2.5,
            color: "#00E5A0",
            shadowColor: "rgba(0, 229, 160, 0.5)",
            shadowBlur: 8,
          },
          itemStyle: {
            color: "#00E5A0",
            borderColor: "#0B1628",
            borderWidth: 2,
          },
          animationDelay: (idx: number) => idx * 100 + 400,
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
        <span className="panel-title-text">月度销量与渗透率趋势</span>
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
