"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Lock, Unlock, Stethoscope, Calendar } from "lucide-react";
import { useEncryption } from "@/hooks/use-encryption";
import type { MedicalNote } from "@/types";

interface TimelineItemProps {
  note: MedicalNote;
}

export function TimelineItem({ note }: TimelineItemProps) {
  const [decryptedContent, setDecryptedContent] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [error, setError] = useState(false);
  const { decrypt } = useEncryption();

  const handleDecrypt = () => {
    const result = decrypt(note.encryptedContent, passphrase);
    if (result) {
      setDecryptedContent(result);
      setIsDialogOpen(false);
      setPassphrase("");
      setError(false);
    } else {
      setError(true);
    }
  };

  const handleLock = () => {
    setDecryptedContent(null);
  };

  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background">
        <div className="h-2 w-2 rounded-full bg-primary" />
      </div>
      <div className="absolute left-[11px] top-6 h-[calc(100%+1rem)] w-px bg-border" />

      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <h4 className="font-semibold">{note.diagnosis}</h4>
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(note.date).toLocaleDateString("es-MX", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Stethoscope className="h-3 w-3" />
                  {note.doctor} · {note.specialty}
                </span>
              </div>
            </div>
          </div>

          {decryptedContent ? (
            <div className="space-y-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-relaxed dark:border-emerald-800 dark:bg-emerald-950">
                {decryptedContent}
              </div>
              <Button variant="ghost" size="sm" onClick={handleLock}>
                <Lock className="mr-1.5 h-3.5 w-3.5" />
                Cifrar nota
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDialogOpen(true)}
            >
              <Unlock className="mr-1.5 h-3.5 w-3.5" />
              Descifrar nota médica
            </Button>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Descifrar nota médica</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              Ingrese la clave local para acceder a la información cifrada de esta
              consulta.
            </p>
            <div className="space-y-2">
              <Label htmlFor="passphrase">Clave de descifrado</Label>
              <Input
                id="passphrase"
                type="password"
                placeholder="Ingrese su clave"
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setError(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleDecrypt()}
              />
              {error && (
                <p className="text-xs text-red-500">
                  Clave incorrecta. Intente nuevamente.
                </p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleDecrypt} disabled={!passphrase}>
              <Unlock className="mr-1.5 h-4 w-4" />
              Descifrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
