import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3, PieChart, LineChart, Target } from "lucide-react";

interface ChartSkeletonProps {
  type?: "bar" | "pie" | "line" | "scatter";
  className?: string;
  height?: string;
}

export function ChartSkeleton({ 
  type = "bar", 
  className,
  height = "h-64"
}: ChartSkeletonProps) {
  const IconComponent = {
    bar: BarChart3,
    pie: PieChart,
    line: LineChart,
    scatter: Target,
  }[type];

  return (
    <div className={cn("relative", height, className)}>
      {/* Background shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-muted/30 via-muted/50 to-muted/30 rounded-lg animate-pulse" />
      
      {/* Chart skeleton based on type */}
      {type === "bar" && (
        <div className="absolute inset-0 flex items-end justify-around px-4 pb-4 gap-2">
          {[65, 80, 45, 90, 55, 70].map((h, i) => (
            <Skeleton 
              key={i} 
              className="w-full rounded-t-sm" 
              style={{ 
                height: `${h}%`,
                animationDelay: `${i * 100}ms`
              }} 
            />
          ))}
        </div>
      )}
      
      {type === "line" && (
        <div className="absolute inset-0 flex flex-col justify-center px-4">
          <div className="relative h-32">
            <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
              <path
                d="M0,45 Q25,30 50,35 T100,25 T150,30 T200,20"
                fill="none"
                className="stroke-muted"
                strokeWidth="2"
                strokeDasharray="4,4"
              />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/30 to-transparent animate-shimmer" />
          </div>
          {/* X-axis skeleton */}
          <div className="flex justify-between mt-2">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <Skeleton key={i} className="h-3 w-8" />
            ))}
          </div>
        </div>
      )}
      
      {type === "pie" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <Skeleton className="w-28 h-28 rounded-full" />
            <div className="absolute inset-4 rounded-full bg-card" />
          </div>
        </div>
      )}
      
      {type === "scatter" && (
        <div className="absolute inset-0 px-4 py-4">
          {/* Scatter points */}
          {[
            { x: 15, y: 30 }, { x: 30, y: 55 }, { x: 45, y: 40 },
            { x: 60, y: 65 }, { x: 75, y: 45 }, { x: 85, y: 70 }
          ].map((pos, i) => (
            <Skeleton
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{ 
                left: `${pos.x}%`, 
                top: `${pos.y}%`,
                animationDelay: `${i * 80}ms`
              }}
            />
          ))}
          {/* Axes */}
          <div className="absolute left-4 top-4 bottom-4 w-px bg-muted" />
          <div className="absolute bottom-4 left-4 right-4 h-px bg-muted" />
        </div>
      )}
      
      {/* Center icon indicator */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="p-3 rounded-full bg-muted/50 backdrop-blur-sm animate-pulse">
          <IconComponent className="w-6 h-6 text-muted-foreground/40" />
        </div>
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="stat-card p-4 sm:p-6">
      <Skeleton className="h-3 w-24 mb-3" />
      <Skeleton className="h-8 sm:h-10 w-32" />
    </div>
  );
}

export function MetricItemSkeleton() {
  return (
    <div className="text-center p-3 sm:p-4 rounded-lg bg-muted/40 dark:bg-secondary/50 border border-border/30">
      <Skeleton className="h-2.5 w-16 mx-auto mb-2" />
      <Skeleton className="h-6 w-12 mx-auto" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2 p-3">
      {/* Header */}
      <div className="flex gap-3 pb-2 border-b border-border/50">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 flex-1" />
        <Skeleton className="h-3 w-16" />
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-3 py-2" style={{ animationDelay: `${i * 50}ms` }}>
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  );
}
