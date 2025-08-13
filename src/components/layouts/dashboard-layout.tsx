"use client";

import React from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useNavigation } from "@/context/navigation-context";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { sidebarCollapsed, isLoading } = useNavigation();

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen overflow-hidden">
        {/* Main Content Area */}
        <div
          className={cn(
            "flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out overflow-auto",
            sidebarCollapsed ? "mr-16" : "mr-64"
          )}
        >
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main className="flex-1 overflow-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="flex items-center space-x-reverse space-x-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="text-lg font-medium text-muted-foreground">
                    جاري التحميل...
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-6 lg:p-8">
                {children}
              </div>
            )}
          </main>
        </div>

        {/* Sidebar - Fixed Position on the right with full coverage */}
        <div 
          className={cn(
            "fixed top-0 right-0 bottom-0 z-50 transition-all duration-300 ease-in-out",
            sidebarCollapsed ? "w-16" : "w-64"
          )}
        >
          <Sidebar />
        </div>
      </div>
    </div>
  );
}