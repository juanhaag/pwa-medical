import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, Droplets, AlertTriangle } from "lucide-react";
import type { Patient } from "@/types";

interface PatientHeaderProps {
  patient: Patient;
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
            {patient.avatar}
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <h2 className="text-2xl font-bold">{patient.name}</h2>
              <p className="text-sm text-muted-foreground">
                {patient.age} años · {patient.gender}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Droplets className="h-4 w-4" />
                {patient.bloodType}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                {patient.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                {patient.email}
              </span>
            </div>
            {patient.allergies.length > 0 && (
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <div className="flex flex-wrap gap-1.5">
                  {patient.allergies.map((allergy) => (
                    <Badge
                      key={allergy}
                      variant="secondary"
                      className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"
                    >
                      {allergy}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
