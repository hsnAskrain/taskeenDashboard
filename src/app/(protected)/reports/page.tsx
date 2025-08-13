"use client";

import React, { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Download,
  Building2,
  Users,
  PieChart,
  Activity,
  Plus,
  Filter,
  Share2,
  Clock,
  Calendar,
  Printer,
  FileSpreadsheet,
  Eye,
  Briefcase,
  GraduationCap,
  MapPin,
  UserCheck,
  Building,
  CheckCircle,
  AlertCircle,
  Settings,
  RefreshCw,
} from "lucide-react";
import { useReportsData, useReportGeneration } from "@/hooks/use-reports-data";
import { ReportRequest } from "@/types/api";
import { ApiStatusBanner } from "@/components/ui/api-status-banner";

// Enhanced Report Types based on API structure
const reportTypes = [
  {
    id: "family-comprehensive",
    title: "تقرير العوائل الشامل",
    description: "تقرير مفصل عن جميع العوائل المسجلة وأفرادها",
    icon: Users,
    color: "bg-blue-500",
    category: "family",
    apiEndpoint: "/family",
    fields: ["residentId", "members", "kinship", "totalMembers"],
    template: "family-detailed"
  },
  {
    id: "family-statistics",
    title: "إحصائيات العوائل",
    description: "إحصائيات رقمية وتحليلية للعوائل والأفراد",
    icon: PieChart,
    color: "bg-emerald-500",
    category: "family",
    apiEndpoint: "/family",
    fields: ["statistics", "demographics", "trends"],
    template: "family-stats"
  },
  {
    id: "residents-employment",
    title: "تقرير المنتسبين المهني",
    description: "بيانات المنتسبين والمعلومات المهنية والوظيفية",
    icon: Briefcase,
    color: "bg-indigo-500",
    category: "employment",
    apiEndpoint: "/job-information",
    fields: ["title", "department", "division", "unit", "startDate"],
    template: "employment-detailed"
  },
  {
    id: "departments-structure",
    title: "الهيكل التنظيمي",
    description: "تقرير شامل عن الأقسام والشعب والوحدات",
    icon: Building,
    color: "bg-purple-500",
    category: "organization",
    apiEndpoint: "/department",
    fields: ["departments", "divisions", "units", "hierarchy"],
    template: "organization-chart"
  },
  {
    id: "academic-achievements",
    title: "التحصيل الدراسي",
    description: "إحصائيات التحصيل الدراسي للمنتسبين",
    icon: GraduationCap,
    color: "bg-amber-500",
    category: "education",
    apiEndpoint: "/academic-achievement",
    fields: ["achievements", "levels", "distribution"],
    template: "education-stats"
  },
  {
    id: "housing-history",
    title: "تاريخ السكن",
    description: "تقرير العناوين السكنية السابقة والحالية",
    icon: MapPin,
    color: "bg-teal-500",
    category: "housing",
    apiEndpoint: "/previous-residential-address",
    fields: ["addresses", "cities", "governorates", "timeline"],
    template: "housing-history"
  },
  {
    id: "kinship-analysis",
    title: "تحليل صلات القرابة",
    description: "تحليل أنواع صلات القرابة في العوائل المسجلة",
    icon: UserCheck,
    color: "bg-rose-500",
    category: "relationships",
    apiEndpoint: "/kinship",
    fields: ["relationships", "distribution", "patterns"],
    template: "kinship-analysis"
  }
];

// Professional Document Structure for Printing
const DocumentTemplate = ({ 
  title, 
  subtitle, 
  reportData, 
  generatedBy, 
  generatedAt,
  reportType,
  children 
}: {
  title: string;
  subtitle?: string;
  reportData: any;
  generatedBy: string;
  generatedAt: string;
  reportType: string;
  children: React.ReactNode;
}) => (
  <div className="print-document bg-white text-gray-900 min-h-screen">
    {/* Official Header */}
    <div className="print-header border-b-4 border-gray-800 pb-6 mb-8">
      <div className="text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">العتبة العسكرية المقدسة</h1>
            <p className="text-gray-600 font-semibold">نظام إدارة التسكين والعوائل</p>
          </div>
        </div>
        <div className="border-t border-gray-300 pt-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
      </div>
    </div>

    {/* Report Content */}
    <div className="print-content">
      {children}
    </div>

    {/* Official Footer */}
    <div className="print-footer mt-12 pt-6 border-t-2 border-gray-300">
      <div className="grid grid-cols-2 gap-8 text-sm text-gray-600">
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">معلومات التقرير</h4>
          <p><span className="font-medium">نوع التقرير:</span> {reportType}</p>
          <p><span className="font-medium">تاريخ الإنشاء:</span> {new Date(generatedAt).toLocaleDateString('ar-IQ')}</p>
          <p><span className="font-medium">وقت الإنشاء:</span> {new Date(generatedAt).toLocaleTimeString('ar-IQ')}</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">معلومات النظام</h4>
          <p><span className="font-medium">مُنشئ التقرير:</span> {generatedBy}</p>
          <p><span className="font-medium">رقم الإصدار:</span> 1.0</p>
          <p><span className="font-medium">الحالة:</span> رسمي ومعتمد</p>
        </div>
      </div>
      <div className="text-center mt-6 text-xs text-gray-500">
        © 2025 العتبة العسكرية المقدسة - جميع الحقوق محفوظة
      </div>
    </div>
  </div>
);

