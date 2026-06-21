import type { ConclusionItem } from "@/data/types";
import { TrendingUp, TrendingDown, Minus, Crown, Zap, MapPin, Car } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConclusionSummaryProps {
  conclusions: ConclusionItem[];
}

const iconMap: Record<string, React.ElementType> = {
  "trending-up": TrendingUp,
  "crown": Crown,
  "zap": Zap,
  "map-pin": MapPin,
  "car": Car,
};

const trendConfig = {
  up: { color: "text-dashboard-success", bg: "bg-dashboard-success/10" },
  down: { color: "text-dashboard-danger", bg: "bg-dashboard-danger/10" },
  stable: { color: "text-dashboard-accent", bg: "bg-dashboard-accent/10" },
};

export function ConclusionSummary({ conclusions }: ConclusionSummaryProps) {
  return (
    <div className="dashboard-panel h-full flex flex-col">
      <span className="panel-corner panel-corner-tl" />
      <span className="panel-corner panel-corner-tr" />
      <span className="panel-corner panel-corner-bl" />
      <span className="panel-corner panel-corner-br" />

      <div className="panel-title">
        <span className="panel-title-bar" />
        <span className="panel-title-text">核心结论摘要</span>
        <span className="ml-auto text-xs text-dashboard-muted">AI 自动提炼</span>
      </div>

      <div className="flex-1 p-3 flex flex-col gap-2 overflow-auto">
        {conclusions.map((item, idx) => {
          const Icon = iconMap[item.icon] ?? TrendingUp;
          const trend = item.trend ?? "stable";
          const config = trendConfig[trend];

          return (
            <div
              key={idx}
              className={cn(
                "flex items-start gap-2.5 p-2.5 rounded-md border border-dashboard-border/50 animate-fade-in-up",
                config.bg
              )}
              style={{ animationDelay: `${idx * 120}ms`, opacity: 0 }}
            >
              <div className={cn("p-1 rounded shrink-0 mt-0.5", config.bg)}>
                <Icon className={cn("w-3.5 h-3.5", config.color)} strokeWidth={1.8} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs leading-relaxed text-dashboard-text/90">
                  {item.text}
                </p>
                {item.highlight && (
                  <span
                    className={cn(
                      "inline-block mt-1 text-xs font-mono font-semibold px-1.5 py-0.5 rounded",
                      config.color,
                      config.bg
                    )}
                  >
                    {item.highlight}
                  </span>
                )}
              </div>
              <div className={cn("shrink-0 mt-0.5", config.color)}>
                {trend === "up" && <TrendingUp className="w-3 h-3" />}
                {trend === "down" && <TrendingDown className="w-3 h-3" />}
                {trend === "stable" && <Minus className="w-3 h-3" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
