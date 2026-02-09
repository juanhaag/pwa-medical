"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Clock } from "lucide-react";
import type { Appointment } from "@/types";

interface UpcomingAppointmentsProps {
  appointments: Appointment[];
}

export function UpcomingAppointments({ appointments }: UpcomingAppointmentsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Próximos turnos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {appointments.slice(0, 5).map((apt) => (
          <Link
            key={apt.id}
            href={`/patients/${apt.patientId}`}
            className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              {apt.patientName
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{apt.patientName}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {apt.time} - {apt.reason}
              </div>
            </div>
            <StatusBadge status={apt.status} />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
