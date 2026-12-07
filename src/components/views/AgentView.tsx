"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { AgentConfig } from "@/types/schema";
import {
  Bot,
  Clock,
  MessageSquareText,
  RotateCcw,
  Save,
  ShieldAlert,
  Sparkles,
  Volume2,
} from "lucide-react";

const ALL_DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const TONE_OPTIONS: {
  value: AgentConfig["tone"];
  desc: string;
}[] = [
  {
    value: "Profesional y Empático",
    desc: "Ideal para clínicas, salud y atención personalizada.",
  },
  {
    value: "Cercano y Dinámico",
    desc: "Ideal para restaurantes, barberías y estética.",
  },
  {
    value: "Comercial y Persuasivo",
    desc: "Ideal para inmobiliarias, preventas y calificación de leads.",
  },
  {
    value: "Ejecutivo y Formal",
    desc: "Ideal para empresas B2B, despachos y corporativos.",
  },
];

export default function AgentView() {
  const {
    agentConfig,
    currentDataset,
    saveAgentConfig,
    resetAgentConfigToDefault,
    showToast,
  } = useApp();

  const [form, setForm] = useState<AgentConfig>(agentConfig);
  const [testInput, setTestInput] = useState<string>("");
  const [testOutput, setTestOutput] = useState<string | null>(null);

  useEffect(() => {
    setForm(agentConfig);
    setTestOutput(null);
  }, [agentConfig, currentDataset.key]);

  const toggleDay = (day: string) => {
    const exists = form.businessDays.includes(day);
    const updated = exists
      ? form.businessDays.filter((d) => d !== day)
      : [...form.businessDays, day];
    setForm({ ...form, businessDays: updated });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveAgentConfig(form);
  };

  const handleSimulateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testInput.trim()) return;
    setTestOutput(
      `[${form.assistantName} • Tono: ${form.tone}]: ¡Hola! Gracias por escribir a ${currentDataset.businessName}. Respecto a "${testInput.trim()}", con mucho gusto verifico disponibilidad en nuestro horario (${form.openHour} a ${form.closeHour}) para confirmarte ahora mismo.`
    );
    showToast("Respuesta simulada con el prompt y tono configurados.");
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Configuración del Agente IA
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              Rubro Activo: {currentDataset.label}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Personaliza el prompt del sistema, los horarios de atención y el tono de respuesta para {currentDataset.businessName}.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start">
          <button
            type="button"
            onClick={resetAgentConfigToDefault}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restaurar Plantilla</span>
          </button>
          <button
            type="submit"
            id="save-agent-config-btn"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-xs transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Guardar Configuración</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: System Prompt & Identity (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Identidad y Prompt del Asistente (System Prompt)
                </h3>
                <p className="text-xs text-slate-500">
                  Instrucciones maestras enviadas en cada ejecución a OpenAI / OpenRouter y Vapi
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nombre del Asistente IA
                </label>
                <input
                  type="text"
                  value={form.assistantName}
                  onChange={(e) =>
                    setForm({ ...form, assistantName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 flex items-center gap-1">
                  <Volume2 className="h-3.5 w-3.5 text-[#0D9488]" />
                  Perfil de Voz Telefónica
                </label>
                <input
                  type="text"
                  value={form.voiceProfile}
                  onChange={(e) =>
                    setForm({ ...form, voiceProfile: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="agent-welcome-message"
                className="block text-xs font-bold text-slate-600 mb-1.5"
              >
                Mensaje de Bienvenida (WhatsApp)
              </label>
              <input
                id="agent-welcome-message"
                type="text"
                value={form.welcomeMessage}
                onChange={(e) =>
                  setForm({ ...form, welcomeMessage: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="agent-system-prompt"
                  className="text-xs font-bold text-slate-600"
                >
                  Prompt del Sistema (Reglas, Precios y Objetivos)
                </label>
                <span className="text-[11px] font-mono text-slate-400">
                  {form.systemPrompt.length} caracteres
                </span>
              </div>
              <textarea
                id="agent-system-prompt"
                rows={9}
                value={form.systemPrompt}
                onChange={(e) =>
                  setForm({ ...form, systemPrompt: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-mono text-slate-800 leading-relaxed focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
                Palabras Clave de Derivación Automática a Control Humano
              </label>
              <input
                type="text"
                value={form.handoffKeywords}
                onChange={(e) =>
                  setForm({ ...form, handoffKeywords: e.target.value })
                }
                placeholder="ej. queja, urgencia, gerente, factura..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Tone, Business Hours & Live Tester (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tone Selector */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Tono de Respuesta
                </h3>
                <p className="text-xs text-slate-500">
                  Define la personalidad conversacional del bot
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TONE_OPTIONS.map((t) => {
                const isSelected = form.tone === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setForm({ ...form, tone: t.value })}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-teal-50/80 border-[#0D9488] ring-2 ring-[#0D9488]/15"
                        : "bg-slate-50/70 border-slate-200 hover:bg-white"
                    }`}
                  >
                    <p
                      className={`text-xs font-bold ${
                        isSelected ? "text-[#0F766E]" : "text-slate-800"
                      }`}
                    >
                      {t.value}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {t.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Business Schedule */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Horarios de Atención del Negocio
                </h3>
                <p className="text-xs text-slate-500">
                  Disponibilidad usada por la IA para agendar y derivar
                </p>
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-600 mb-2">
                Días Laborales
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ALL_DAYS.map((day) => {
                  const active = form.businessDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#0D9488] text-white border-[#0D9488]"
                          : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Hora Apertura
                </label>
                <input
                  type="time"
                  value={form.openHour}
                  onChange={(e) =>
                    setForm({ ...form, openHour: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Hora Cierre
                </label>
                <input
                  type="time"
                  value={form.closeHour}
                  onChange={(e) =>
                    setForm({ ...form, closeHour: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Comportamiento Fuera de Horario
              </label>
              <select
                value={form.afterHoursBehavior}
                onChange={(e) =>
                  setForm({
                    ...form,
                    afterHoursBehavior: e.target
                      .value as AgentConfig["afterHoursBehavior"],
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              >
                <option value="Responder y agendar 24/7">
                  Responder y agendar automáticamente 24/7
                </option>
                <option value="Tomar recado y avisar al equipo">
                  Tomar recado prioritario y avisar al equipo al abrir
                </option>
                <option value="Solo responder FAQs">
                  Solo responder preguntas frecuentes (sin agendar)
                </option>
              </select>
            </div>
          </div>

          {/* Mini Prompt Tester */}
          <div className="rounded-2xl bg-[#0F172A] text-white p-5 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-400">
              <Sparkles className="h-4 w-4" />
              <span>Probador Rápido del Agente IA</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                placeholder="Ej. ¿Tienen espacio hoy a las 5 pm?"
                className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleSimulateTest}
                className="px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                Probar
              </button>
            </div>
            {testOutput && (
              <div className="rounded-xl bg-slate-900/90 border border-teal-500/30 p-3 text-xs text-slate-200 leading-relaxed">
                {testOutput}
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
