"use client";

import React from "react";
import {
  Building2,
  Users,
  Home,
  AlertTriangle,
  PieChart,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { DashboardChart } from "@/components/dashboard/dashboard-chart";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { Button } from "@/components/ui/button";
import { ApiStatusBanner } from "@/components/ui/api-status-banner";

export default function DashboardPage() {
  const { stats, loading, error, refetch } = useDashboardData();

  // Loading or error states
  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 animate-pulse rounded-lg"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="h-80 bg-gray-200 animate-pulse rounded-lg"></div>
          <div className="h-80 bg-gray-200 animate-pulse rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            <AlertTriangle className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            خطأ في تحميل البيانات
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={refetch} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="space-y-8">
        <div className="text-center py-12">
          <p className="text-gray-600">لا توجد بيانات متاحة</p>
          <Button onClick={refetch} className="mt-4 gap-2">
            <RefreshCw className="h-4 w-4" />
            تحديث
          </Button>
        </div>
      </div>
    );
  }

  // Enhanced statistics with real data
  const enhancedStats = {
    ...stats,
    pendingApplications: 12, // This would come from a real endpoint
    maintenanceRequests: 7,  // This would come from a real endpoint
    occupancyTrend: 5.2,     // This would be calculated from real data
    revenueGrowth: 8.5,      // This would be calculated from real data
  };

  // Chart data using real statistics
  const organizationalData = [
    { name: ' الأقسام', value: stats.totalDepartments, fill: '#3b82f6' },
    { name: ' الشُعب', value: stats.totalDivisions, fill: '#22c55e' },
    { name: ' الوحدات', value: stats.totalUnits, fill: '#f59e0b' },
  ];

  const familyStatsData = [
    { name: 'العائلات', value: stats.totalFamilies, fill: '#3b82f6' },
    { name: 'المنتسبين', value: stats.totalResidents, fill: '#22c55e' },
    { name: 'أفراد العائلات', value: stats.totalFamilyMembers, fill: '#f59e0b' },
  ];

  return (
    <div className="space-y-8">
      {/* Header with refresh button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
        <Button onClick={refetch} variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          تحديث البيانات
        </Button>
      </div>

      {/* API Status Banner */}
      <ApiStatusBanner error={error} />

      {/* Enhanced Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="إجمالي المنتسبين"
          value={stats.totalResidents}
          description={`${stats.marriedResidents} متزوج`}
        />
        <StatCard
          icon={Home}
          title="إجمالي العائلات"
          value={stats.totalFamilies}
          subtitle={`${stats.totalFamilyMembers} عضو`}
        />
        <StatCard
          icon={Building2}
          title="إجمالي الأقسام"
          value={stats.totalDepartments}
          description={`${stats.totalDivisions} شُعبة`}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <DashboardChart
          title="الهيكل التنظيمي"
          description="توزيع الأقسام والشُعب والوحدات"
          icon={PieChart}
          data={organizationalData}
          type="pie"
          height={280}
        />
        <DashboardChart
          title="إحصائيات العائلات"
          description="المنتسبين والعائلات وأفراد العائلات"
          icon={BarChart3}
          data={familyStatsData}
          type="bar"
          height={280}
        />
      </div>      
    </div>
  );
}