"use client";

import { AppShell } from "@/components/layout/app-shell";
import { StatCard } from "@/components/shared/stat-card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { SecurityAlerts } from "@/components/dashboard/security-alerts";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import { Users, ShieldAlert, CalendarCheck, Activity } from "lucide-react";
import {
  appointments,
  weeklyActivity,
  securityAlerts,
} from "@/lib/mock-data";

const todayAppointments = appointments.filter(
  (a) => a.date === "2024-12-23"
);
const activeAlerts = securityAlerts.filter((a) => a.severity !== "low");

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6 p-4 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Resumen de actividad del consultorio
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Pacientes hoy"
            value={todayAppointments.filter((a) => a.status !== "cancelled").length}
            subtitle={`${todayAppointments.length} turnos programados`}
            icon={Users}
            trend={{ value: 12, positive: true }}
            variant="default"
          />
          <StatCard
            title="Alertas de seguridad"
            value={activeAlerts.length}
            subtitle={`${securityAlerts.length} totales este mes`}
            icon={ShieldAlert}
            variant="danger"
          />
          <StatCard
            title="Turnos confirmados"
            value={appointments.filter((a) => a.status === "confirmed").length}
            subtitle="De la semana actual"
            icon={CalendarCheck}
            trend={{ value: 8, positive: true }}
            variant="accent"
          />
          <StatCard
            title="Consultas semanales"
            value={weeklyActivity.reduce((sum, d) => sum + d.consultations, 0)}
            subtitle={`${weeklyActivity.reduce((s, d) => s + d.procedures, 0)} procedimientos`}
            icon={Activity}
            trend={{ value: 5, positive: false }}
            variant="warning"
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <ActivityChart data={weeklyActivity} />
          <SecurityAlerts alerts={securityAlerts} />
        </div>

        <UpcomingAppointments appointments={todayAppointments} />
      </div>
    </AppShell>
  );
}
