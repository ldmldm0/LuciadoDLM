"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { IndustryKey } from "@/types/schema";
import ProfileAvatar from "@/components/ProfileAvatar";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe,
  Home,
  MessageSquare,
  PhoneCall,
  Quote,
  Scale,
  Scissors,
  Send,
  Sliders,
  Sparkles,
  Star,
  Stethoscope,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";

interface IndustryCardItem {
  id: string;
  demoKey?: IndustryKey;
  title: string;
  businessExample: string;
  description: string;
  highlightMetric: string;
  icon: React.ComponentType<{ className?: string }>;
  automations: string[];
  isCustom?: boolean;
}

const INDUSTRY_CARDS: IndustryCardItem[] = [
  {
    id: "clinicas",
    demoKey: "clinica",
    title: "Clínicas Médicas",
    businessExample: "Clínica Dental Sonrisa",
    description:
      "Agenda citas médicas 24/7 por WhatsApp y voz, organiza tus consultorios por especialidad y deriva urgencias al instante.",
    highlightMetric: "+68% citas confirmadas sin espera",
    icon: Stethoscope,
    automations: [
      "Control visual de 8 consultorios y especialidades",
      "Recordatorios 24h con ubicación GPS",
      "Detección de urgencias post-operatorias",
    ],
  },
  {
    id: "restaurantes",
    demoKey: "restaurante",
    title: "Restaurantes",
    businessExample: "Restaurante La Brasa",
    description:
      "Confirma mesas por horario y capacidad de sillas en horas pico sin perder llamadas, comparte carta digital y protege mesas de respaldo.",
    highlightMetric: "0 llamadas perdidas en horario pico",
    icon: UtensilsCrossed,
    automations: [
      "Control visual de mesas y bloqueo horario",
      "Regla de mesas de respaldo Walk-in",
      "Derivación de eventos privados (+15 pax)",
    ],
  },
  {
    id: "abogados",
    demoKey: "abogados",
    title: "Despachos de Abogados",
    businessExample: "Salazar & Asociados",
    description:
      "Filtra casos legales 24/7, agenda consultas pagadas por especialidad y organiza las citas de todo tu equipo de abogados.",
    highlightMetric: "Casos filtrados y consultas pagadas al instante",
    icon: Scale,
    automations: [
      "Clasificación por Laboral, Familiar, Penal, Civil y Mercantil",
      "Agenda individual para cada abogado titular",
      "Consultas pagadas presenciales o por videollamada",
    ],
  },
  {
    id: "barberias",
    demoKey: "barberia",
    title: "Barberías y Estética",
    businessExample: "Barbería Estilo Urbano",
    description:
      "Llena cada silla asignando turnos por barbero o estilista mientras tu equipo atiende clientes sin soltar las herramientas.",
    highlightMetric: "81% ocupación semanal automatizada",
    icon: Scissors,
    automations: [
      "Agenda visual de 5 barberos por silla",
      "Reagendamiento en 1 mensaje",
      "Recordatorios anti inasistencias",
    ],
  },
  {
    id: "inmobiliarias",
    demoKey: "inmobiliaria",
    title: "Inmobiliarias",
    businessExample: "Inmobiliaria Horizonte",
    description:
      "Responde prospectos de anuncios en segundos, pre-califica presupuesto, controla interesados por propiedad y agenda visitas con asesor.",
    highlightMetric: "3.4× más visitas calificadas",
    icon: Home,
    automations: [
      "Control de edificios, interesados y visitas hoy",
      "Asignación opcional de asesor inmobiliario",
      "Envío inmediato de fichas PDF y planos",
    ],
  },
  {
    id: "b2b",
    demoKey: "inmobiliaria",
    title: "Empresas B2B y Sitios Web",
    businessExample: "Soluciones Empresariales",
    description:
      "Califica prospectos corporativos 24/7 e incluye Rediseño y Modernización de Sitios Web con Asistente IA Integrado para convertir más visitas en reuniones.",
    highlightMetric: "Sitio web moderno + Asistente IA integrado",
    icon: Briefcase,
    automations: [
      "Rediseño y Modernización de Sitios Web con Asistente IA Integrado",
      "Calificación automática y asignación por ejecutivo comercial",
      "Panel multi-usuario con roles y sincronización en tiempo real",
    ],
  },
  {
    id: "personalizado",
    title: "Personalizado / A tu medida",
    businessExample: "Proyecto Dedicado",
    description:
      "Lo moldeamos y adaptamos 100% a las reglas, horarios y procesos exclusivos de tu negocio.",
    highlightMetric: "Implementación llave en mano para cualquier industria",
    icon: Sliders,
    isCustom: true,
    automations: [
      "Flujo conversacional diseñado a medida",
      "Integraciones personalizadas con tu sistema y sitio web",
      "Acompañamiento dedicado de implementación",
    ],
  },
];

