import { useEffect, useState, useMemo, useRef } from "react";
import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";
import type { ProvincePenetration } from "@/data/types";

interface ChinaMapProps {
  data: ProvincePenetration[];
}

export function ChinaMap({ data }: ChinaMapProps) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const chartRef = useRef<ReactECharts>(null);

  useEffect(() => {
    const loadMap = async () => {
      try {
        const response = await fetch("/china-map.json");
        const geoJson = await response.json();
        echarts.registerMap("china", geoJson);
        setMapLoaded(true);
      } catch (error) {
        console.error("Failed to load China map:", error);
      }
    };
    loadMap();
  }, []);

  const option = useMemo(() => {
    const maxPenetration = Math.max(...data.map((d) => d.penetration));
    const minPenetration = Math.min(...data.map((d) => d.penetration));

    return {
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(15, 31, 56, 0.95)",
        borderColor: "#1E3A5F",
        borderWidth: 1,
        textStyle: { color: "#E6F1FF", fontSize: 12 },
        formatter: (params: any) => {
          if (!params.data) {
            return `<div style="padding: 4px; font-weight: 600;">${params.name}</div>`;
          }
          const provinceData = data.find((d) => d.province === params.name);
          if (!provinceData) return params.name;
          const salesWan = (provinceData.sales / 10000).toFixed(1);
          return `
            <div style="padding: 4px;">
              <div style="font-weight: 600; margin-bottom: 6px; font-size: 13px;">${params.name}</div>
              <div>渗透率：<span style="color: #00E5A0; font-weight: 600;">${provinceData.penetration}%</span></div>
              <div>新能源销量：<span style="color: #1E90FF; font-weight: 600;">${salesWan} 万辆</span></div>
            </div>
          `;
        },
      },
      visualMap: {
        min: Math.floor(minPenetration / 5) * 5,
        max: Math.ceil(maxPenetration / 10) * 10,
        left: 20,
        bottom: 30,
        text: ["高", "低"],
        textStyle: {
          color: "#7B8CA6",
          fontSize: 11,
        },
        calculable: true,
        inRange: {
          color: [
            "#0F1F38",
            "#1E3A5F",
            "#1E90FF",
            "#00E5A0",
          ],
        },
        itemWidth: 12,
        itemHeight: 100,
      },
      geo: {
        map: "china",
        roam: false,
        zoom: 1.15,
        center: [105, 36],
        label: {
          show: false,
        },
        itemStyle: {
          areaColor: "#0F1F38",
          borderColor: "#1E3A5F",
          borderWidth: 1,
        },
        emphasis: {
          itemStyle: {
            areaColor: "#1E90FF",
            shadowColor: "rgba(30, 144, 255, 0.5)",
            shadowBlur: 20,
          },
          label: {
            show: true,
            color: "#fff",
            fontSize: 12,
            fontWeight: 600,
          },
        },
      },
      series: [
        {
          name: "渗透率",
          type: "map",
          map: "china",
          roam: false,
          zoom: 1.15,
          center: [105, 36],
          label: {
            show: true,
            color: "#7B8CA6",
            fontSize: 10,
          },
          emphasis: {
            label: {
              show: true,
              color: "#fff",
              fontSize: 12,
              fontWeight: 600,
            },
            itemStyle: {
              areaColor: "#1E90FF",
              shadowColor: "rgba(30, 144, 255, 0.6)",
              shadowBlur: 25,
            },
          },
          itemStyle: {
            borderColor: "#1E3A5F",
            borderWidth: 1,
          },
          data: data.map((d) => ({
            name: d.province,
            value: d.penetration,
          })),
          animationDuration: 1500,
          animationEasing: "cubicOut",
        },
        {
          name: "销量散点",
          type: "effectScatter",
          coordinateSystem: "geo",
          geoIndex: 0,
          data: data
            .filter((d) => d.sales > 300000)
            .map((d) => {
              const coords = getProvinceCoord(d.province);
              return {
                name: d.province,
                value: [...coords, d.sales],
              };
            }),
          symbolSize: (val: number[]) => {
            const size = Math.sqrt(val[2] / 10000) * 1.5;
            return Math.min(Math.max(size, 6), 18);
          },
          rippleEffect: {
            brushType: "stroke",
            scale: 4,
            period: 3,
          },
          itemStyle: {
            color: "#00E5A0",
            shadowBlur: 10,
            shadowColor: "#00E5A0",
          },
          label: {
            show: false,
          },
          zlevel: 2,
        },
      ],
    };
  }, [data, mapLoaded]);

  return (
    <div className="dashboard-panel h-full flex flex-col">
      <span className="panel-corner panel-corner-tl" />
      <span className="panel-corner panel-corner-tr" />
      <span className="panel-corner panel-corner-bl" />
      <span className="panel-corner panel-corner-br" />

      <div className="panel-title">
        <span className="panel-title-bar" />
        <span className="panel-title-text">全国各地区新能源汽车渗透率</span>
        <span className="ml-auto text-xs text-dashboard-muted">
          单位：%
        </span>
      </div>

      <div className="flex-1 p-2 relative">
        {!mapLoaded ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-dashboard-muted text-sm animate-pulse">
              地图加载中...
            </div>
          </div>
        ) : (
          <ReactECharts
            ref={chartRef}
            option={option}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
            notMerge
          />
        )}
      </div>
    </div>
  );
}

function getProvinceCoord(province: string): [number, number] {
  const coords: Record<string, [number, number]> = {
    北京: [116.4, 39.9],
    天津: [117.2, 39.1],
    上海: [121.5, 31.2],
    重庆: [106.5, 29.6],
    河北: [114.5, 38.0],
    山西: [112.5, 37.9],
    辽宁: [123.4, 41.8],
    吉林: [125.3, 43.9],
    黑龙江: [126.6, 45.7],
    江苏: [118.8, 32.1],
    浙江: [120.2, 30.3],
    安徽: [117.3, 31.8],
    福建: [119.3, 26.1],
    江西: [115.9, 28.7],
    山东: [117.0, 36.7],
    河南: [113.6, 34.8],
    湖北: [114.3, 30.6],
    湖南: [112.9, 28.2],
    广东: [113.3, 23.1],
    广西: [108.3, 22.8],
    海南: [110.3, 20.0],
    四川: [104.1, 30.7],
    贵州: [106.7, 26.6],
    云南: [102.7, 25.1],
    西藏: [91.1, 29.6],
    陕西: [108.9, 34.3],
    甘肃: [103.8, 36.1],
    青海: [101.8, 36.6],
    宁夏: [106.3, 38.5],
    新疆: [87.6, 43.8],
    内蒙古: [111.7, 40.8],
  };
  return coords[province] || [105, 35];
}
