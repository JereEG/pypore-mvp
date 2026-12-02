import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Calendar,
  CheckCircle2,
  Database,
  DollarSign,
  ExternalLink,
  FileCheck2,
  History,
  LockKeyhole,
  MapPin,
  Nfc,
  Plus,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  ShieldHalf,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { PilotContactModal } from '@/components/PilotContactModal';
import { PyporeLogo } from '@/components/PyporeLogo';
import {
  BUSINESS_CONTACT,
  BUSINESS_PRICING,
  CLIENT_ROI_ESTIMATE,
  formatUsd,
  ILLUSTRATIVE_PROJECTION,
  MARKET_BENCHMARKS,
} from '@/constants';

const NAV_LINKS = [
  { href: '#negocio', label: 'Negocio' },
  { href: '#comparativa', label: 'Comparativa' },
  { href: '#inversion', label: 'Finanzas' },
  { href: '#plan', label: 'Plan 12M' },
  { href: '#historia', label: 'Historia' },
  { href: '#equipo', label: 'Equipo' },
];

const ACTOR_VALUE_CARDS = [
  {
    badge: `Productores · $${BUSINESS_PRICING.producerPriceUsd} USD`,
    title: 'Productores Ganaderos',
    pain: 'Dolor: cuadernos, planillas Excel desconectadas, doble trabajo administrativo y temor a exponer datos fiscales o comerciales.',
    proposal:
      'Adopción voluntaria y gratuita: registro simple en segundos incluso sin conectividad en el corral, constancias listas para imprimir y control granular sobre qué datos compartir.',
    icon: CheckCircle2,
  },
  {
    badge: `Frigoríficos · $${BUSINESS_PRICING.b2bMonthlyLicenseUsd}/mes + $${BUSINESS_PRICING.perCertifiedAnimalUsd.toFixed(2)}/cab.`,
    title: 'Frigoríficos y Exportadores',
    pain: 'Dolor: riesgo de rechazo de lotes o contenedores ante auditorías EUDR, costos de verificación manual y demoras documentales.',
    proposal:
      'Auditoría instantánea por código QR con respaldo inalterable de origen y sanidad, reduciendo horas de control documental y protegiendo el cupo exportador.',
    icon: TrendingUp,
  },
  {
    badge: 'Validación en Origen',
    title: 'Veterinarios, SENASA y Compradores',
    pain: 'Dolor: certificados en papel dispersos o planillas editables que dificultan auditar actos sanitarios y movimientos reales.',
    proposal:
      'Circuito de triple respaldo verificable (productor, veterinario matriculado y auditor), con trazabilidad auditable sin fricción operativa.',
    icon: FileCheck2,
  },
];

const COMPARISON_ROWS = [
  {
    criterion: 'Adopción en el sector',
    paper: 'Fragmentado y manual en cuadernos o Excel',
    visec: `Baja (~${MARKET_BENCHMARKS.visecRegisteredProducers} ganaderos inscriptos a mediados de 2026)`,
    pypore: 'Adopción voluntaria: gratis y útil para el productor en campo',
  },
  {
    criterion: 'Privacidad y secreto fiscal',
    paper: 'Sin respaldo verificable ante compradores',
    visec: 'Base centralizada sin revocación clara; exige datos de secreto fiscal no pedidos por la UE',
    pypore: 'Control total del establecimiento; comparte solo lo exigido por la operación',
  },
  {
    criterion: 'Operación sin conectividad',
    paper: 'Obliga a doble carga posterior en oficina',
    visec: 'Dependiente de carga web y burocracia administrativa',
    pypore: 'Funciona sin señal en el corral y genera constancia lista para imprimir',
  },
  {
    criterion: 'Auditoría de exportación (EUDR)',
    paper: 'Lenta y fácil de objetar en inspecciones',
    visec: `Aprobada por ${MARKET_BENCHMARKS.visecResolution}, pero frenada por rechazo del productor`,
    pypore: 'Verificación instantánea por QR con sello inalterable de origen y sanidad',
  },
];

