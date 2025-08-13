"use client";

import { AlertTriangle, Wifi, WifiOff, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ApiStatusBannerProps {
  error: string | null;
  type?: "warning" | "error" | "info";
}

export function ApiStatusBanner({ error, type = "warning" }: ApiStatusBannerProps) {
  if (!error) return null;

  const isConnectionError = error.includes("الاتصال") || error.includes("الخادم") || error.includes("Network");
  const isDemoMode = error.includes("تحذير") || error.includes("البيانات التوضيحية");

  const getIcon = () => {
    if (isConnectionError) return <WifiOff className="h-4 w-4" />;
    if (isDemoMode) return <Info className="h-4 w-4" />;
    return <AlertTriangle className="h-4 w-4" />;
  };

  const getBgColor = () => {
    if (isDemoMode) return "bg-blue-50 border-blue-200 text-blue-800";
    if (type === "error") return "bg-red-50 border-red-200 text-red-800";
    return "bg-amber-50 border-amber-200 text-amber-800";
  };

  return (
    <Alert className={`mb-6 ${getBgColor()}`}>
      {getIcon()}
      <AlertDescription className="font-medium">
        {error}
        {isConnectionError && (
          <div className="mt-2 text-sm opacity-90">
            <p>• تأكد من تشغيل الخادم الخلفي على المنفذ الصحيح</p>
            <p>• تحقق من إعدادات الشبكة والاتصال بالإنترنت</p>
            <p>• راجع متغير البيئة NEXT_PUBLIC_API_BASE_URL</p>
          </div>
        )}
        {isDemoMode && (
          <div className="mt-2 text-sm opacity-90">
            <p>يتم عرض بيانات توضيحية حتى يتم الاتصال بالخادم بنجاح</p>
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
}