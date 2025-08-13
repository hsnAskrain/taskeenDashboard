"use client";

import React from "react";
import { FileText, FileSpreadsheet, Download } from "lucide-react";

type FormatType = "pdf" | "excel" | "csv";

interface FormatSelectorProps {
  selectedFormat: FormatType;
  onFormatChange: (format: FormatType) => void;
}

export function FormatSelector({ selectedFormat, onFormatChange }: FormatSelectorProps) {
  const formats = [
    { value: "pdf" as const, label: "PDF", icon: FileText, description: "ملف PDF", color: "red" },
    { value: "excel" as const, label: "Excel", icon: FileSpreadsheet, description: "جدول بيانات", color: "green" },
    { value: "csv" as const, label: "CSV", icon: Download, description: "ملف نصي", color: "blue" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-4 h-4 text-muted-foreground" />
        <label className="text-sm font-semibold text-foreground">صيغة التصدير</label>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {formats.map(({ value, label, icon: Icon, description, color }) => (
          <button
            key={value}
            onClick={() => onFormatChange(value)}
            className={`p-5 rounded-xl border-2 transition-all duration-200 ${
              selectedFormat === value
                ? "border-primary bg-primary/5 shadow-lg scale-105" 
                : "border-border hover:border-primary/50 hover:shadow-md hover:bg-accent"
            }`}
          >
            <div className="flex flex-col items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                selectedFormat === value 
                  ? "bg-primary/20" 
                  : color === "red" ? "bg-red-100 dark:bg-red-900/20" :
                    color === "green" ? "bg-green-100 dark:bg-green-900/20" :
                    "bg-blue-100 dark:bg-blue-900/20"
              }`}>
                <Icon className={`w-6 h-6 ${
                  selectedFormat === value 
                    ? "text-primary" 
                    : color === "red" ? "text-red-600" :
                      color === "green" ? "text-green-600" :
                      "text-blue-600"
                }`} />
              </div>
              <div className="text-center">
                <span className="font-semibold text-foreground block">{label}</span>
                <span className="text-xs text-muted-foreground">{description}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}