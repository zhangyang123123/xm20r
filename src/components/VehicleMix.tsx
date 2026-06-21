import ReactECharts from "echarts-for-react";
import type { VehicleMix as VehicleMixData } from "@/data/types";
import { useMemo } from "react";

interface VehicleMixProps {
  data: VehicleMixData;
}

export function VehicleMix({ data }: VehicleMixProps) {
  const option = useMemo(() => {
    const totalBody = data.byBody.reduce((sum, d) => sum + d.value, 0);
    const totalPower = data.byPowertrain.reduce((sum, d) => sum + d.value, 0);

    const bodyColors = ["#1E90FF", "#00E5A0", "#8B5CF6", "#FFB800", "#FF4D6A"];
    const powerColors = ["#1E90FF", "#00E5A0", "#FFB800", "#8B5CF6"];

    return {
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(15, 31, 56, 0.95)",
        borderColor: "#1E3A5F",
        borderWidth: 1,
        textStyle: { color: "#E6F1FF", fontSize: 12 },
        formatter: (params: any) => {
          const total = params.seriesName === "车型结构" ? totalBody : totalPower;
          const pct = ((params.value / total) * 100).toFixed(1);
          const wan = (params.value / 10000).toFixed(1);
          return `
            <div style="padding: 4px;">
              <div style="font-weight: 600; margin-bottom: 6px;">${params.name}</div>
              <div>销量：<span style="color: ${params.color}; font-weight: 600;">${wan} 万辆</span></div>
              <div>占比：<span style="font-weight: 600;">${pct}%</span></div>
            </div>
          `;
        },
      },
      legend: [
        {
          orient: "vertical",
          left: 10,
          top: 20,
          textStyle: {
            color: "#7B8CA6",
            fontSize: 11,
          },
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 10,
          formatter: (name: string) => {
            const item = data.byBody.find((d) => d.category === name);
            if (!item) return name;
            const pct = ((item.value / totalBody) * 100).toFixed(1);
            return `${name}  ${pct}%`;
          },
          data: data.byBody.map((d, i) => ({
            name: d.category,
            itemStyle: { color: bodyColors[i % bodyColors.length] },
          })),
        },
        {
          orient: "vertical",
          right: 10,
          top: 20,
          textStyle: {
            color: "#7B8CA6",
            fontSize: 11,
          },
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 10,
          formatter: (name: string) => {
            const item = data.byPowertrain.find((d) => d.type === name);
            if (!item) return name;
            const pct = ((item.value / totalPower) * 100).toFixed(1);
            return `${name}  ${pct}%`;
          },
          data: data.byPowertrain.map((d, i) => ({
            name: d.type,
            itemStyle: { color: powerColors[i % powerColors.length] },
          })),
        },
      ],
      title: [
        {
          text: "车型结构",
          left: "22%",
          top: "center",
          textAlign: "center",
          textStyle: {
            color: "#7B8CA6",
            fontSize: 12,
            fontWeight: "normal",
          },
          subtext: (totalBody / 10000).toFixed(0) + "万辆",
          subtextStyle: {
            color: "#E6F1FF",
            fontSize: 16,
            fontWeight: 600,
            fontFamily: "JetBrains Mono, monospace",
          },
        },
        {
          text: "动力类型",
          right: "22%",
          top: "center",
          textAlign: "center",
          textStyle: {
            color: "#7B8CA6",
            fontSize: 12,
            fontWeight: "normal",
          },
          subtext: (totalPower / 10000).toFixed(0) + "万辆",
          subtextStyle: {
            color: "#E6F1FF",
            fontSize: 16,
            fontWeight: 600,
            fontFamily: "JetBrains Mono, monospace",
          },
        },
      ],
      series: [
        {
          name: "车型结构",
          type: "pie",
          center: ["25%", "55%"],
          radius: ["40%", "62%"],
          avoidLabelOverlap: true,
          itemStyle: {
            borderRadius: 4,
            borderColor: "#0F1F38",
            borderWidth: 2,
          },
          label: { show: false },
          labelLine: { show: false },
          emphasis: {
            scale: true,
            scaleSize: 6,
            itemStyle: {
              shadowBlur: 15,
              shadowOffsetX: 0,
              shadowColor: "rgba(30, 144, 255, 0.5)",
            },
          },
          data: data.byBody.map((d, i) => ({
            value: d.value,
            name: d.category,
            itemStyle: {
              color: {
                type: "radial",
                x: 0.5,
                y: 0.5,
                r: 0.5,
                colorStops: [
                  { offset: 0, color: bodyColors[i % bodyColors.length] },
                  {
                    offset: 1,
                    color: bodyColors[i % bodyColors.length] + "88",
                  },
                ],
              },
            },
          })),
        },
        {
          name: "动力类型",
          type: "pie",
          center: ["75%", "55%"],
          radius: ["40%", "62%"],
          avoidLabelOverlap: true,
          itemStyle: {
            borderRadius: 4,
            borderColor: "#0F1F38",
            borderWidth: 2,
          },
          label: { show: false },
          labelLine: { show: false },
          emphasis: {
            scale: true,
            scaleSize: 6,
            itemStyle: {
              shadowBlur: 15,
              shadowOffsetX: 0,
              shadowColor: "rgba(0, 229, 160, 0.5)",
            },
          },
          data: data.byPowertrain.map((d, i) => ({
            value: d.value,
            name: d.type,
            itemStyle: {
              color: {
                type: "radial",
                x: 0.5,
                y: 0.5,
                r: 0.5,
                colorStops: [
                  { offset: 0, color: powerColors[i % powerColors.length] },
                  {
                    offset: 1,
                    color: powerColors[i % powerColors.length] + "88",
                  },
                ],
              },
            },
          })),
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
        <span className="panel-title-text">车型结构与动力类型分布</span>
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
