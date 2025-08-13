"use client";

import React from "react";
import { LucideIcon, CheckCircle } from "lucide-react";

interface ReportTypeCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  data: Record<string, any>;
  isSelected: boolean;
  onSelect: (id: string) => void;
  mounted?: boolean;
}

export function ReportTypeCard({
  id,
  title,
  description,
  icon: Icon,
  color,
  data,
  isSelected,
  onSelect,
  mounted = true,
}: ReportTypeCardProps) {
  const formatNumber = (num: number) => {
    if (!mounted) return "---";
    return num.toLocaleString();
  };

  return (
    <div
      onClick={() => onSelect(isSelected ? "" : id)}
      className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
        isSelected 
          ? "border-primary bg-primary/5 shadow-md" 
          : "border-border hover:border-primary/50 hover:shadow-sm hover:bg-accent"
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isSelected 
              ? "bg-primary/20" 
              : color === "blue" ? "bg-primary/10" :
                color === "green" ? "bg-success/10" :
                "bg-warning/10"
          }`}>
            <Icon className={`w-5 h-5 ${
              isSelected 
                ? "text-primary" 
                : color === "blue" ? "text-primary" :
                  color === "green" ? "text-success" :
                  "text-warning"
            }`} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground leading-tight">{title}</h3>
            {isSelected && (
              <div className="mt-1">
                <CheckCircle className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(data).map(([key, value], index) => (
            <div key={key} className="text-center p-2 rounded-md border bg-muted/50">
              <p className="text-sm font-bold text-foreground">
                {typeof value === "number" ? formatNumber(value) : value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {index === 0 ? "إجمالي" : index === 1 ? "نشط" : "معدل"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}