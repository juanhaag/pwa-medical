"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PatientHeader } from "@/components/patient/patient-header";
import { ConsultationTimeline } from "@/components/patient/consultation-timeline";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Lock } from "lucide-react";
import { patients, medicalNotes, DEMO_PASSPHRASE } from "@/lib/mock-data";

export default function PatientDetailPage() {
  const params = useParams();
  const patientId = params.id as string;
  const patient = patients.find((p) => p.id === patientId);
  const notes = medicalNotes[patientId] || [];

  if (!patient) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center gap-4 py-24">
          <p className="text-lg font-medium">Paciente no encontrado</p>
          <Link href="/patients">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a pacientes
            </Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6 p-4 lg:p-8">
        <div className="flex items-center gap-3">
          <Link href="/patients">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Expediente clínico
            </h1>
            <p className="text-sm text-muted-foreground">
              Historial de consultas y notas médicas cifradas
            </p>
          </div>
        </div>

        <PatientHeader patient={patient} />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Historial de consultas</h3>
            <div className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              Clave demo: <code className="font-mono font-semibold">{DEMO_PASSPHRASE}</code>
            </div>
          </div>
          <ConsultationTimeline notes={notes} />
        </div>
      </div>
    </AppShell>
  );
}