const CAPITAL_METRICS = [
  {
    metric: `$${BUSINESS_PRICING.producerPriceUsd} USD`,
    label: 'Productores Ganaderos',
    detail: 'Entrada sin fricción para captar volumen de origen y reemplazar papel y Excel.',
    icon: Users,
  },
  {
    metric: `$${BUSINESS_PRICING.b2bMonthlyLicenseUsd}/mes + $${BUSINESS_PRICING.perCertifiedAnimalUsd.toFixed(2)}`,
    label: 'Modelo B2B Frigoríficos',
    detail: 'Licencia mensual por planta más tarifa variable por animal certificado.',
    icon: DollarSign,
  },
  {
    metric: `< $${BUSINESS_PRICING.networkCostPerAnimalMaxUsd} USD`,
    label: 'Costo de Certificación por Cabeza',
    detail: `Sellado de auditoría desde ~$${formatUsd(BUSINESS_PRICING.sealUnitCostUsd)} USD por registro, con margen bruto superior al 95%.`,
    icon: BarChart3,
  },
  {
    metric: CLIENT_ROI_ESTIMATE.costShareOfContainerPercent,
    label: `ROI: $${formatUsd(CLIENT_ROI_ESTIMATE.certificationCostPerContainerUsd)} vs. $${formatUsd(CLIENT_ROI_ESTIMATE.exportContainerValueUsd)} USD`,
    detail: `Certificar ${CLIENT_ROI_ESTIMATE.headsPerExportContainer} cabezas cuesta apenas ${CLIENT_ROI_ESTIMATE.costShareOfContainerPercent} del valor de un contenedor exportado para evitar rechazos EUDR.`,
    icon: TrendingUp,
  },
];

const DATA_PROTECTION_LAYERS = [
  {
    layer: 'Capa Operativa Privada',
    title: 'Base Privada del Establecimiento',
    description:
      'Resguarda la operación diaria del campo, métricas productivas privadas, registro sin conexión en el corral y permisos de acceso por rol sin exponer secretos comerciales ni fiscales.',
    icon: Database,
  },
  {
    layer: 'Respaldo Público de Auditoría',
    title: 'Sello Inalterable de Verificación',
    description:
      'Emite comprobantes criptográficos y marca de tiempo verificable para cada hito sanitario o traslado, permitiendo auditar vía QR que ningún documento fue adulterado.',
    icon: ShieldCheck,
  },
];

const ROADMAP_12M = [
  {
    quarter: 'Q1 · Meses 1–3',
    window: `${MARKET_BENCHMARKS.eudrLaunchWindow} – Feb 2027`,
    title: 'Piloto en Corrientes & Operación Sin Señal',
    deliverables:
      'Estabilización productiva, experiencia simplificada en campo, registro sin conectividad con sincronización automática y piloto activo en establecimientos y veterinarias de Corrientes.',
    milestone: 'Establecimientos reales operando sin fricción en campo.',
  },
  {
    quarter: 'Q2 · Meses 4–6',
    window: 'Mar – May 2027',
    title: 'Firma Veterinaria & Primeros Acuerdos B2B',
    deliverables:
      'Flujos de certificación para veterinarios matriculados, estandarización de caravana/RENSPA/actas y primeros acuerdos piloto con frigoríficos y exportadores.',
    milestone: '1 a 2 pilotos comerciales avanzados con plantas exportadoras.',
  },
  {
    quarter: 'Q3 · Meses 7–9',
    window: 'Jun – Ago 2027',
    title: 'Primera Facturación B2B & Escalamiento',
    deliverables:
      'Cobro de los primeros lotes certificados bajo el esquema B2B e incorporación gradual de lectura electrónica e integración operativa según retorno medido.',
    milestone: 'Primeros lotes comerciales facturados en producción.',
  },
  {
    quarter: 'Q4 · Meses 10–12',
    window: 'Sep – Nov 2027',
    title: 'Consolidación & Cartera Recurrente',
    deliverables:
      'Reportes automatizados de cumplimiento EUDR, proceso repetible de alta de clientes B2B y optimización de margen bruto por cabeza certificada.',
    milestone: 'Cartera recurrente de clientes B2B y margen positivo validado.',
  },
];

const META_PILLARS = [
  {
    step: '01',
    title: 'Triple Firma Verificable',
    description:
      'El productor declara el hecho, el veterinario matriculado certifica la sanidad y el organismo valida, deslindando responsabilidades sobre datos firmados.',
    icon: FileCheck2,
  },
  {
    step: '02',
    title: 'Privacidad Comercial Selectiva',
    description:
      'El establecimiento decide con un interruptor qué datos privados resguardar y qué evidencias sanitarias compartir con terceros.',
    icon: ShieldHalf,
  },
  {
    step: '03',
    title: 'Auditoría Instantánea por QR',
    description:
      'Frigoríficos, compradores y controles en ruta verifican el lote en segundos escaneando un código con respaldo inalterable.',
    icon: QrCode,
  },
];

