"use client";

import { useState, useEffect } from 'react';
import { statisticsService } from '@/services';
import { DashboardStats, ApiError } from '@/types/api';

interface UseDashboardDataReturn {
  stats: DashboardStats | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useDashboardData(): UseDashboardDataReturn {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const dashboardStats = await statisticsService.getDashboardStats();
      setStats(dashboardStats);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'حدث خطأ في جلب بيانات لوحة التحكم');
      console.error('Dashboard data fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refetch = async () => {
    await fetchData();
  };

  return {
    stats,
    loading,
    error,
    refetch,
  };
}