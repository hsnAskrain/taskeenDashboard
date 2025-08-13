"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  value: number | string;
  description?: string;
  iconColor?: string;
}

export function StatCard({
  icon: Icon,
  title,
  subtitle,
  value,
  description,
  iconColor = "bg-blue-500",
}: StatCardProps) {
  return (
    <Card className="border shadow-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-lg ${iconColor} flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            {description && (
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            )}
            {subtitle && (
              <p className="text-xs text-white">{subtitle}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}