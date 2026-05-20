"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

interface DashboardGridProps {
  children: React.ReactNode;
  className?: string;
}

export const DashboardGrid = forwardRef<HTMLDivElement, DashboardGridProps>(
  function DashboardGrid({ children, className }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-5",
          className
        )}
      >
        {children}
      </div>
    );
  }
);