const CORE_VALUES = [
  {
    title: 'Propiedad Comercial de Datos',
    description:
      'Cada establecimiento controla qué información comercial y productiva comparte con terceros.',
    icon: LockKeyhole,
  },
  {
    title: 'Auditoría Matemática',
    description:
      'Cada evento sanitario y movimiento se sella con firmas digitales y consenso inmutable.',
    icon: BadgeCheck,
  },
  {
    title: 'Operación Offline en Campo',
    description:
      'Diseñado para operar sin conectividad en el corral y sincronizar automáticamente al recuperar señal.',
    icon: WifiOff,
  },
  {
    title: 'Escalabilidad B2B2C',
    description:
      'Modelo de negocio alineado con productores, veterinarios, consignatarias y frigoríficos exportadores.',
    icon: Sparkles,
  },
];

interface TeamMember {
  name: string;
  role: string;
  badge: string;
  description: string;
  linkedinUrl?: string;
}

const CEO_LEADER = {
  name: 'Jeremías Ezequiel González',
  role: 'CEO & Fundador',
  badge: 'FaCENA · UNNE',
  description:
    'Lidera la visión estratégica, arquitectura de producto y alianzas comerciales de Pyporé. Analista Programador Universitario finalizando Lic. en Sistemas de Información (UNNE), con trayectoria liderando equipos de software y soluciones móviles y empresariales.',
  linkedinUrl: BUSINESS_CONTACT.founderLinkedIn,
  photoPath: '/images/ceo-jeremias.jpeg',
};

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Belén García Moyanesi',
    role: 'Gestión de Proyectos y Procesos',
    badge: 'UTN FRRe · ICCTI',
    description:
      'Estudiante avanzada de Ingeniería en Sistemas (UTN FRRe), Project Manager en ICCTI y Coach Ontológico organizacional. Experiencia en análisis funcional y coordinación de equipos.',
    linkedinUrl: 'https://www.linkedin.com/in/belenmoyanesi',
  },
  {
    name: 'Facundo Matías Cubells Romero',
    role: 'Automatización Comercial e IA',
    badge: 'UTN FRRe · ClickArg',
    description:
      'Formación en Ingeniería en Sistemas (UTN FRRe), fundador de ClickArg y voluntario en IEEE y Rotary. Especialista en optimización de flujos comerciales y escalamiento operativo.',
    linkedinUrl: 'https://www.linkedin.com/in/facundo-cubells',
  },
  {
    name: 'Luciana Belén Canteros',
    role: 'Ciencia de Datos y Analítica',
    badge: 'FaCENA · UNNE',
    description:
      'Analista Programadora Universitaria y Diplomada en Ciencia de Datos (UNNE). Data Scientist en SEGEM enfocada en análisis aplicado y automatización documental.',
    linkedinUrl: 'https://www.linkedin.com/in/luciana-belen-canteros-729513318',
  },
  {
    name: 'Facundo Nicolás González',
    role: 'Ingeniería de Datos y Visión Computacional',
    badge: 'FaCENA · UNNE',
    description:
      'Estudiante avanzado de Lic. en Sistemas (FaCENA - UNNE). Desarrollo de servicios backend, bases de datos y automatización inteligente para procesos productivos.',
    linkedinUrl: 'https://www.linkedin.com/in/facundo-n-gonzalez',
  },
  {
    name: 'Diego Cristóbal Escalante',
    role: 'Soporte Operativo en Campo',
    badge: 'Soporte',
    description:
      'Asistencia operativa, implementación en establecimientos y acompañamiento continuo a productores y usuarios de la plataforma.',
  },
];

