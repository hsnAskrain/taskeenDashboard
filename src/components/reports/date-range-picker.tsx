"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Clock } from "lucide-react";

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
}

export function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: DateRangePickerProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-muted-foreground" />
        <label className="text-sm font-semibold text-foreground">النطاق الزمني</label>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground font-medium">من تاريخ</label>
          <Input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="h-11 border-2 focus:border-primary"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground font-medium">إلى تاريخ</label>
          <Input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="h-11 border-2 focus:border-primary"
          />
        </div>
      </div>
    </div>
  );
}