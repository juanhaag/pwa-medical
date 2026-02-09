import CryptoJS from "crypto-js";
import type {
  Patient,
  MedicalNote,
  Appointment,
  WeeklyActivity,
  SecurityAlert,
} from "@/types";

export const DEMO_PASSPHRASE = "healthsync-demo-2024";

function encryptNote(content: string): string {
  const salt = CryptoJS.lib.WordArray.random(128 / 8);
  const iv = CryptoJS.lib.WordArray.random(128 / 8);
  const key = CryptoJS.PBKDF2(DEMO_PASSPHRASE, salt, {
    keySize: 256 / 32,
    iterations: 10000,
  });
  const encrypted = CryptoJS.AES.encrypt(content, key, {
    iv,
    padding: CryptoJS.pad.Pkcs7,
    mode: CryptoJS.mode.CBC,
  });
  return [salt.toString(), iv.toString(), encrypted.toString()].join("::");
}

export const patients: Patient[] = [
  {
    id: "p-001",
    name: "María García López",
    age: 34,
    gender: "Femenino",
    bloodType: "O+",
    allergies: ["Penicilina", "Látex"],
    phone: "+52 55 1234 5678",
    email: "maria.garcia@email.com",
    avatar: "MG",
  },
  {
    id: "p-002",
    name: "Carlos Rodríguez Martínez",
    age: 58,
    gender: "Masculino",
    bloodType: "A-",
    allergies: ["Sulfonamidas"],
    phone: "+52 55 8765 4321",
    email: "carlos.rodriguez@email.com",
    avatar: "CR",
  },
  {
    id: "p-003",
    name: "Ana Sofía Hernández",
    age: 27,
    gender: "Femenino",
    bloodType: "B+",
    allergies: [],
    phone: "+52 55 2468 1357",
    email: "ana.hernandez@email.com",
    avatar: "AH",
  },
  {
    id: "p-004",
    name: "Roberto Díaz Flores",
    age: 45,
    gender: "Masculino",
    bloodType: "AB+",
    allergies: ["Ibuprofeno"],
    phone: "+52 55 9876 5432",
    email: "roberto.diaz@email.com",
    avatar: "RD",
  },
  {
    id: "p-005",
    name: "Elena Torres Vega",
    age: 62,
    gender: "Femenino",
    bloodType: "O-",
    allergies: ["Aspirina", "Mariscos"],
    phone: "+52 55 3141 5926",
    email: "elena.torres@email.com",
    avatar: "ET",
  },
];

export const medicalNotes: Record<string, MedicalNote[]> = {
  "p-001": [
    {
      id: "mn-001",
      date: "2024-12-15",
      diagnosis: "Migraña crónica",
      encryptedContent: encryptNote(
        "Paciente refiere cefalea pulsátil hemicraneal izquierda de 48h de evolución. Se indica Sumatriptán 50mg VO y profilaxis con Topiramato 25mg/día. Control en 30 días."
      ),
      doctor: "Dr. Alejandro Ruiz",
      specialty: "Neurología",
    },
    {
      id: "mn-002",
      date: "2024-11-20",
      diagnosis: "Control rutinario",
      encryptedContent: encryptNote(
        "Signos vitales normales. PA: 120/80, FC: 72bpm. Laboratorios dentro de parámetros. Se recomienda continuar con actividad física regular y dieta balanceada."
      ),
      doctor: "Dra. Patricia Mendoza",
      specialty: "Medicina General",
    },
    {
      id: "mn-003",
      date: "2024-10-05",
      diagnosis: "Dermatitis alérgica",
      encryptedContent: encryptNote(
        "Lesiones eritematosas en antebrazo bilateral. Se prescribe Betametasona tópica 0.05% c/12h por 7 días y Loratadina 10mg/día por 14 días. Evitar contacto con látex."
      ),
      doctor: "Dr. Fernando Castillo",
      specialty: "Dermatología",
    },
  ],
  "p-002": [
    {
      id: "mn-004",
      date: "2024-12-18",
      diagnosis: "Hipertensión arterial - seguimiento",
      encryptedContent: encryptNote(
        "PA: 145/92. Se ajusta tratamiento: Losartán 100mg/día + Amlodipino 5mg/día. Solicitar ecocardiograma y perfil lipídico. Restricción de sodio estricta."
      ),
      doctor: "Dra. Patricia Mendoza",
      specialty: "Cardiología",
    },
    {
      id: "mn-005",
      date: "2024-11-10",
      diagnosis: "Diabetes Mellitus tipo 2",
      encryptedContent: encryptNote(
        "HbA1c: 7.8%. Se incrementa Metformina a 1000mg c/12h. Iniciar monitoreo glucémico capilar. Referir a nutriología. Próximo control en 3 meses."
      ),
      doctor: "Dr. Alejandro Ruiz",
      specialty: "Endocrinología",
    },
  ],
  "p-003": [
    {
      id: "mn-006",
      date: "2024-12-20",
      diagnosis: "Ansiedad generalizada",
      encryptedContent: encryptNote(
        "Paciente presenta síntomas de ansiedad con insomnio de 3 semanas. Se inicia Sertralina 50mg/día y se refiere a psicoterapia cognitivo-conductual. Seguimiento en 15 días."
      ),
      doctor: "Dra. Lucía Ramírez",
      specialty: "Psiquiatría",
    },
  ],
  "p-004": [
    {
      id: "mn-007",
      date: "2024-12-10",
      diagnosis: "Lumbalgia mecánica",
      encryptedContent: encryptNote(
        "Dolor lumbar de 2 semanas post-esfuerzo. RX sin hallazgos óseos. Se indica Ketorolaco 10mg c/8h por 5 días, reposo relativo y referencia a rehabilitación física."
      ),
      doctor: "Dr. Fernando Castillo",
      specialty: "Traumatología",
    },
  ],
  "p-005": [
    {
      id: "mn-008",
      date: "2024-12-22",
      diagnosis: "Artrosis de rodilla bilateral",
      encryptedContent: encryptNote(
        "Gonalgia bilateral con limitación funcional. Rx: pinzamiento articular grado II. Se indica Glucosamina/Condroitina, fisioterapia 3x/semana y control de peso."
      ),
      doctor: "Dr. Fernando Castillo",
      specialty: "Traumatología",
    },
    {
      id: "mn-009",
      date: "2024-11-28",
      diagnosis: "Hipotiroidismo - control",
      encryptedContent: encryptNote(
        "TSH: 5.2 mIU/L (elevada). Se ajusta Levotiroxina a 75mcg/día en ayunas. Solicitar perfil tiroideo completo en 6 semanas. Paciente refiere fatiga persistente."
      ),
      doctor: "Dr. Alejandro Ruiz",
      specialty: "Endocrinología",
    },
  ],
};

