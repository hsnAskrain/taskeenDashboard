"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";

type MaritalStatus = "married" | "single" | "divorced" | "widowed";

interface MaritalStatusBadgeProps {
  status: MaritalStatus;
}

export function MaritalStatusBadge({ status }: MaritalStatusBadgeProps) {
  switch (status) {
    case "married":
      return <Badge variant="secondary">متزوج</Badge>;
    case "single":
      return <Badge variant="outline">أعزب</Badge>;
    case "divorced":
      return <Badge variant="outline">مطلق</Badge>;
    case "widowed":
      return <Badge variant="outline">أرمل</Badge>;
    default:
      return <Badge variant="outline">غير محدد</Badge>;
  }
}