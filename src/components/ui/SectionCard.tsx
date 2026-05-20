"use client";

import { cn } from "@/lib/utils/cn";
import { Card } from "./Card";

interface SectionCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  action?: React.ReactNode;
}

export function SectionCard({ title, children, className, id, action }: SectionCardProps) {
  return (
    <Card id={id} className={cn("p-5", className)} hover>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-2">
          {title && <h3 className="section-label">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </Card>
  );
}
