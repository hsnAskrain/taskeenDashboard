"use client";

import { useState, useEffect } from 'react';
import { reportsService } from '@/services/reports.service';
import { ReportRequest, ApiError } from '@/types/api';

interface UseReportsDataReturn {
  reportStatistics: any;
  recentReports: any[];
  loading: boolean;
  error: string | null;
  generating: boolean;
  refetch: () => Promise<void>;
  generateReport: (reportRequest: ReportRequest) => Promise<any>;
}

export function useReportsData(): UseReportsDataReturn {
  const [reportStatistics, setReportStatistics] = useState<any>(null);
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch report statistics and recent reports in parallel
      const [stats, reports] = await Promise.all([
        reportsService.getReportStatistics(),
        reportsService.getRecentReports(10)
      ]);

      setReportStatistics(stats);
      setRecentReports(reports);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'حدث خطأ في جلب بيانات التقارير');
      console.error('Reports data fetch error:', err);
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

  const generateReport = async (reportRequest: ReportRequest) => {
    try {
      setGenerating(true);
      setError(null);
      
      // Generate report using the appropriate service method
      let reportData;
      switch (reportRequest.type) {
        case 'families':
          reportData = await reportsService.generateFamiliesReport(reportRequest.filters);
          break;
        case 'residents':
          reportData = await reportsService.generateResidentsReport(reportRequest.filters);
          break;
        case 'departments':
          reportData = await reportsService.generateDepartmentsReport(reportRequest.filters);
          break;
        default:
          reportData = await reportsService.generateReport(reportRequest);
      }

      // Refresh recent reports after generating a new one
      await refetch();
      
      return reportData;
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'فشل في إنشاء التقرير';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setGenerating(false);
    }
  };

  return {
    reportStatistics,
    recentReports,
    loading,
    error,
    generating,
    refetch,
    generateReport,
  };
}

// Hook for specific report types
export function useReportGeneration() {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateFamiliesReport = async (filters?: any) => {
    try {
      setGenerating(true);
      setError(null);
      return await reportsService.generateFamiliesReport(filters);
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'فشل في إنشاء تقرير العائلات';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setGenerating(false);
    }
  };

  const generateResidentsReport = async (filters?: any) => {
    try {
      setGenerating(true);
      setError(null);
      return await reportsService.generateResidentsReport(filters);
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'فشل في إنشاء تقرير المنتسبين';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setGenerating(false);
    }
  };

  const generateDepartmentsReport = async (filters?: any) => {
    try {
      setGenerating(true);
      setError(null);
      return await reportsService.generateDepartmentsReport(filters);
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'فشل في إنشاء تقرير الأقسام';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setGenerating(false);
    }
  };

  return {
    generating,
    error,
    generateFamiliesReport,
    generateResidentsReport,
    generateDepartmentsReport,
  };
}