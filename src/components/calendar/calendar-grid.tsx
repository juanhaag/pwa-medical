"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Clock, User } from "lucide-react";
import type { Appointment } from "@/types";

interface CalendarGridProps {
  appointments: Appointment[];
}

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "14:00",
  "14:30",
  "15:00",
];

function groupByDate(appointments: Appointment[]) {
  const groups: Record<string, Appointment[]> = {};
  appointments.forEach((apt) => {
    if (!groups[apt.date]) groups[apt.date] = [];
    groups[apt.date].push(apt);
  });
  return groups;
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr + "T12:00:00");
  return {
    dayName: date.toLocaleDateString("es-MX", { weekday: "short" }),
    dayNumber: date.getDate(),
    month: date.toLocaleDateString("es-MX", { month: "short" }),
  };
}

export function CalendarGrid({ appointments }: CalendarGridProps) {
  const grouped = groupByDate(appointments);
  const dates = Object.keys(grouped).sort();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dates.map((date) => {
          const { dayName, dayNumber, month } = formatDate(date);
          const dayAppointments = grouped[date].sort((a, b) =>
            a.time.localeCompare(b.time)
          );

          return (
            <Card key={date}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-base">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <span className="text-[10px] font-medium uppercase leading-none">
                      {dayName}
                    </span>
                    <span className="text-lg font-bold leading-tight">
                      {dayNumber}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold capitalize">{month}</p>
                    <p className="text-xs text-muted-foreground">
                      {dayAppointments.length} cita
                      {dayAppointments.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {timeSlots.map((slot) => {
                  const apt = dayAppointments.find((a) => a.time === slot);
                  if (!apt) return null;

                  return (
                    <Link
                      key={apt.id}
                      href={`/patients/${apt.patientId}`}
                      className="flex items-center gap-3 rounded-lg border p-3 transition-all hover:bg-muted/50 hover:shadow-sm"
                    >
                      <div className="flex flex-col items-center text-xs text-muted-foreground">
                        <Clock className="mb-0.5 h-3 w-3" />
                        <span className="font-mono font-medium">{apt.time}</span>
                      </div>
                      <div className="h-8 w-px bg-border" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <User className="h-3 w-3 text-muted-foreground" />
                          <p className="text-sm font-medium truncate">
                            {apt.patientName}
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {apt.reason} · {apt.duration} min
                        </p>
                      </div>
                      <StatusBadge status={apt.status} />
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