function TickCounterArtwork() {
  return (
    <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="tickBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#022c22" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#tickBg)" />
      <g stroke="#10b981" strokeOpacity="0.18" strokeWidth="1">
        <line x1="0" y1="45" x2="400" y2="45" />
        <line x1="0" y1="90" x2="400" y2="90" />
        <line x1="0" y1="135" x2="400" y2="135" />
        <line x1="0" y1="180" x2="400" y2="180" />
        <line x1="80" y1="0" x2="80" y2="225" />
        <line x1="160" y1="0" x2="160" y2="225" />
        <line x1="240" y1="0" x2="240" y2="225" />
        <line x1="320" y1="0" x2="320" y2="225" />
      </g>
      <circle cx="200" cy="112" r="76" fill="#022c22" fillOpacity="0.7" stroke="#34d399" strokeOpacity="0.45" strokeWidth="2" />
      <circle cx="200" cy="112" r="56" stroke="#10b981" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.5" />
      <ellipse cx="176" cy="96" rx="11" ry="8" transform="rotate(-18 176 96)" fill="#fbbf24" fillOpacity="0.85" />
      <ellipse cx="218" cy="92" rx="10" ry="7" transform="rotate(24 218 92)" fill="#fbbf24" fillOpacity="0.85" />
      <ellipse cx="195" cy="128" rx="12" ry="8" transform="rotate(8 195 128)" fill="#fbbf24" fillOpacity="0.85" />
      <ellipse cx="228" cy="126" rx="9" ry="7" transform="rotate(-28 228 126)" fill="#fbbf24" fillOpacity="0.85" />
      <rect x="158" y="80" width="36" height="32" rx="4" stroke="#34d399" strokeWidth="2" fill="none" />
      <rect x="202" y="76" width="32" height="30" rx="4" stroke="#34d399" strokeWidth="2" fill="none" />
      <rect x="177" y="114" width="36" height="28" rx="4" stroke="#34d399" strokeWidth="2" fill="none" />
      <rect x="213" y="112" width="30" height="28" rx="4" stroke="#34d399" strokeWidth="2" fill="none" />
      <rect x="22" y="20" width="142" height="26" rx="6" fill="#064e3b" stroke="#34d399" strokeOpacity="0.45" />
      <text x="34" y="37" fill="#a7f3d0" fontSize="10" fontFamily="monospace" fontWeight="bold">
        CONTEO IA · AÑO CERO
      </text>
      <rect x="254" y="178" width="124" height="26" rx="6" fill="#022c22" stroke="#fbbf24" strokeOpacity="0.55" />
      <text x="266" y="195" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
        HUEVOS: 4 DETECTADOS
      </text>
    </svg>
  );
}

