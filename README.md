# HealthSync

Sistema de gestión médica construido como Progressive Web App. Permite administrar expedientes clínicos con cifrado AES-256, consultar turnos y operar sin conexión a internet.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS + Shadcn/UI** (componentes Radix)
- **crypto-js** para cifrado AES-256-CBC con derivación PBKDF2
- **next-pwa** para service worker, instalación y caché offline
- **recharts** para gráficos de actividad

## Levantar el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Modo desarrollo
npm run dev
# → http://localhost:3000

# 3. Build de producción (genera service worker)
npm run build && npm start
```

El service worker solo se activa en producción. En desarrollo queda deshabilitado para no interferir con hot reload.

## Estructura del proyecto

```
src/
├── app/
│   ├── dashboard/         → Panel principal del doctor
│   ├── patients/          → Listado de pacientes
│   ├── patients/[id]/     → Expediente individual + timeline
│   └── calendar/          → Calendario de turnos
│
├── components/
│   ├── layout/            → AppShell, Sidebar, TopBar, MobileNav
│   ├── dashboard/         → ActivityChart, SecurityAlerts, UpcomingAppointments
│   ├── patient/           → PatientHeader, ConsultationTimeline, TimelineItem
│   ├── calendar/          → CalendarGrid
│   ├── shared/            → StatCard, StatusBadge, OfflineIndicator
│   └── ui/                → Componentes base de Shadcn (Button, Card, Dialog...)
│
├── hooks/
│   ├── use-encryption.ts  → Cifrado/descifrado AES-256
│   └── use-offline-sync.ts → Cache en localStorage + detección online/offline
│
├── types/
│   └── index.ts           → Patient, Appointment, MedicalNote, etc.
│
└── lib/
    ├── mock-data.ts       → Datos de demostración (5 pacientes, 12 turnos, 9 notas cifradas)
    └── utils.ts           → Utilidades (cn para clases Tailwind)
```

## Patrón de arquitectura

La app sigue un modelo de **componentes atómicos agrupados por feature**:

- **`/components/ui/`** contiene los primitivos de Shadcn (botones, cards, dialogs). No se modifican.
- **`/components/shared/`** tiene componentes reutilizables entre vistas: `StatCard`, `StatusBadge`, `OfflineIndicator`.
- **`/components/{feature}/`** agrupa los componentes específicos de cada módulo (`dashboard/`, `patient/`, `calendar/`).
- **`/components/layout/`** maneja el shell de la aplicación. Sidebar en desktop, bottom nav en mobile.
- **`/hooks/`** encapsula la lógica de negocio desacoplada de la UI. El cifrado y la sincronización offline viven acá.
- **`/types/`** centraliza las interfaces TypeScript del dominio.

No hay estado global. Cada vista consume los hooks que necesita y maneja su propio estado local con `useState`.

## Vistas

### Dashboard (`/dashboard`)

Panel de resumen con cuatro indicadores: pacientes del día, alertas de seguridad, turnos confirmados y consultas semanales. Incluye un gráfico de barras con la actividad de la semana (consultas vs procedimientos) y un listado de alertas con niveles de severidad.

### Pacientes (`/patients`)

Directorio con buscador en tiempo real. Cada tarjeta muestra datos básicos del paciente, cantidad de consultas registradas y alergias. Al hacer click se navega al expediente.

### Expediente (`/patients/[id]`)

Ficha completa del paciente con datos personales, tipo de sangre y alergias. Debajo hay un timeline con todas sus consultas ordenadas por fecha. Cada consulta tiene un botón **"Descifrar nota médica"** que abre un dialog pidiendo la clave local. Si la clave es correcta se muestra el contenido; se puede volver a cifrar con un click.

### Calendario (`/calendar`)

Cuadrícula de turnos agrupados por día. Cada turno muestra hora, paciente, motivo, duración y estado (Confirmado / Pendiente / Cancelado). Esta vista usa el hook `useOfflineSync` para funcionar sin conexión.

## Cifrado

El hook `useEncryption` implementa:

- **AES-256-CBC** con padding PKCS7
- **Derivación de clave** con PBKDF2 a 10,000 iteraciones
- **Salt e IV aleatorios** generados por cada operación de cifrado
- **Formato de salida**: `salt::iv::ciphertext` (valores hex separados por `::`)

El cifrado ocurre exclusivamente en el cliente. Las notas médicas del mock vienen pre-cifradas con la clave de demostración.

**Clave para descifrar las notas de demo:** `healthsync-demo-2024`

## Soporte offline

`useOfflineSync` detecta el estado de conexión vía `navigator.onLine` y eventos `online`/`offline` del browser. Cuando hay conexión, los datos se obtienen frescos y se guardan en `localStorage` bajo la clave `healthsync_offline_data`. Sin conexión, se sirven los datos cacheados. Un indicador flotante aparece en pantalla cuando se pierde la red.

El service worker generado por `next-pwa` en el build de producción cachea recursos con estrategia **NetworkFirst** y expiración a 24 horas.

## PWA

Después de correr `npm run build && npm start`, la app es instalable desde el navegador. El manifest configura modo standalone (sin barra del navegador), orientación portrait e iconos en 192x192 y 512x512.

## Scripts

| Comando | Descripcion |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Servidor de producción |
| `npm run lint` | Linting con ESLint |