export const appointments: Appointment[] = [
  {
    id: "a-001",
    patientId: "p-001",
    patientName: "María García López",
    date: "2024-12-23",
    time: "09:00",
    status: "confirmed",
    reason: "Control migraña",
    duration: 30,
  },
  {
    id: "a-002",
    patientId: "p-002",
    patientName: "Carlos Rodríguez Martínez",
    date: "2024-12-23",
    time: "09:30",
    status: "confirmed",
    reason: "Revisión cardiológica",
    duration: 45,
  },
  {
    id: "a-003",
    patientId: "p-003",
    patientName: "Ana Sofía Hernández",
    date: "2024-12-23",
    time: "10:30",
    status: "pending",
    reason: "Seguimiento ansiedad",
    duration: 30,
  },
  {
    id: "a-004",
    patientId: "p-004",
    patientName: "Roberto Díaz Flores",
    date: "2024-12-23",
    time: "11:00",
    status: "cancelled",
    reason: "Rehabilitación lumbar",
    duration: 30,
  },
  {
    id: "a-005",
    patientId: "p-005",
    patientName: "Elena Torres Vega",
    date: "2024-12-23",
    time: "11:30",
    status: "confirmed",
    reason: "Control artrosis",
    duration: 30,
  },
  {
    id: "a-006",
    patientId: "p-001",
    patientName: "María García López",
    date: "2024-12-24",
    time: "09:00",
    status: "pending",
    reason: "Resultados laboratorio",
    duration: 20,
  },
  {
    id: "a-007",
    patientId: "p-002",
    patientName: "Carlos Rodríguez Martínez",
    date: "2024-12-24",
    time: "10:00",
    status: "confirmed",
    reason: "Ecocardiograma",
    duration: 60,
  },
  {
    id: "a-008",
    patientId: "p-003",
    patientName: "Ana Sofía Hernández",
    date: "2024-12-25",
    time: "09:30",
    status: "confirmed",
    reason: "Terapia psicológica",
    duration: 45,
  },
  {
    id: "a-009",
    patientId: "p-005",
    patientName: "Elena Torres Vega",
    date: "2024-12-25",
    time: "11:00",
    status: "pending",
    reason: "Perfil tiroideo",
    duration: 20,
  },
  {
    id: "a-010",
    patientId: "p-004",
    patientName: "Roberto Díaz Flores",
    date: "2024-12-26",
    time: "10:00",
    status: "confirmed",
    reason: "Fisioterapia sesión 1",
    duration: 45,
  },
  {
    id: "a-011",
    patientId: "p-001",
    patientName: "María García López",
    date: "2024-12-26",
    time: "14:00",
    status: "confirmed",
    reason: "Neurología - seguimiento",
    duration: 30,
  },
  {
    id: "a-012",
    patientId: "p-002",
    patientName: "Carlos Rodríguez Martínez",
    date: "2024-12-27",
    time: "09:00",
    status: "pending",
    reason: "Resultados ecocardiograma",
    duration: 30,
  },
];

export const weeklyActivity: WeeklyActivity[] = [
  { day: "Lun", consultations: 12, procedures: 3 },
  { day: "Mar", consultations: 15, procedures: 5 },
  { day: "Mié", consultations: 10, procedures: 2 },
  { day: "Jue", consultations: 18, procedures: 7 },
  { day: "Vie", consultations: 14, procedures: 4 },
  { day: "Sáb", consultations: 6, procedures: 1 },
  { day: "Dom", consultations: 0, procedures: 0 },
];

export const securityAlerts: SecurityAlert[] = [
  {
    id: "sa-001",
    message: "Intento de acceso no autorizado detectado",
    severity: "high",
    timestamp: "2024-12-23T08:15:00",
  },
  {
    id: "sa-002",
    message: "Certificado SSL renovado exitosamente",
    severity: "low",
    timestamp: "2024-12-22T14:30:00",
  },
  {
    id: "sa-003",
    message: "3 sesiones activas desde ubicación desconocida",
    severity: "medium",
    timestamp: "2024-12-23T07:45:00",
  },
];
