"use client";

import { useCallback } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { CalendarGrid } from "@/components/calendar/calendar-grid";
import { StatCard } from "@/components/shared/stat-card";
import { CalendarCheck, Clock, XCircle } from "lucide-react";
import { useOfflineSync } from "@/hooks/use-offline-sync";
import { appointments as allAppointments } from "@/lib/mock-data";
import type { Appointment } from "@/types";

export default function CalendarPage() {
  const fetcher = useCallback(() => allAppointments, []);
  const { data: appointments, isOnline } = useOfflineSync<Appointment[]>(
    "appointments",
    fetcher
  );

  const list = appointments || allAppointments;
  const confirmed = list.filter((a) => a.status === "confirmed").length;
  const pending = list.filter((a) => a.status === "pending").length;
  const cancelled = list.filter((a) => a.status === "cancelled").length;

  return (
    <AppShell>
      <div className="space-y-6 p-4 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Calendario de turnos
          </h1>
          <p className="text-sm text-muted-foreground">
            Gestión semanal de citas médicas
            {!isOnline && " (modo offline)"}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Confirmados"
            value={confirmed}
            icon={CalendarCheck}
            variant="accent"
          />
          <StatCard
            title="Pendientes"
            value={pending}
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="Cancelados"
            value={cancelled}
            icon={XCircle}
            variant="danger"
          />
        </div>

        <CalendarGrid appointments={list} />
      </div>
    </AppShell>
  );
}
