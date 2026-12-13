"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { AgentConfig, IndustryKey } from "@/types/schema";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Building2,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

const WELCOME_HEADLINE_BY_INDUSTRY: Record<IndustryKey, string> = {
  clinica: "Hola, bienvenido a tu primer consultorio inteligente",
  restaurante: "Hola, bienvenido a tu primer restaurante inteligente",
  abogados: "Hola, bienvenido a tu primer despacho inteligente",
  inmobiliaria: "Hola, bienvenido a tu primera inmobiliaria inteligente",
  barberia: "Hola, bienvenido a tu primera barbería inteligente",
};

const ALL_DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const TONE_CHOICES: { value: AgentConfig["tone"]; subtitle: string }[] = [
  {
    value: "Profesional y Empático",
    subtitle: "Cálido, sereno y confiable",
  },
  {
    value: "Cercano y Dinámico",
    subtitle: "Amigable, ágil y moderno",
  },
  {
    value: "Ejecutivo y Formal",
    subtitle: "Directo, sobrio y corporativo",
  },
  {
    value: "Comercial y Persuasivo",
    subtitle: "Enfocado en calificar y agendar",
  },
];

export default function OnboardingWizard() {
  const {
    showOnboarding,
    dismissOnboarding,
    completeOnboarding,
    activeIndustry,
    currentDataset,
    businessConfig,
    agentConfig,
    brandName,
    session,
  } = useApp();

  // step 0 = Apple-style Welcome Screen; steps 1, 2, 3 = iPhone-style Setup Wizard
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  const [businessName, setBusinessName] = useState(currentDataset.businessName);
  const [assistantName, setAssistantName] = useState(agentConfig.assistantName);
  const [specialty, setSpecialty] = useState(currentDataset.specialty);

  const [address, setAddress] = useState(businessConfig.address);
  const [whatsappPhone, setWhatsappPhone] = useState(
    businessConfig.whatsappPhone
  );
  const [notificationEmail, setNotificationEmail] = useState(
    businessConfig.notificationEmail
  );

  const [openHour, setOpenHour] = useState(agentConfig.openHour);
  const [closeHour, setCloseHour] = useState(agentConfig.closeHour);
  const [businessDays, setBusinessDays] = useState<string[]>(
    agentConfig.businessDays
  );
  const [tone, setTone] = useState<AgentConfig["tone"]>(agentConfig.tone);

  // Sync defaults whenever onboarding opens or industry changes
  useEffect(() => {
    if (showOnboarding) {
      setStep(0);
      setBusinessName(currentDataset.businessName);
      setAssistantName(agentConfig.assistantName);
      setSpecialty(currentDataset.specialty);
      setAddress(businessConfig.address);
      setWhatsappPhone(businessConfig.whatsappPhone);
      setNotificationEmail(businessConfig.notificationEmail);
      setOpenHour(agentConfig.openHour);
      setCloseHour(agentConfig.closeHour);
      setBusinessDays(agentConfig.businessDays);
      setTone(agentConfig.tone);
    }
  }, [
    showOnboarding,
    activeIndustry,
    currentDataset.businessName,
    currentDataset.specialty,
    agentConfig.assistantName,
    agentConfig.openHour,
    agentConfig.closeHour,
    agentConfig.businessDays,
    agentConfig.tone,
    businessConfig.address,
    businessConfig.whatsappPhone,
    businessConfig.notificationEmail,
  ]);

  if (!showOnboarding || session?.role === "superadmin") return null;

  const toggleDay = (day: string) => {
    setBusinessDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    completeOnboarding({
      businessName,
      assistantName,
      specialty,
      address,
      whatsappPhone,
      notificationEmail,
      openHour,
      closeHour,
      businessDays,
      tone,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl border border-slate-200/80 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {step === 0 ? (
          /* APPLE-STYLE MINIMAL WELCOME SCREEN */
          <div className="px-8 py-12 sm:px-12 sm:py-14 text-center space-y-8">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-[#0F172A] text-teal-400 flex items-center justify-center shadow-lg shadow-slate-900/15">
              <Sparkles className="h-8 w-8" />
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D9488]">
                {brandName} · Configuración Inicial
              </p>
              <h2
                id="onboarding-title"
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]"
              >
                {WELCOME_HEADLINE_BY_INDUSTRY[activeIndustry]}
              </h2>
              <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto leading-relaxed">
                En menos de 1 minuto personalizamos el nombre de tu negocio, tu asistente virtual{" "}
                <strong className="text-slate-800">{agentConfig.assistantName}</strong>{" "}
                y tus horarios de atención.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                id="onboarding-start-btn"
                onClick={() => setStep(1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm px-7 py-3.5 shadow-md shadow-teal-900/15 transition-all cursor-pointer"
              >
                <span>Configurar mi negocio ahora</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                id="onboarding-skip-btn"
                onClick={dismissOnboarding}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
              >
                Ir directo al panel
              </button>
            </div>

            <p className="text-[11px] text-slate-400">
              Puedes editar cualquier ajuste más tarde en Configuración o Agente IA.
            </p>
          </div>
        ) : (
          /* 3-STEP IPHONE-STYLE WIZARD */
          <form onSubmit={handleFinish} className="p-7 sm:p-9 space-y-6">
            {/* Step Progress Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-lg bg-[#0F172A] text-teal-400 flex items-center justify-center">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Paso {step} de 3
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      step >= n ? "w-8 bg-[#0D9488]" : "w-4 bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* STEP 1: Business Name, AI Assistant Name, Specialty */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    Identidad de tu negocio y asistente
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Define cómo se presentará tu negocio y el nombre personalizado de tu asistente virtual.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Nombre comercial de tu negocio
                    </label>
                    <div className="relative">
                      <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Ej. Clínica Dental Sonrisa"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Nombre personalizado de tu Asistente IA
                    </label>
                    <div className="relative">
                      <Bot className="h-4 w-4 text-[#0D9488] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={assistantName}
                        onChange={(e) => setAssistantName(e.target.value)}
                        placeholder="Ej. Sofía · Recepcionista IA"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Este nombre aparecerá en el encabezado del panel y en cada respuesta del chat.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Especialidad / Giro principal
                    </label>
                    <input
                      type="text"
                      required
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder="Ej. Odontología Integral y Ortodoncia"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Address, Phone, Notification Email */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    Ubicación y alertas de tu negocio
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Tu asistente compartirá tu dirección al confirmar citas y te enviará avisos importantes al correo.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Dirección del establecimiento
                    </label>
                    <div className="relative">
                      <MapPin className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Av. Providencia 1240, Oficina 402"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Teléfono / WhatsApp del negocio
                    </label>
                    <div className="relative">
                      <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={whatsappPhone}
                        onChange={(e) => setWhatsappPhone(e.target.value)}
                        placeholder="+56 9 8123 4567"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-3 text-sm font-mono text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Correo electrónico para notificaciones y alertas de saldo
                    </label>
                    <div className="relative">
                      <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={notificationEmail}
                        onChange={(e) => setNotificationEmail(e.target.value)}
                        placeholder="alertas@tunegocio.com"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Recibirás aviso automático cuando tu saldo prepago baje de $10 USD.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: General Schedule & Assistant Tone */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    Horarios y personalidad del asistente
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Define tu horario general de atención y cómo debe conversar{" "}
                    <strong className="text-slate-800">{assistantName}</strong>.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="block text-xs font-bold text-slate-700 mb-2">
                      Días habituales de atención
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_DAYS.map((d) => {
                        const active = businessDays.includes(d);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => toggleDay(d)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              active
                                ? "bg-[#0D9488] text-white border-[#0D9488]"
                                : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                        Hora apertura
                      </label>
                      <input
                        type="time"
                        value={openHour}
                        onChange={(e) => setOpenHour(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                        Hora cierre
                      </label>
                      <input
                        type="time"
                        value={closeHour}
                        onChange={(e) => setCloseHour(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-slate-700 mb-2">
                      Tono de conversación
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {TONE_CHOICES.map((tc) => {
                        const selected = tone === tc.value;
                        return (
                          <button
                            key={tc.value}
                            type="button"
                            onClick={() => setTone(tc.value)}
                            className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                              selected
                                ? "bg-teal-50/80 border-[#0D9488] ring-2 ring-[#0D9488]/20"
                                : "bg-slate-50/70 border-slate-200 hover:bg-white"
                            }`}
                          >
                            <p
                              className={`text-xs font-bold ${
                                selected ? "text-[#0F766E]" : "text-slate-800"
                              }`}
                            >
                              {tc.value}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {tc.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Wizard Navigation Footer */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setStep((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : 0))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Atrás</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={dismissOnboarding}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  Omitir
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev + 1) as 2 | 3)}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    id="onboarding-finish-btn"
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                    <span>Guardar y entrar al panel</span>
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
