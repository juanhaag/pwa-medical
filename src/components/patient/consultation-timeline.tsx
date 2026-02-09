"use client";

import { TimelineItem } from "./timeline-item";
import type { MedicalNote } from "@/types";

interface ConsultationTimelineProps {
  notes: MedicalNote[];
}

export function ConsultationTimeline({ notes }: ConsultationTimelineProps) {
  if (notes.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-muted-foreground">
        No hay consultas registradas para este paciente.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {notes
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((note) => (
          <TimelineItem key={note.id} note={note} />
        ))}
    </div>
  );
}
