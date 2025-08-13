"use client";

import React from "react";
import Link from "next/link";
import { useNavigation } from "@/context/navigation-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Bell,
  User,
  ChevronRight,
  Calendar,
  Clock,
} from "lucide-react";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const { breadcrumbs, pageTitle } = useNavigation();
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    if (!mounted) return "";
    return date.toLocaleTimeString("ar-IQ", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    if (!mounted) return "";
    return date.toLocaleDateString("ar-IQ", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <header
      className={cn(
        "bg-card border-b border-border px-6 py-4 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex items-center justify-between">
       
        {/*  Profile */}
        <div className="flex items-center space-x-reverse space-x-6">
          
          {/* Profile Menu */}
          <div className="flex items-center space-x-reverse space-x-3">
            <div className="hidden md:flex flex-col items-end text-sm">
              <span className="font-medium text-foreground">
                أحمد محمد العلوي
              </span>
              <span className="text-muted-foreground">مدير النظام</span>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </Button>
          </div>
        </div>

        
      </div>
    </header>
  );
}