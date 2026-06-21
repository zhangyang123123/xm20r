import { useCountUp } from "@/hooks/useCountUp";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: number;
  unit?: string;
  decimals?: number;
  suffix?: string;
  yoy?: number;
  icon?: LucideIcon;
  color?: "primary" | "success" | "warning" | "accent";
  delay?: number;
}

const colorMap = {
  primary: {
    text: "text-dashboard-primary",
    glow: "glow-text-primary",
    gradient: "from-dashboard-primary/20 to-dashboard-primary/5",
    border: "border-dashboard-primary/30",
  },
  success: {
    text: "text-dashboard-success",
    glow: "glow-text-success",
    gradient: "from-dashboard-success/20 to-dashboard-success/5",
    border: "border-dashboard-success/30",
  },
  warning: {
    text: "text-dashboard-warning",
    glow: "",
    gradient: "from-dashboard-warning/20 to-dashboard-warning/5",
    border: "border-dashboard-warning/30",
  },
  accent: {
    text: "text-dashboard-accent",
    glow: "",
    gradient: "from-dashboard-accent/20 to-dashboard-accent/5",
    border: "border-dashboard-accent/30",
  },
};

export function StatCard({
  title,
  value,
  unit = "",
  decimals = 0,
  suffix = "",
  yoy,
  icon: Icon,
  color = "primary",
  delay = 0,
}: StatCardProps) {
  const { formatted } = useCountUp(value, {
    decimals,
    duration: 1800,
  });
  const colors = colorMap[color];

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between rounded-lg border p-4 overflow-hidden animate-fade-in-up",
        "bg-gradient-to-br",
        colors.gradient,
        colors.border
      )}
      style={{ animationDelay: `${delay}ms`, opacity: 0 }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(30, 144, 255, 0.08), transparent 60%)",
        }}
      />

      <div className="relative flex items-center justify-between">
        <span className="text-xs font-medium text-dashboard-muted tracking-wider uppercase">
          {title}
        </span>
        {Icon && (
          <div className={cn("p-1.5 rounded", colors.text)}>
            <Icon className="w-4 h-4" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="relative mt-2 flex items-baseline gap-1">
        {unit && (
          <span className={cn("text-lg font-medium", colors.text, colors.glow)}>
            {unit}
          </span>
        )}
        <span
          className={cn(
            "font-mono font-bold tracking-tight",
            "text-3xl md:text-4xl",
            colors.text,
            colors.glow
          )}
        >
          {formatted}
        </span>
        {suffix && (
          <span className="text-sm font-medium text-dashboard-muted ml-1">
            {suffix}
          </span>
        )}
      </div>

      {yoy !== undefined && (
        <div className="relative mt-2 flex items-center gap-1.5">
          {yoy >= 0 ? (
            <TrendingUp className="w-3.5 h-3.5 text-dashboard-success" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-dashboard-danger" />
          )}
          <span
            className={cn(
              "text-xs font-semibold",
              yoy >= 0 ? "text-dashboard-success" : "text-dashboard-danger"
            )}
          >
            {yoy >= 0 ? "+" : ""}
            {yoy.toFixed(1)}%
          </span>
          <span className="text-xs text-dashboard-muted">同比</span>
        </div>
      )}

      <div
        className={cn(
          "absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-10 blur-2xl"
        )}
        style={{
          backgroundColor:
            color === "primary"
              ? "#1E90FF"
              : color === "success"
                ? "#00E5A0"
                : color === "warning"
                  ? "#FFB800"
                  : "#8B5CF6",
        }}
      />
    </div>
  );
}