interface TestimonialItem {
  id: string;
  avatarId: string;
  name: string;
  role: string;
  company: string;
  industryTag: string;
  quote: string;
  metric: string;
}

const REAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-clinica",
    avatarId: "adv-valeria",
    name: "Dra. Valeria Morales",
    role: "Directora Médica",
    company: "Clínica Dental Sonrisa",
    industryTag: "Clínica Médica",
    quote:
      "Antes perdíamos más de diez pacientes a la semana por no alcanzar a responder WhatsApp y llamadas entre consultas. Hoy nuestra asistente agenda limpiezas y valoraciones en segundos, incluso de madrugada, y el equipo solo atiende urgencias reales.",
    metric: "+68% citas confirmadas al mes",
  },
  {
    id: "test-abogados",
    avatarId: "law-1",
    name: "Lic. Ricardo Salazar",
    role: "Socio Director",
    company: "Salazar & Asociados",
    industryTag: "Despacho Jurídico",
    quote:
      "El filtro automático nos ahorró horas de entrevistas sin calificación. Ahora cada consulta llega clasificada por materia laboral, familiar o mercantil, con el pago confirmado y asignada directo al calendario del abogado especialista.",
    metric: "3× más consultas pagadas por semana",
  },
  {
    id: "test-inmobiliaria",
    avatarId: "adv-sofia",
    name: "Sofía Ruiz",
    role: "Gerente Comercial",
    company: "Inmobiliaria Horizonte",
    industryTag: "Inmobiliaria",
    quote:
      "Cuando un comprador pregunta por un departamento desde un anuncio, recibe planos, ficha y horarios de visita en menos de 15 segundos. Nuestros asesores ya solo se enfocan en cerrar operaciones con clientes realmente calificados.",
    metric: "3.4× más visitas calificadas",
  },
];

const RUBRO_SELECT_OPTIONS = [
  "Clínicas Médicas",
  "Restaurantes",
  "Despachos de Abogados",
  "Barberías y Estética",
  "Inmobiliarias",
  "Empresas B2B y Sitios Web",
  "Personalizado / A tu medida",
];

const PLAN_SELECT_OPTIONS = [
  "Plan Emprendedor ($99 USD/mes)",
  "Plan Negocio Pro ($150 USD/mes)",
  "Plan A Medida / Empresarial (Cotización personalizada)",
  "Aún por definir",
];

