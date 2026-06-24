import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "cyan" | "success" | "warning" | "destructive";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-mono font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-slate-800 text-slate-100": variant === "default",
          "border-transparent bg-slate-700 text-slate-300": variant === "secondary",
          "border-border text-text bg-transparent": variant === "outline",
          "border-primary/30 bg-primary/10 text-primary": variant === "cyan",
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-400": variant === "success",
          "border-amber-500/30 bg-amber-500/10 text-amber-400": variant === "warning",
          "border-rose-500/30 bg-rose-500/10 text-rose-400": variant === "destructive",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
