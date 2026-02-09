"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, ShieldCheck, Shield } from "lucide-react";
import type { SecurityAlert } from "@/types";

const severityConfig = {
  high: {
    icon: ShieldAlert,
    badge: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
    label: "Alto",
  },
  medium: {
    icon: Shield,
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
    label: "Medio",
  },
  low: {
    icon: ShieldCheck,
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
    label: "Bajo",
  },
};

interface SecurityAlertsProps {
  alerts: SecurityAlert[];
}

export function SecurityAlerts({ alerts }: SecurityAlertsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Alertas de seguridad</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <div
              key={alert.id}
              className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="flex-1 space-y-1">
                <p className="text-sm leading-tight">{alert.message}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(alert.timestamp).toLocaleString("es-MX", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <Badge variant="secondary" className={config.badge}>
                {config.label}
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
