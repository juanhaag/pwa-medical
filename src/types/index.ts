export type AppointmentStatus = "confirmed" | "pending" | "cancelled";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  allergies: string[];
  phone: string;
  email: string;
  avatar: string;
}

export interface MedicalNote {
  id: string;
  date: string;
  diagnosis: string;
  encryptedContent: string;
  doctor: string;
  specialty: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  reason: string;
  duration: number;
}

export interface WeeklyActivity {
  day: string;
  consultations: number;
  procedures: number;
}

export interface SecurityAlert {
  id: string;
  message: string;
  severity: "low" | "medium" | "high";
  timestamp: string;
}