// Report Type Card Component
const ReportTypeCard = ({ 
  report, 
  isSelected, 
  onSelect 
}: {
  report: any;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) => (
  <div
    onClick={() => onSelect(isSelected ? "" : report.id)}
    className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
      isSelected 
        ? "border-gray-800 bg-gray-50 dark:bg-gray-800 shadow-lg" 
        : "border-gray-200 dark:border-gray-700 hover:border-gray-400 hover:shadow-md hover:bg-gray-50 dark:hover:bg-gray-800"
    }`}
  >
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl ${report.color} flex items-center justify-center shadow-sm`}>
          <report.icon className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg leading-tight">{report.title}</h3>
          {isSelected && (
            <div className="mt-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          )}
        </div>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{report.description}</p>
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs">
          {report.category}
        </Badge>
        <Badge variant="outline" className="text-xs">
          {report.template}
        </Badge>
      </div>
    </div>
  </div>
);

// Export Options Component
const ExportOptions = ({ 
  selectedFormat, 
  onFormatChange, 
  onGenerate, 
  isGenerating 
}: {
  selectedFormat: string;
  onFormatChange: (format: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}) => {
  const formats = [
    { value: "pdf", label: "PDF", icon: FileText, description: "ملف PDF للطباعة", color: "bg-red-500" },
    { value: "excel", label: "Excel", icon: FileSpreadsheet, description: "جدول بيانات", color: "bg-green-500" },
    { value: "print", label: "طباعة", icon: Printer, description: "طباعة مباشرة", color: "bg-blue-500" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <Download className="w-5 h-5 text-gray-600" />
        <Label className="text-lg font-bold text-gray-900 dark:text-gray-100">خيارات التصدير</Label>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        {formats.map(({ value, label, icon: Icon, description, color }) => (
          <button
            key={value}
            onClick={() => onFormatChange(value)}
            className={`p-6 rounded-xl border-2 transition-all duration-300 ${
              selectedFormat === value
                ? "border-gray-800 bg-gray-50 dark:bg-gray-800 shadow-lg" 
                : "border-gray-200 dark:border-gray-700 hover:border-gray-400 hover:shadow-md hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <div className="flex flex-col items-center gap-4">
              <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center shadow-sm`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold text-gray-900 dark:text-gray-100 block text-lg">{label}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{description}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Button 
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full h-14 text-lg font-bold bg-gray-800 hover:bg-gray-900 text-white"
        size="lg"
      >
        {isGenerating ? (
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
            <span>جاري إنشاء التقرير...</span>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Download className="w-6 h-6" />
            <span>إنشاء وتصدير التقرير</span>
          </div>
        )}
      </Button>
    </div>
  );
};

// Sample Report Data Templates
const generateSampleReportData = (reportType: string) => {
  switch (reportType) {
    case "family-comprehensive":
      return {
        totalFamilies: 45,
        totalMembers: 180,
        averageFamilySize: 4.2,
        families: [
          {
            id: "1",
            residentName: "أحمد محمد علي الكاظمي",
            membersCount: 4,
            children: 2,
            address: "مجمع السكن العسكري - المنطقة أ"
          },
          {
            id: "2", 
            residentName: "علي حسن جاسم المالكي",
            membersCount: 6,
            children: 4,
            address: "مجمع السكن العسكري - المنطقة ب"
          },
          {
            id: "3",
            residentName: "محمد صالح عبد الله",
            membersCount: 3,
            children: 1,
            address: "مجمع السكن العسكري - المنطقة ج"
          }
        ]
      };
    
    case "residents-employment":
      return {
        totalEmployees: 120,
        departments: 8,
        divisions: 15,
        units: 32,
        employmentData: [
          { department: "قسم الأمن والحماية", count: 35, percentage: 29.2 },
          { department: "قسم الإدارة والمالية", count: 28, percentage: 23.3 },
          { department: "قسم التدريب والتطوير", count: 25, percentage: 20.8 },
          { department: "أقسام أخرى", count: 32, percentage: 26.7 }
        ]
      };

    case "departments-structure":
      return {
        totalDepartments: 8,
        totalDivisions: 15,
        totalUnits: 32,
        organizationData: [
          { 
            department: "قسم الأمن والحماية", 
            divisions: ["شعبة الحراسة", "شعبة المراقبة", "شعبة التدخل السريع"],
            employeeCount: 35
          },
          { 
            department: "قسم الإدارة والمالية", 
            divisions: ["شعبة الموارد البشرية", "شعبة المحاسبة", "شعبة المشتريات"],
            employeeCount: 28
          }
        ]
      };

    case "academic-achievements":
      return {
        totalRecords: 120,
        achievements: [
          { level: "دكتوراه", count: 8, percentage: 6.7 },
          { level: "ماجستير", count: 23, percentage: 19.2 },
          { level: "بكالوريوس", count: 65, percentage: 54.2 },
          { level: "دبلوم", count: 24, percentage: 20.0 }
        ]
      };

    case "housing-history":
      return {
        totalAddresses: 150,
        governorates: ["بغداد", "البصرة", "النجف", "كربلاء"],
        housingData: [
          { governorate: "بغداد", count: 85, percentage: 56.7 },
          { governorate: "النجف", count: 32, percentage: 21.3 },
          { governorate: "كربلاء", count: 20, percentage: 13.3 },
          { governorate: "البصرة", count: 13, percentage: 8.7 }
        ]
      };

    case "kinship-analysis":
      return {
        totalRelationships: 180,
        relationshipTypes: [
          { type: "زوجة", count: 45, percentage: 25.0 },
          { type: "ابن/ابنة", count: 95, percentage: 52.8 },
          { type: "والد/والدة", count: 25, percentage: 13.9 },
          { type: "أخ/أخت", count: 15, percentage: 8.3 }
        ]
      };
    
    default:
      return {
        message: "بيانات نموذجية للتقرير المحدد",
        timestamp: new Date().toISOString()
      };
  }
};

export default function EnhancedReportsPage() {
  const { reportStatistics, recentReports, loading, error, refetch } = useReportsData();
  const { generating, generateFamiliesReport, generateResidentsReport, generateDepartmentsReport } = useReportGeneration();
  
  const [selectedReport, setSelectedReport] = useState<string>("");
  const [dateRange, setDateRange] = useState({
    start: "2024-01-01",
    end: "2024-12-31",
  });
  const [reportFormat, setReportFormat] = useState<string>("pdf");
  const [reportPreview, setReportPreview] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleGenerateReport = async () => {
    if (!selectedReport) {
      alert("يرجى اختيار نوع التقرير");
      return;
    }

    try {
      let reportData;
      
      // Generate report based on type using real API data
      switch (selectedReport) {
        case "family-comprehensive":
          reportData = await generateFamiliesReport({
            dateFrom: dateRange.start,
            dateTo: dateRange.end
          });
          break;
        case "residents-employment":
          reportData = await generateResidentsReport({
            dateFrom: dateRange.start,
            dateTo: dateRange.end
          });
          break;
        case "departments-structure":
          reportData = await generateDepartmentsReport({
            dateFrom: dateRange.start,
            dateTo: dateRange.end
          });
          break;
        default:
          // Fall back to sample data for other report types
          reportData = generateSampleReportData(selectedReport);
      }
      
      setReportPreview(reportData);

      if (reportFormat === "print") {
        setShowPreview(true);
        setTimeout(() => {
          window.print();
        }, 500);
      } else if (reportFormat === "pdf") {
        setShowPreview(true);
        setTimeout(() => {
          window.print();
        }, 500);
      } else if (reportFormat === "excel") {
        // Download as JSON for demo (would be Excel in real implementation)
        const blob = new Blob([JSON.stringify(reportData, null, 2)], {
          type: 'application/json'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report-${selectedReport}-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }

    } catch (error) {
      console.error('Report generation error:', error);
      alert('حدث خطأ في إنشاء التقرير');
    }
  };

  const selectedReportInfo = reportTypes.find(r => r.id === selectedReport);

  // Loading state
  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse">
          <div className="h-32 bg-gray-200 rounded-2xl mb-8"></div>
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3">
              <div className="h-96 bg-gray-200 rounded-lg"></div>
            </div>
            <div className="space-y-4">
              <div className="h-48 bg-gray-200 rounded-lg"></div>
              <div className="h-48 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-8">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            <AlertCircle className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            خطأ في تحميل بيانات التقارير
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

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                التقارير والإحصائيات المتقدمة
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                نظام شامل لإنشاء وإدارة التقارير المؤسسية
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button onClick={refetch} variant="outline" size="lg" className="gap-3 border-2">
              <RefreshCw className="w-5 h-5" />
              تحديث البيانات
            </Button>
            <Button variant="outline" size="lg" className="gap-3 border-2">
              <Share2 className="w-5 h-5" />
              مشاركة
            </Button>
            <Button size="lg" className="gap-3 border-2 hover:bg-gray-900">
              <Plus className="w-5 h-5" />
              تقرير مخصص
            </Button>
          </div>
        </div>
      </div>

      {/* API Status Banner */}
      <ApiStatusBanner error={error} />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="xl:col-span-3 space-y-8">
          
          {/* Report Type Selection */}
          <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <CardTitle className="flex items-center gap-4 text-2xl">
                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center shadow-sm">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                اختر نوع التقرير المطلوب
              </CardTitle>
              <CardDescription className="text-lg mt-3">
                حدد التقرير الذي تريد إنشاؤه من بين الخيارات المتاحة أدناه
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {reportTypes.map((report) => (
                  <ReportTypeCard
                    key={report.id}
                    report={report}
                    isSelected={selectedReport === report.id}
                    onSelect={setSelectedReport}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Configuration */}
          {selectedReport && (
            <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <CardTitle className="flex items-center gap-4 text-2xl">
                  <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center shadow-sm">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  إعدادات التقرير المحدد
                </CardTitle>
                <CardDescription className="text-lg mt-3">
                  تخصيص النطاق الزمني وخيارات التصدير للتقرير: {selectedReportInfo?.title}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                
                {/* Date Range */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <Label className="text-lg font-bold text-gray-900 dark:text-gray-100">النطاق الزمني</Label>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">من تاريخ</Label>
                      <Input
                        type="date"
                        value={dateRange.start}
                        onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                        className="h-12 border-2 border-gray-300 focus:border-gray-600"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">إلى تاريخ</Label>
                      <Input
                        type="date"
                        value={dateRange.end}
                        onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                        className="h-12 border-2 border-gray-300 focus:border-gray-600"
                      />
                    </div>
                  </div>
                </div>

                {/* Export Options */}
                <ExportOptions
                  selectedFormat={reportFormat}
                  onFormatChange={setReportFormat}
                  onGenerate={handleGenerateReport}
                  isGenerating={generating}
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          
          {/* Recent Reports */}
          <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg">
            <CardHeader className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center shadow-sm">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                التقارير الحديثة
              </CardTitle>
              <CardDescription className="mt-2">
                آخر التقارير التي تم إنشاؤها
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-gray-200 dark:border-gray-700">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-gray-900 dark:text-gray-100 leading-tight mb-2">{report.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(report.generatedAt).toLocaleDateString("ar-IQ")}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs font-medium border-gray-300 text-black dark:text-white">
                        {report.format}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <FileText className="w-3 h-3" />
                        <span>{report.size}</span>
                        <Badge className="text-xs bg-green-100 text-black dark:bg-green-900 dark:text-white">
                          {report.status}
                        </Badge>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200 dark:hover:bg-gray-700">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-200 dark:hover:bg-gray-700">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="w-full mt-6 h-12 border-2" size="sm">
                <Eye className="w-4 h-4 ml-2" />
                عرض جميع التقارير
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg">
            <CardHeader className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center shadow-sm">
                  <PieChart className="w-5 h-5 text-white" />
                </div>
                إحصائيات سريعة
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">إجمالي التقارير</span>
                  <span className="text-lg font-bold text-black dark:text-white">
                    {reportStatistics?.totalReports || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">هذا الشهر</span>
                  <span className="text-lg font-bold text-black dark:text-white">
                    {reportStatistics?.thisMonth || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">قيد المعالجة</span>
                  <span className="text-lg font-bold text-black dark:text-white">
                    {reportStatistics?.inProgress || 0}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Print Preview Modal */}
      {showPreview && reportPreview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">معاينة التقرير</h3>
              <Button
                variant="outline"
                onClick={() => setShowPreview(false)}
              >
                إغلاق
              </Button>
            </div>
            <div className="p-6">
              <DocumentTemplate
                title={selectedReportInfo?.title || ""}
                subtitle={selectedReportInfo?.description}
                reportData={reportPreview}
                generatedBy="أحمد محمد العلوي"
                generatedAt={new Date().toISOString()}
                reportType={selectedReportInfo?.title || ""}
              >
                <div className="space-y-6">
                  {/* Family Report Data */}
                  {reportPreview.families && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4">بيانات العوائل</h3>
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                          <div className="text-2xl font-bold text-blue-800">{reportPreview.totalFamilies}</div>
                          <div className="text-sm text-blue-600">إجمالي العوائل</div>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                          <div className="text-2xl font-bold text-green-800">{reportPreview.totalMembers}</div>
                          <div className="text-sm text-green-600">إجمالي الأفراد</div>
                        </div>
                        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                          <div className="text-2xl font-bold text-amber-800">{reportPreview.averageFamilySize}</div>
                          <div className="text-sm text-amber-600">متوسط حجم العائلة</div>
                        </div>
                      </div>
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-right">اسم المنتسب</th>
                            <th className="border border-gray-300 p-2 text-right">عدد أفراد العائلة</th>
                            <th className="border border-gray-300 p-2 text-right">عدد الأطفال</th>
                            <th className="border border-gray-300 p-2 text-right">العنوان</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportPreview.families.map((family: any, index: number) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 p-2">{family.residentName}</td>
                              <td className="border border-gray-300 p-2">{family.membersCount}</td>
                              <td className="border border-gray-300 p-2">{family.children}</td>
                              <td className="border border-gray-300 p-2">{family.address}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Employment Report Data */}
                  {reportPreview.employmentData && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4">إحصائيات التوظيف</h3>
                      <div className="grid grid-cols-4 gap-4 mb-6">
                        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200 text-center">
                          <div className="text-2xl font-bold text-indigo-800">{reportPreview.totalEmployees}</div>
                          <div className="text-sm text-indigo-600">إجمالي الموظفين</div>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
                          <div className="text-2xl font-bold text-purple-800">{reportPreview.departments}</div>
                          <div className="text-sm text-purple-600">الأقسام</div>
                        </div>
                        <div className="bg-pink-50 p-4 rounded-lg border border-pink-200 text-center">
                          <div className="text-2xl font-bold text-pink-800">{reportPreview.divisions}</div>
                          <div className="text-sm text-pink-600">الشعب</div>
                        </div>
                        <div className="bg-teal-50 p-4 rounded-lg border border-teal-200 text-center">
                          <div className="text-2xl font-bold text-teal-800">{reportPreview.units}</div>
                          <div className="text-sm text-teal-600">الوحدات</div>
                        </div>
                      </div>
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-right">القسم</th>
                            <th className="border border-gray-300 p-2 text-right">عدد الموظفين</th>
                            <th className="border border-gray-300 p-2 text-right">النسبة المئوية</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportPreview.employmentData.map((dept: any, index: number) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 p-2">{dept.department}</td>
                              <td className="border border-gray-300 p-2">{dept.count}</td>
                              <td className="border border-gray-300 p-2">{dept.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Other Report Types */}
                  {reportPreview.achievements && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4">إحصائيات التحصيل الدراسي</h3>
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-right">المستوى التعليمي</th>
                            <th className="border border-gray-300 p-2 text-right">العدد</th>
                            <th className="border border-gray-300 p-2 text-right">النسبة المئوية</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportPreview.achievements.map((achievement: any, index: number) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 p-2">{achievement.level}</td>
                              <td className="border border-gray-300 p-2">{achievement.count}</td>
                              <td className="border border-gray-300 p-2">{achievement.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {reportPreview.housingData && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4">توزيع العناوين السكنية حسب المحافظة</h3>
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-right">المحافظة</th>
                            <th className="border border-gray-300 p-2 text-right">العدد</th>
                            <th className="border border-gray-300 p-2 text-right">النسبة المئوية</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportPreview.housingData.map((location: any, index: number) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 p-2">{location.governorate}</td>
                              <td className="border border-gray-300 p-2">{location.count}</td>
                              <td className="border border-gray-300 p-2">{location.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {reportPreview.relationshipTypes && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4">تحليل أنواع صلات القرابة</h3>
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-right">نوع القرابة</th>
                            <th className="border border-gray-300 p-2 text-right">العدد</th>
                            <th className="border border-gray-300 p-2 text-right">النسبة المئوية</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportPreview.relationshipTypes.map((relation: any, index: number) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 p-2">{relation.type}</td>
                              <td className="border border-gray-300 p-2">{relation.count}</td>
                              <td className="border border-gray-300 p-2">{relation.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </DocumentTemplate>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}