const HISTORY_MILESTONES = [
  {
    period: 'Año Cero · Origen Sanitario',
    title: 'Automatización del Conteo de Huevos de Garrapata',
    description:
      'Resolución tecnológica de problemas sanitarios concretos en el campo correntino para proteger la sanidad y el rendimiento del rodeo.',
    badge: 'Sanidad & Productividad',
    artwork: 'tick',
  },
  {
    period: 'Actualidad · NEA TECH 2026',
    title: '1° Puesto Track Internacional de Hedera',
    description:
      'Reconocimiento a la arquitectura de Pasaporte Digital Ganadero con control de datos comerciales y sellado inmutable para auditoría internacional.',
    badge: '1° Premio · Validación de Mercado',
    artwork: 'award',
  },
] as const;

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-emerald-950 text-stone-100 flex flex-col selection:bg-emerald-500 selection:text-emerald-950">
      <header className="sticky top-0 z-40 border-b border-emerald-800/80 bg-emerald-950/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="group flex items-center gap-2.5">
              <PyporeLogo
                size={38}
                className="shrink-0 shadow-md transition group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-white">
                  Pyporé{' '}
                  <span className="font-normal text-emerald-300/80">(Huella Propia)</span>
                </span>
              </div>
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/30">
              <Award size={12} className="shrink-0 text-amber-400" />
              1° Puesto Track Hedera — Ideathon NEA TECH 2026
            </span>
          </div>

          <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-widest text-emerald-200/80 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Link
            href="/demo"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-500"
          >
            <span>Probar Demo en Vivo</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <nav
          aria-label="Secciones de la página"
          className="flex xl:hidden items-center gap-2 overflow-x-auto border-t border-emerald-900/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-200/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 rounded-lg bg-emerald-900/50 px-3 py-1 transition hover:bg-emerald-800 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-emerald-900/80 py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-emerald-600/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-300 ring-1 ring-emerald-500/40">
                  <ShieldCheck size={14} />
                  <span>Trazabilidad Bovina de Exportación · Cumplimiento EUDR</span>
                </div>

                <h1 className="text-[clamp(1.85rem,1.2rem+2.5vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-white">
                  Trazabilidad ganadera inalterable: del campo argentino a los mercados de
                  exportación más exigentes.
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
                  Eliminamos el papel y las planillas de Excel con un Pasaporte Digital Bovino
                  gratuito para el productor y auditable en segundos por frigoríficos y compradores
                  europeos ({MARKET_BENCHMARKS.eudrRegulationCode}), sin exponer el secreto fiscal
                  del establecimiento.
                </p>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <Link
                    href="/demo"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-500"
                  >
                    <span>Probar Demo Interactiva</span>
                    <ArrowRight size={16} />
                  </Link>

                  <PilotContactModal
                    buttonLabel="Solicitar Piloto / Contacto Inversores"
                    topic="Piloto Comercial / Inversión"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/60 bg-amber-500/15 px-5 py-3.5 text-sm font-bold text-amber-300 transition hover:border-amber-300 hover:bg-amber-500/25 hover:text-white"
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-emerald-800 bg-emerald-900/35 p-5 shadow-2xl ring-1 ring-white/5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-300 ring-1 ring-amber-400/40">
                        <ShieldCheck size={12} />
                        Pasaporte Digital Bovino
                      </span>
                      <p className="mt-3 text-[10px] uppercase tracking-widest text-emerald-300/70">
                        Caravana Electrónica · Bovino
                      </p>
                      <p className="font-mono text-2xl font-bold tracking-tight text-white">
                        AR-05-8842-A
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-center gap-1 rounded-xl bg-white p-2.5 text-emerald-950 shadow">
                      <QrCode size={52} strokeWidth={1.5} />
                      <span className="flex items-center gap-0.5 font-mono text-[9px] font-semibold">
                        <Nfc size={10} />
                        RFID
                      </span>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-800/80 pt-3.5 text-xs">
                    <div>
                      <dt className="text-[10px] uppercase tracking-widest text-emerald-300/70">
                        RENSPA
                      </dt>
                      <dd className="font-mono font-semibold text-white">04.022.0.01234/00</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-widest text-emerald-300/70">
                        Especie / Raza
                      </dt>
                      <dd className="font-semibold text-white">Bovino Braford</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-widest text-emerald-300/70">
                        Estatus EUDR
                      </dt>
                      <dd className="font-mono font-semibold text-emerald-300">
                        Apto Exportación UE
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-widest text-emerald-300/70">
                        Origen
                      </dt>
                      <dd className="flex items-center gap-1 font-semibold text-white">
                        <MapPin size={12} className="shrink-0 text-emerald-400" />
                        Mercedes, Corrientes
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-800/90 bg-emerald-950/80 px-3.5 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                      <BadgeCheck size={14} />
                      Respaldo Inalterable Verificado
                    </span>
                    <Link
                      href="/demo"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-amber-400 hover:underline"
                    >
                      Abrir simulador en vivo
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="negocio"
          className="border-b border-emerald-900/80 bg-emerald-950 py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300 ring-1 ring-amber-400/30">
                <TrendingUp size={13} />
                Modelo B2B2C · Propuesta de Valor por Actor
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                El productor entra gratis; el frigorífico y exportador pagan por certificar y
                reducir riesgos
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                Resolvemos la fragmentación entre el campo, la sanidad veterinaria y la exportación
                conectando cada etapa en un único flujo auditable.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {ACTOR_VALUE_CARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex flex-col justify-between rounded-2xl border border-emerald-800 bg-emerald-900/35 p-6 shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/25 text-emerald-300 ring-1 ring-emerald-500/40">
                          <Icon size={20} />
                        </span>
                        <span className="rounded-full bg-emerald-950 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-300 ring-1 ring-emerald-800">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-amber-200/85">
                        {item.pain}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-emerald-100/85 sm:text-sm">
                        {item.proposal}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="comparativa" className="bg-stone-100 py-16 text-stone-900 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-800 ring-1 ring-amber-500/30">
                <ShieldAlert size={13} />
                Ventaja Competitiva Real
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                Diseñado para que el productor quiera usarlo antes de verse obligado
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
                Eliminamos el trabajo en papel y Excel sin caer en el rechazo que sufren las
                plataformas centralizadas como VISEC Carne, donde la desconfianza sobre el secreto
                fiscal frenó la adopción a ~{MARKET_BENCHMARKS.visecRegisteredProducers} ganaderos en
                todo el país.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-emerald-950 text-white">
                    <th className="p-4 font-bold">Criterio Operativo</th>
                    <th className="p-4 font-semibold text-stone-300">Papel y Excel</th>
                    <th className="p-4 font-semibold text-amber-300">
                      Plataforma Centralizada (VISEC Carne)
                    </th>
                    <th className="p-4 font-bold text-emerald-300">Pyporé</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion} className="align-top">
                      <td className="p-4 font-bold text-emerald-950">{row.criterion}</td>
                      <td className="p-4 text-stone-600">
                        <span className="inline-flex items-start gap-1.5">
                          <XCircle size={15} className="mt-0.5 shrink-0 text-stone-400" />
                          <span>{row.paper}</span>
                        </span>
                      </td>
                      <td className="p-4 text-stone-700">
                        <span className="inline-flex items-start gap-1.5">
                          <ShieldAlert size={15} className="mt-0.5 shrink-0 text-amber-600" />
                          <span>{row.visec}</span>
                        </span>
                      </td>
                      <td className="bg-emerald-50/70 p-4 font-semibold text-emerald-950">
                        <span className="inline-flex items-start gap-1.5">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{row.pypore}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section
          id="inversion"
          className="border-y border-emerald-900/80 bg-emerald-950 py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
            <div className="rounded-2xl border border-amber-400/40 bg-emerald-900/25 p-6 shadow-2xl sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-emerald-800/80 pb-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/25 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300 ring-1 ring-emerald-500/40">
                    <DollarSign size={13} />
                    Facturación, Pricing &amp; ROI del Cliente
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Economía unitaria diseñada para escalar sobre {MARKET_BENCHMARKS.argentinaCattleStock}{' '}
                    cabezas bovinas
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                    Licencia B2B mensual para frigoríficos/exportadores más tarifa por animal
                    certificado, protegiendo contenedores de alto valor con un costo marginal
                    mínimo.
                  </p>
                </div>

                <Link
                  href="/demo"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold text-emerald-950 shadow-lg transition hover:bg-amber-400"
                >
                  <span>Auditar Producto en Vivo</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {CAPITAL_METRICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-emerald-800/90 bg-emerald-950/75 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xl font-bold text-amber-400">
                          {item.metric}
                        </span>
                        <Icon size={18} className="text-emerald-400" />
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-white">{item.label}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/75">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-emerald-700/70 bg-emerald-950/80 p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                      Referencia Ilustrativa de Facturación (Supuesto de Trabajo)
                    </span>
                    <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
                      Escenario base con {ILLUSTRATIVE_PROJECTION.meatpackersCount} frigoríficos y{' '}
                      {formatUsd(ILLUSTRATIVE_PROJECTION.monthlyCertifiedHeads)} cabezas/mes
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-100/80 sm:text-sm">
                      {ILLUSTRATIVE_PROJECTION.meatpackersCount} licencias B2B ($
                      {formatUsd(ILLUSTRATIVE_PROJECTION.fixedMonthlyRevenueUsd)} USD fijos) +{' '}
                      {formatUsd(ILLUSTRATIVE_PROJECTION.monthlyCertifiedHeads)} animales
                      certificados ($
                      {formatUsd(ILLUSTRATIVE_PROJECTION.variableMonthlyRevenueUsd)} USD variables),
                      manteniendo costos fijos austeros hasta validar recurrencia.
                    </p>
                  </div>
                  <div className="shrink-0 rounded-xl border border-amber-400/40 bg-amber-500/15 px-5 py-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                      Facturación Bruta Mensual
                    </p>
                    <p className="font-mono text-2xl font-bold text-white">
                      ${formatUsd(ILLUSTRATIVE_PROJECTION.grossMonthlyRevenueUsd)} USD
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-5 border-t border-emerald-800/80 pt-6 md:grid-cols-2">
                {DATA_PROTECTION_LAYERS.map((arch) => {
                  const Icon = arch.icon;
                  return (
                    <div
                      key={arch.title}
                      className="flex items-start gap-4 rounded-xl border border-emerald-700/60 bg-emerald-950/60 p-5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/20 text-emerald-300 ring-1 ring-emerald-500/40">
                        <Icon size={20} />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                          {arch.layer}
                        </span>
                        <h4 className="mt-1 text-sm font-bold text-white">{arch.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">
                          {arch.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="plan" className="bg-stone-100 py-16 text-stone-900 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                <Calendar size={13} />
                Plan de Ejecución Comercial · 12 Meses
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                Hoja de Ruta de Piloto en Corrientes a Facturación Recurrente B2B
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Priorizamos primero la adopción real en campo y la validación con frigoríficos antes
                de sumar integraciones pesadas.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {ROADMAP_12M.map((item) => (
                  <article
                    key={item.quarter}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-emerald-700">
                          {item.quarter}
                        </span>
                        <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600">
                          {item.window}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-bold text-emerald-950">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600">
                        {item.deliverables}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-stone-100 pt-3 text-[11px] font-semibold text-emerald-800">
                      Hito: {item.milestone}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <article
                id="problema"
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-700 ring-1 ring-amber-500/30">
                    <ShieldAlert size={13} />
                    Problema de Mercado
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-emerald-950">
                    El Problema
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                    Desde diciembre de 2026 la Unión Europea exige demostrar origen y trazabilidad
                    inalterable para evitar frenos a la compra de carne, sumado a la identificación
                    electrónica obligatoria en Argentina. Hoy los registros siguen dispersos en
                    papeles y planillas editables, mientras las plataformas centralizadas sufren
                    rechazo porque obligan al productor a ceder datos fiscales privados.
                  </p>
                </div>
                <div className="mt-6 border-t border-stone-100 pt-4 font-mono text-xs text-stone-500">
                  Exigencia EUDR + Trazabilidad Electrónica Nacional
                </div>
              </article>

              <article
                id="objetivo"
                className="flex flex-col justify-between rounded-2xl border border-emerald-800 bg-emerald-950 p-6 text-white shadow-lg sm:p-8"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/25 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300 ring-1 ring-emerald-500/40">
                    <Target size={13} />
                    Propósito Operativo
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-white">
                    Nuestro Objetivo
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                    Que desde el productor ganadero sin señal en el campo hasta el frigorífico
                    exportador puedan registrar y verificar eventos sanitarios sin fricción,
                    generando además la documentación lista para imprimir para eliminar el doble
                    trabajo administrativo.
                  </p>
                </div>
                <div className="mt-6 border-t border-emerald-800/80 pt-4 font-mono text-xs text-emerald-300/80">
                  Cero fricción operativa · Sin doble carga administrativa
                </div>
              </article>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                  <BadgeCheck size={13} />
                  Estándar Operativo
                </span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                  Tres Pilares de Certificación
                </h2>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {META_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.step}
                      className="rounded-xl border border-stone-200 bg-stone-50 p-5 transition hover:border-emerald-600/50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-300">
                          <Icon size={20} />
                        </span>
                        <span className="font-mono text-xs font-bold text-emerald-700">
                          PILAR {pillar.step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-emerald-950">{pillar.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id="historia"
          className="border-y border-emerald-900/80 bg-emerald-950 py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-2xl border border-emerald-800 bg-emerald-900/30 p-6 shadow-xl sm:p-10">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-amber-300 ring-1 ring-amber-400/30">
                  <History size={13} />
                  Trayectoria en el Sector
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Nuestra Historia
                </h2>
                <p className="mt-4 text-base leading-relaxed text-emerald-100/90 sm:text-lg">
                  Pyporé nació aplicando tecnología a problemas concretos del sector ganadero en
                  Corrientes: desde el conteo automatizado de huevos de garrapata para proteger la
                  sanidad del rodeo hasta consolidarse como plataforma de trazabilidad comercial
                  premiada con el 1° Puesto en el Track Internacional de Hedera en NEA TECH 2026.
                </p>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {HISTORY_MILESTONES.map((milestone) => (
                  <article
                    key={milestone.period}
                    className="flex flex-col overflow-hidden rounded-2xl border border-emerald-800/90 bg-emerald-950/70 shadow-lg"
                  >
                    <div className="aspect-video w-full overflow-hidden border-b border-emerald-800/80 bg-emerald-950">
                      {milestone.artwork === 'tick' ? (
                        <TickCounterArtwork />
                      ) : (
                        <Image
                          src="/images/hito-premio-hedera.jpg"
                          alt="Premiación 1° Puesto Track Hedera en NEA TECH 2026 - Pyporé"
                          width={1024}
                          height={768}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                            {milestone.period}
                          </span>
                          <span className="rounded-full bg-emerald-600/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                            {milestone.badge}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-lg font-bold text-white">{milestone.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-emerald-100/80 sm:text-sm">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="valores" className="bg-stone-100 py-16 text-stone-900 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                <ShieldCheck size={13} />
                Principios de Negocio
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                Pilares Operativos y Comerciales
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-emerald-600/50"
                  >
                    <div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-300">
                        <Icon size={20} />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-emerald-950">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="equipo" className="bg-emerald-950 py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-emerald-300 ring-1 ring-emerald-500/40">
                <Users size={13} />
                Dirección &amp; Equipo de Ejecución
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Quiénes Somos
              </h2>
              <p className="mt-2 text-xs text-emerald-200/75 sm:text-sm">
                Conducción ejecutiva al frente y equipo técnico multidisciplinario del NEA.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <article className="flex flex-col justify-between gap-6 rounded-2xl border border-amber-400/50 bg-emerald-900/45 p-6 shadow-xl sm:flex-row sm:items-center lg:col-span-7">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-400/60 shadow-lg sm:h-32 sm:w-32">
                  <Image
                    src={CEO_LEADER.photoPath}
                    alt="Jeremías Ezequiel González - CEO y Fundador de Pyporé"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/40">
                      {CEO_LEADER.role}
                    </span>
                    <span className="rounded-full bg-emerald-950 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-800">
                      {CEO_LEADER.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">{CEO_LEADER.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/85 sm:text-sm">
                    {CEO_LEADER.description}
                  </p>
                  <div className="mt-4">
                    <a
                      href={CEO_LEADER.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition hover:text-white"
                    >
                      <span>Perfil de LinkedIn</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-emerald-700/80 bg-emerald-900/25 p-6 shadow-lg lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/25 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-500/40">
                    Alianzas &amp; Capital
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    Pilotos Comerciales e Inversores Estratégicos
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                    Buscamos frigoríficos exportadores, establecimientos de Corrientes y socios
                    estratégicos interesados en escalar el piloto comercial de Q1.
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <PilotContactModal
                    buttonLabel="Agendar Reunión / Contacto Directo"
                    topic="Reunión Comercial / Inversión"
                    iconSize={14}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-emerald-950 shadow transition hover:bg-amber-400"
                  />
                </div>
              </article>
            </div>

            <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.name}
                  className="flex w-72 shrink-0 snap-start flex-col justify-between rounded-2xl border border-emerald-800 bg-emerald-900/35 p-5 shadow-lg sm:w-80"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/25 text-emerald-300 ring-1 ring-emerald-500/40">
                        <UserCheck size={20} />
                      </span>
                      <span className="rounded-full bg-emerald-950 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-800">
                        {member.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{member.name}</h3>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-emerald-100/80 sm:text-sm">
                      {member.description}
                    </p>
                  </div>

                  {member.linkedinUrl && (
                    <div className="mt-4 border-t border-emerald-800/70 pt-3">
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 transition hover:text-white"
                      >
                        <span>Perfil de LinkedIn</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  )}
                </article>
              ))}

              <article className="flex w-72 shrink-0 snap-start flex-col justify-between rounded-2xl border-2 border-dashed border-amber-400/60 bg-emerald-900/20 p-5 shadow-lg transition hover:border-amber-400 hover:bg-emerald-900/40 sm:w-80">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40">
                      <Plus size={22} />
                    </span>
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/30">
                      Próximamente
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    + Próximamente · Aliados del Agro
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/85 sm:text-sm">
                    Sumamos veterinarios matriculados, consignatarias y establecimientos para ampliar
                    el despliegue comercial en el NEA.
                  </p>
                </div>

                <div className="mt-4 pt-2">
                  <PilotContactModal
                    buttonLabel="Sumar Establecimiento"
                    topic="Sumar Establecimiento al Piloto Q1"
                    iconSize={13}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-emerald-950 shadow transition hover:bg-amber-400"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-900 bg-emerald-950 py-10 text-emerald-200/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <PyporeLogo size={26} className="shrink-0" />
            <p className="text-center text-xs font-medium sm:text-left">
              Desarrollado en Corrientes, Argentina — Pyporé (Huella Propia) 2026
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900/60 px-3.5 py-2 text-emerald-200 transition hover:bg-emerald-800 hover:text-white"
            >
              <span>Ir a la Demo (/demo)</span>
              <ArrowRight size={13} />
            </Link>

            <Link
              href="/ruta"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-800 px-3.5 py-2 text-emerald-200 transition hover:border-emerald-600 hover:text-white"
            >
              <span>Hoja de Ruta Logística (/ruta)</span>
              <ArrowRight size={13} />
            </Link>

            <PilotContactModal
              buttonLabel="Contacto Inversores y Pilotos"
              topic="Contacto Inversores y Pilotos"
              iconSize={13}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 px-3.5 py-2 text-amber-300 transition hover:border-amber-300 hover:text-white"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
