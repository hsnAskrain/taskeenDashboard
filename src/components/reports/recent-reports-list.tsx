"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, FileText, Eye, Download, Clock } from "lucide-react";

interface RecentReport {
  id: number;
  name: string;
  type: string;
  generatedAt: string;
  generatedBy: string;
  format: string;
  size: string;
}

interface RecentReportsListProps {
  reports: RecentReport[];
}

export function RecentReportsList({ reports }: RecentReportsListProps) {
  return (
    <Card className="enhanced-card shadow-sm hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          التقارير الأخيرة
        </CardTitle>
        <CardDescription className="mt-2">
          آخر التقارير التي تم إنشاؤها
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="p-4 rounded-xl hover:bg-accent transition-colors border border-border/50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-foreground leading-tight mb-1">{report.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(report.generatedAt).toLocaleDateString("ar-IQ")}</span>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs font-medium">
                  {report.format}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <FileText className="w-3 h-3" />
                  <span>{report.size}</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-accent">
                    <Eye className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-accent">
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-6 h-10" size="sm">
          <Eye className="w-4 h-4 ml-2" />
          عرض جميع التقارير
        </Button>
      </CardContent>
    </Card>
  );
}