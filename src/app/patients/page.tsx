"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  ChevronRight,
  AlertTriangle,
  FileText,
} from "lucide-react";
import { useState } from "react";
import { patients, medicalNotes } from "@/lib/mock-data";

export default function PatientsPage() {
  const [search, setSearch] = useState("");

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell>
      <div className="space-y-6 p-4 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pacientes</h1>
          <p className="text-sm text-muted-foreground">
            Directorio de expedientes clínicos
          </p>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar paciente..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((patient) => {
            const notes = medicalNotes[patient.id] || [];
            return (
              <Link key={patient.id} href={`/patients/${patient.id}`}>
                <Card className="transition-all hover:shadow-md hover:border-primary/30">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        {patient.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold truncate">
                            {patient.name}
                          </h3>
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {patient.age} años · {patient.gender} · {patient.bloodType}
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <FileText className="h-3 w-3" />
                            {notes.length} consulta{notes.length !== 1 ? "s" : ""}
                          </span>
                          {patient.allergies.length > 0 && (
                            <Badge
                              variant="secondary"
                              className="bg-amber-100 text-amber-700 text-xs dark:bg-amber-900 dark:text-amber-300"
                            >
                              <AlertTriangle className="mr-1 h-3 w-3" />
                              {patient.allergies.length} alergia
                              {patient.allergies.length !== 1 ? "s" : ""}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}

          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-sm text-muted-foreground">
              No se encontraron pacientes con ese criterio de búsqueda.
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