export default function LandingPage() {
  const router = useRouter();
  const { brandName, loginDemoSession, showToast, toastMessage } = useApp();

  const [selectedIndustryCard, setSelectedIndustryCard] =
    useState<string>("clinicas");

  // Unified Request Form Modal (used by all Rubros "Solicitar" + all 3 Plans)
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [reqFullName, setReqFullName] = useState("");
  const [reqBusinessName, setReqBusinessName] = useState("");
  const [reqRubro, setReqRubro] = useState("Clínicas Médicas");
  const [reqPlan, setReqPlan] = useState("Plan Negocio Pro ($150 USD/mes)");
  const [reqPhone, setReqPhone] = useState("");
  const [reqEmail, setReqEmail] = useState("");
  const [reqGoals, setReqGoals] = useState("");

  const handleLaunchDemo = (industry: IndustryKey = "clinica") => {
    loginDemoSession(industry);
    const tabByIndustry: Record<IndustryKey, string> = {
      clinica: "reservas_clinica",
      restaurante: "mesas",
      abogados: "abogados_consultas",
      inmobiliaria: "propiedades_visitas",
      barberia: "barberos_turnos",
    };
    router.push(`/dashboard?demo=${industry}&tab=${tabByIndustry[industry]}`);
  };

  const openRequestModal = (opts: { rubro?: string; plan?: string }) => {
    setReqRubro(opts.rubro || "Clínicas Médicas");
    setReqPlan(opts.plan || "Plan Negocio Pro ($150 USD/mes)");
    setRequestSubmitted(false);
    setRequestModalOpen(true);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSubmitted(true);
    showToast(
      `¡Solicitud recibida para ${reqBusinessName}! Te contactaremos pronto por WhatsApp y correo.`
    );
  };

  const resetAndCloseRequestModal = () => {
    setRequestModalOpen(false);
    setRequestSubmitted(false);
    setReqFullName("");
    setReqBusinessName("");
    setReqPhone("");
    setReqEmail("");
    setReqGoals("");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Public Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-[#0F172A] text-teal-400 flex items-center justify-center shadow-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 block leading-none">
                {brandName}
              </span>
              <span className="text-[11px] font-semibold text-[#0D9488]">
                Asistentes IA para Negocios
              </span>
            </div>
          </Link>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
            aria-label="Navegación Landing"
          >
            <a
              href="#soluciones"
              className="hover:text-[#0D9488] transition-colors"
            >
              Soluciones
            </a>
            <a
              href="#rubros"
              className="hover:text-[#0D9488] transition-colors"
            >
              Rubros
            </a>
            <a
              href="#testimonios"
              className="hover:text-[#0D9488] transition-colors"
            >
              Testimonios
            </a>
            <a
              href="#planes"
              className="hover:text-[#0D9488] transition-colors"
            >
              Planes
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              id="landing-login-btn"
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              Iniciar Sesión
            </Link>
            <button
              type="button"
              id="landing-try-demo-btn"
              onClick={() => handleLaunchDemo("clinica")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span>Probar Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION (Clean commercial copy, single main CTA) */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
              WhatsApp Oficial • Llamadas Telefónicas IA • Bandeja Integrada
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Asistentes de Inteligencia Artificial que atienden, agendan y venden 24/7 por tu negocio.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Centraliza <strong className="text-white">WhatsApp</strong>,{" "}
              <strong className="text-white">Llamadas Telefónicas con voz natural</strong> y una{" "}
              <strong className="text-white">Bandeja CRM integrada</strong> con sincronización automática en tiempo real con tu agenda y tu equipo.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                id="hero-demo-cta-btn"
                onClick={() => handleLaunchDemo("clinica")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm shadow-lg shadow-teal-950/30 transition-all cursor-pointer"
              >
                <span>Probar Demo Interactiva Ahora</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>1,000 chats de WhatsApp gratis/mes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>Toma Control Humano en 1 clic</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>Sincronización en tiempo real</span>
              </div>
            </div>
          </div>

          {/* Hero Interactive Preview Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-bold text-teal-400 block">
                    ATENCIÓN AUTOMATIZADA EN VIVO
                  </span>
                  <h2 className="text-base font-bold text-white mt-0.5">
                    Recepción IA Omnicanal Activa
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
                  24/7 Activo
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5">
                  <span className="text-[11px] text-slate-400 block">
                    WhatsApp Oficial
                  </span>
                  <p className="text-xl font-extrabold text-white mt-1">
                    342{" "}
                    <span className="text-xs text-slate-400 font-normal">
                      / 1,000
                    </span>
                  </p>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
                    <div className="h-full w-1/3 bg-[#0D9488] rounded-full" />
                  </div>
                </div>
                <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5">
                  <span className="text-[11px] text-slate-400 block">
                    Llamadas de Voz IA
                  </span>
                  <p className="text-xl font-extrabold text-teal-400 mt-1">
                    48 min
                  </p>
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    34 llamadas • 27 confirmadas
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-200">
                    Confirmación automática reciente
                  </span>
                  <span className="text-teal-400 font-semibold">
                    Sincronizado
                  </span>
                </div>
                <div className="text-xs text-slate-300 bg-slate-900 rounded-lg p-3 border border-slate-800 leading-relaxed">
                  <span className="text-teal-400 font-bold">Asistente IA:</span>{" "}
                  &quot;¡Listo Juan! Tu cita quedó agendada para el Jueves 16:00 hrs y sincronizada automáticamente con nuestra agenda.&quot;
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleLaunchDemo("clinica")}
                  className="py-2.5 px-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Ver Demo Clínica
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunchDemo("restaurante")}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  Ver Demo Restaurante
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUCIONES SECTION (100% Commercial Language) */}
      <section
        id="soluciones"
        className="py-18 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            Soluciones Integrales
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Todo lo que necesitas para automatizar atención, reservas y ventas en un solo lugar.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Diseñada para dueños de negocio y equipos que buscan atender en segundos, aumentar citas confirmadas y mantener control total de sus costos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: MessageSquare,
              title: "WhatsApp Oficial + Bandeja",
              desc: "1,000 conversaciones de servicio gratuitas al mes y una bandeja integrada para ver chats y tomar el Control Humano cuando lo necesites.",
            },
            {
              icon: PhoneCall,
              title: "Llamadas con Voz Natural",
              desc: "Asistente telefónico inteligente que contesta al primer timbre, agenda citas o mesas y guarda el resumen y la transcripción completa.",
            },
            {
              icon: Bot,
              title: "Asistente a tu Medida",
              desc: "Personaliza las instrucciones de tu negocio, horarios de atención, precios, tono de conversación y reglas de derivación en segundos.",
            },
            {
              icon: Building2,
              title: "Equipo y Panel Multi-Sucursal",
              desc: "Integración con tu agenda y sistemas actuales, base de datos dedicada y segura, y permisos individuales para cada miembro de tu equipo.",
            },
          ].map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.title}
                className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-teal-200 transition-all space-y-3"
              >
                <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/70 flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {sol.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sol.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* RUBROS / INDUSTRIAS SECTION (6 Interactive Cards with "Probar" + "Solicitar") */}
      <section
        id="rubros"
        className="py-18 sm:py-22 bg-white border-y border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
                Adaptable a tu Industria
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Rubros listos para demostrar en vivo
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Explora la demostración en vivo de tu industria o solicita una configuración personalizada adaptada a tus reglas comerciales.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleLaunchDemo("clinica")}
              className="text-sm font-bold text-[#0D9488] hover:text-[#0F766E] inline-flex items-center gap-1 cursor-pointer self-start md:self-auto"
            >
              <span>Entrar al panel interactivo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRY_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = selectedIndustryCard === card.id;

              if (card.isCustom) {
                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedIndustryCard(card.id)}
                    className={`col-span-full rounded-2xl p-6 sm:p-8 border transition-all cursor-pointer flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 ${
                      isSelected
                        ? "bg-[#0F172A] text-white border-[#0D9488] ring-2 ring-[#0D9488]/25 shadow-lg"
                        : "bg-[#0F172A] text-white border-slate-800 hover:border-[#0D9488] shadow-md"
                    }`}
                  >
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="h-11 w-11 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-extrabold text-white">
                              {card.title}
                            </h3>
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                              {card.businessExample}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                            {card.description}
                          </p>
                        </div>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-200 pt-1">
                        {card.automations.map((auto) => (
                          <li
                            key={auto}
                            className="flex items-center gap-2 rounded-xl bg-slate-900/80 border border-slate-800 px-3 py-2.5"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                            <span>{auto}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:w-72 shrink-0 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-center gap-3">
                      <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                        <Globe className="h-4 w-4 shrink-0" />
                        <span>{card.highlightMetric}</span>
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openRequestModal({
                            rubro: card.title,
                            plan: "Plan A Medida / Empresarial (Cotización personalizada)",
                          });
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-bold shadow-lg shadow-teal-950/40 transition-colors cursor-pointer"
                      >
                        <span>Solicitar Proyecto a Medida</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={card.id}
                  onClick={() => setSelectedIndustryCard(card.id)}
                  className={`rounded-2xl p-6 border transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-teal-50/40 border-[#0D9488] ring-2 ring-[#0D9488]/15 shadow-md"
                      : "bg-[#F8FAFC] border-slate-200/90 hover:border-teal-300 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`h-11 w-11 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? "bg-[#0D9488] text-white"
                            : "bg-white text-[#0D9488] border border-slate-200"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full border bg-white text-slate-600 border-slate-200">
                        {card.businessExample}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold mt-4 text-slate-900">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm mt-1.5 leading-relaxed text-slate-600">
                      {card.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                      {card.automations.map((auto) => (
                        <li key={auto} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D9488] mt-0.5" />
                          <span>{auto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 space-y-3">
                    <span className="block text-[11px] font-bold text-[#0F766E]">
                      {card.highlightMetric}
                    </span>

                    <div className="flex items-center gap-2">
                      {card.demoKey && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLaunchDemo(card.demoKey);
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Probar</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openRequestModal({
                            rubro: card.title,
                            plan: "Plan Negocio Pro ($150 USD/mes)",
                          });
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer bg-teal-50 hover:bg-[#0D9488] text-[#0F766E] hover:text-white border border-teal-200"
                      >
                        <span>Solicitar</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS REALES SECTION (Clínica, Despacho Jurídico e Inmobiliaria) */}
      <section
        id="testimonios"
        className="py-18 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Testimonios Reales
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Negocios que ya atienden y agendan en automático todos los días
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Resultados comprobados en clínicas médicas, despachos jurídicos e inmobiliarias que modernizaron su atención al cliente.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-3.5 w-3.5 fill-amber-400" />
              ))}
            </div>
            <span>4.9 / 5 en satisfacción de clientes</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {REAL_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-teal-200 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-teal-50 text-[#0F766E] border border-teal-200">
                    {item.industryTag}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-3.5 w-3.5 fill-amber-400"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <Quote className="h-5 w-5 text-teal-200 mb-2" />
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0D9488] bg-teal-50/70 px-2.5 py-1 rounded-lg">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.metric}</span>
                </div>

                <div className="flex items-center gap-3">
                  <ProfileAvatar
                    avatarId={item.avatarId}
                    name={item.name}
                    size="md"
                    ringColor="teal"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.role} • {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PLANES Y PRECIOS SECTION (All 3 CTAs open Request Form Modal) */}
      <section
        id="planes"
        className="py-18 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto w-full"
      >
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            Planes Transparentes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Escala la atención de tu negocio con costos predecibles
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Licencia fija mensual + saldo prepago transparente para consumo directo de minutos de voz y mensajes adicionales.
          </p>
        </div>

        {/* Highlighted Note for Extra Team Users */}
        <div className="mt-7 max-w-xl mx-auto rounded-2xl bg-teal-50 border border-teal-200 px-5 py-3.5 flex items-center justify-center gap-3 text-center">
          <Users className="h-5 w-5 text-[#0D9488] shrink-0" />
          <p className="text-xs sm:text-sm font-bold text-[#0F766E]">
            Agrega usuarios adicionales para tu equipo por $10 USD/mes cada uno
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Plan 1: Emprendedor */}
          <div className="rounded-2xl bg-white p-7 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Ideal para iniciar
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                Plan Emprendedor
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">
                  $99
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  USD/mes
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Para consultorios, barberías y negocios locales que quieren automatizar su atención por WhatsApp.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  "1 Usuario Dueño incluido",
                  "Asistente IA en WhatsApp Oficial 24/7",
                  "1,000 conversaciones de servicio gratis/mes",
                  "Bandeja integrada con Control Humano",
                  "Instrucciones y horarios personalizables",
                  "Recarga rápida de saldo prepago",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                openRequestModal({
                  plan: "Plan Emprendedor ($99 USD/mes)",
                })
              }
              className="mt-8 w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Probar Plan Emprendedor
            </button>
          </div>

          {/* Plan 2: Negocio Pro (Highlighted) */}
          <div className="rounded-2xl bg-[#0F172A] text-white p-7 border-2 border-[#0D9488] shadow-xl flex flex-col justify-between relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0D9488] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-sm">
              Más Popular • Destacado
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                Omnicanal Completo
              </span>
              <h3 className="text-xl font-extrabold text-white mt-1">
                Plan Negocio Pro
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-teal-400">
                  $150
                </span>
                <span className="text-sm font-semibold text-slate-400">
                  USD/mes
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                La solución completa para clínicas, restaurantes e inmobiliarias con WhatsApp y Llamadas Telefónicas IA.
              </p>

              <ul className="mt-6 space-y-3 text-slate-200">
                {[
                  "Todo lo incluido en Plan Emprendedor",
                  "Asistente de Llamadas Telefónicas IA 24/7",
                  "Transcripciones y resúmenes automáticos",
                  "Sincronización automática en tiempo real",
                  "Usuarios adicionales (+$10 USD/mes c/u)",
                  "Panel Marca Blanca personalizable",
                  "Alertas de saldo bajo por WhatsApp",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                openRequestModal({
                  plan: "Plan Negocio Pro ($150 USD/mes)",
                })
              }
              className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm shadow-lg shadow-teal-950/40 transition-colors cursor-pointer"
            >
              Comenzar Demo Negocio Pro →
            </button>
          </div>

          {/* Plan 3: A Medida / Empresarial */}
          <div className="rounded-2xl bg-white p-7 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Multi-Sucursal & Franquicias
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                Plan A Medida / Empresarial
              </h3>
              <div className="mt-4">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Cotización personalizada
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Para redes de clínicas, franquicias o empresas que requieren operación multi-sucursal e integraciones a medida.
              </p>

              <ul className="mt-6 space-y-3 text-slate-700">
                {[
                  "Rediseño y Modernización de Sitios Web con Asistente IA Integrado",
                  "Panel multi-sucursal centralizado",
                  "Base de datos dedicada y segura",
                  "Integración con tu agenda y sistemas internos",
                  "Dominio propio y marca 100% personalizada",
                  "Acompañamiento dedicado de implementación",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                openRequestModal({
                  rubro: "Personalizado / A tu medida",
                  plan: "Plan A Medida / Empresarial (Cotización personalizada)",
                })
              }
              className="mt-8 w-full py-3 px-4 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 font-bold text-sm transition-colors cursor-pointer"
            >
              Solicitar Cotización Personalizada
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER (Only Iniciar Sesión + Demo Cliente, zero Superadmin link) */}
      <footer className="bg-[#0F172A] text-slate-400 py-10 px-4 sm:px-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-white font-bold">
            <Sparkles className="h-4 w-4 text-teal-400" />
            <span>{brandName} • Asistentes de Inteligencia Artificial</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-white transition-colors">
              Iniciar Sesión
            </Link>
            <button
              type="button"
              onClick={() => handleLaunchDemo("clinica")}
              className="hover:text-teal-400 transition-colors cursor-pointer"
            >
              Demo Cliente
            </button>
          </div>
        </div>
      </footer>

      {/* UNIFIED REQUEST FORM MODAL (Rubros "Solicitar" + All 3 Plans) */}
      {requestModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="request-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="request-modal-title" className="text-base font-bold">
                    Solicitar Implementación / Demo Guiada
                  </h3>
                  <p className="text-xs text-slate-300">
                    Adaptamos el asistente IA a los horarios y procesos de tu negocio
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndCloseRequestModal}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Cerrar formulario"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {requestSubmitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h4 className="text-xl font-extrabold text-slate-900">
                  ¡Solicitud Enviada con Éxito!
                </h4>
                <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Gracias, <strong className="text-slate-900">{reqFullName}</strong>. Recibimos tu solicitud para{" "}
                  <strong className="text-slate-900">{reqBusinessName}</strong> ({reqRubro} • {reqPlan}).
                </p>
                <p className="text-xs text-slate-500">
                  Un asesor te escribirá en breve al WhatsApp{" "}
                  <strong className="text-slate-700">{reqPhone}</strong> y al correo{" "}
                  <strong className="text-slate-700">{reqEmail}</strong>.
                </p>
                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAndCloseRequestModal}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    Volver a la página
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetAndCloseRequestModal();
                      handleLaunchDemo("clinica");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                  >
                    Explorar Demo Ahora →
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitRequest} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      required
                      value={reqFullName}
                      onChange={(e) => setReqFullName(e.target.value)}
                      placeholder="Ej. Laura Martínez"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Nombre del negocio
                    </label>
                    <input
                      type="text"
                      required
                      value={reqBusinessName}
                      onChange={(e) => setReqBusinessName(e.target.value)}
                      placeholder="Ej. Clínica Integral Norte"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Rubro de tu negocio
                    </label>
                    <select
                      value={reqRubro}
                      onChange={(e) => setReqRubro(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    >
                      {RUBRO_SELECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Plan de interés
                    </label>
                    <select
                      value={reqPlan}
                      onChange={(e) => setReqPlan(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    >
                      {PLAN_SELECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      WhatsApp / Teléfono
                    </label>
                    <input
                      type="tel"
                      required
                      value={reqPhone}
                      onChange={(e) => setReqPhone(e.target.value)}
                      placeholder="+52 55 1234 5678"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      required
                      value={reqEmail}
                      onChange={(e) => setReqEmail(e.target.value)}
                      placeholder="contacto@tunegocio.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    ¿Qué te gustaría automatizar?
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reqGoals}
                    onChange={(e) => setReqGoals(e.target.value)}
                    placeholder="Cuéntanos sobre tus citas, reservas, horarios, sucursales o dudas frecuentes de tus clientes..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={resetAndCloseRequestModal}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    id="submit-landing-request-btn"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Enviar Solicitud</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Toast Banner on Landing */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md rounded-xl bg-[#0F172A] text-white px-4 py-3 shadow-xl border border-teal-500/40 flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-[#0D9488] flex items-center justify-center shrink-0">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <p className="text-xs sm:text-sm font-medium">{toastMessage}</p>
        </div>
      )}
    </div>
  );
}
