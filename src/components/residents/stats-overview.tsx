"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, Home } from "lucide-react";

interface StatsOverviewProps {
  totalResidents: number;
  totalFamilies: number;
  withHousing: number;
}

export function StatsOverview({ totalResidents, totalFamilies, withHousing }: StatsOverviewProps) {
  return (
    <Card className="border">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold text-center text-foreground">
          نظرة عامة على إحصائيات المنتسبين والعوائل
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">{totalResidents}</p>
            <p className="text-sm font-medium text-muted-foreground">إجمالي المنتسبين</p>
            <p className="text-xs text-muted-foreground">العدد الكلي للموظفين المسجلين</p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center mx-auto mb-3">
              <UserCheck className="w-8 h-8 text-rose-600" />
            </div>
            <p className="text-3xl font-bold text-foreground">{totalFamilies}</p>
            <p className="text-sm font-medium text-muted-foreground">العوائل المسجلة</p>
            <p className="text-xs text-muted-foreground">العوائل التي لها ملف في النظام</p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mx-auto mb-3">
              <Home className="w-8 h-8 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-foreground">{withHousing}</p>
            <p className="text-sm font-medium text-muted-foreground">المساكن المُخصصة</p>
            <p className="text-xs text-muted-foreground">المنتسبين الذين حصلوا على سكن</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}