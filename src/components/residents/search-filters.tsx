"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  viewMode: "table" | "cards";
  onViewModeChange: (mode: "table" | "cards") => void;
}

export function SearchFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
}: SearchFiltersProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="البحث بالاسم، رقم الموظف، الرتبة، رقم الشقة، أو أفراد العائلة..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pr-10"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground min-w-[160px]"
          >
            <option value="all">جميع المنتسبين</option>
            <option value="married">المتزوجين فقط</option>
            <option value="single">العزاب فقط</option>
            <option value="has-family">لديهم عائلة مسجلة</option>
            <option value="with-housing">لديهم سكن</option>
            <option value="without-housing">بدون سكن</option>
          </select>
          
          <div className="flex border border-border rounded-md overflow-hidden">
            <button
              onClick={() => onViewModeChange("cards")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                viewMode === "cards" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              كروت
            </button>
            <button
              onClick={() => onViewModeChange("table")}
              className={`px-4 py-2 text-sm font-medium transition-colors border-r border-border ${
                viewMode === "table" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              جدول
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}