"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { AgentFaqItem, VoiceAgentConfig } from "@/types/schema";
import {
  CheckCircle2,
  Headphones,
  HelpCircle,
  Info,
  Mic,
  PhoneCall,
  PhoneForwarded,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Sparkles,
  Trash2,
  Volume2,
} from "lucide-react";

const VOICE_STYLE_OPTIONS: {
  value: VoiceAgentConfig["voiceStyle"];
  desc: string;
}[] = [
  {
    value: "Voz Femenina Cálida",
    desc: "Natural, amable y clara para recepción y citas.",
  },
  {
    value: "Voz Masculina Ejecutiva",
    desc: "Firme, cordial y segura para ventas y asesoría.",
  },
  {
    value: "Voz Neutra Profesional",
    desc: "Equilibrada y formal para atención corporativa.",
  },
];

const VOICE_TONE_OPTIONS: {
  value: VoiceAgentConfig["tone"];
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
    desc: "Ideal para inmobiliarias y seguimiento comercial.",
  },
  {
    value: "Ejecutivo y Formal",
    desc: "Ideal para despachos legales y oficinas.",
  },
];

export default function VoiceAgentView() {
  const {
    voiceAgentConfig,
    agentConfig,
    currentDataset,
    saveVoiceAgentConfig,
    toggleVoiceAgentEnabled,
    resetVoiceAgentConfigToDefault,
    showToast,
  } = useApp();

  const [form, setForm] = useState<VoiceAgentConfig>(voiceAgentConfig);
  const [newFaqQuestion, setNewFaqQuestion] = useState("");
  const [newFaqAnswer, setNewFaqAnswer] = useState("");
  const [newRuleText, setNewRuleText] = useState("");
  const [testPhrase, setTestPhrase] = useState("");
  const [testReply, setTestReply] = useState<string | null>(null);

  useEffect(() => {
    setForm(voiceAgentConfig);
    setTestReply(null);
  }, [voiceAgentConfig, currentDataset.key]);

  const conversationalEnabled = agentConfig.enabled !== false;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveVoiceAgentConfig(form);
  };

  const handleAddFaq = () => {
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const created: AgentFaqItem = {
      id: `vfaq-${Date.now()}`,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
    };
    setForm((prev) => ({ ...prev, faqs: [...prev.faqs, created] }));
    setNewFaqQuestion("");
    setNewFaqAnswer("");
  };

  const handleUpdateFaq = (
    id: string,
    field: "question" | "answer",
    val: string
  ) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((f) => (f.id === id ? { ...f, [field]: val } : f)),
    }));
  };

  const handleDeleteFaq = (id: string) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((f) => f.id !== id),
    }));
  };

  const handleAddRule = () => {
    if (!newRuleText.trim()) return;
    setForm((prev) => ({
      ...prev,
      handoffRules: [...prev.handoffRules, newRuleText.trim()],
    }));
    setNewRuleText("");
  };

  const handleDeleteRule = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      handoffRules: prev.handoffRules.filter((_, i) => i !== idx),
    }));
  };

  const handleSimulateVoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testPhrase.trim()) return;
    setTestReply(
      `[${form.voiceStyle}] ${form.assistantName}: "Claro que sí, respecto a '${testPhrase.trim()}', puedo ayudarte ahora mismo en ${currentDataset.businessName} o transferirte a ${form.transferNumber} si prefieres hablar con recepción."`
    );
    showToast(`Respuesta de voz simulada por "${form.assistantName}".`);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Agente IA de Llamadas (Voz)
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              Telefonía Inteligente • {currentDataset.businessName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Configura de forma independiente la voz, saludo telefónico, preguntas frecuentes y reglas de transferencia de llamadas de tu negocio.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start">
          <button
            type="button"
            onClick={resetVoiceAgentConfigToDefault}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restaurar valores</span>
          </button>
          <button
            type="submit"
            id="save-voice-agent-btn"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-xs transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Guardar Agente de Voz</span>
          </button>
        </div>
      </div>

      {/* Modular Activation Banner (Clarifies 1 or Both Modules) */}
      <div className="rounded-2xl bg-white border border-teal-200/80 p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200 flex items-center justify-center shrink-0">
            <Info className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-slate-900">
                Módulo independiente — Activa solo Voz, solo Mensajería o ambos
              </h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                Conversacional: {conversationalEnabled ? "Activo" : "Pausado"}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              Puedes operar únicamente el <strong>Agente IA Conversacional</strong>, únicamente el <strong>Agente IA de Llamadas</strong> o mantener <strong>ambos activos</strong> según el plan que contrates.
            </p>
          </div>
        </div>

        <button
          type="button"
          id="toggle-voice-agent-module-btn"
          onClick={() => {
            const next = !form.enabled;
            setForm((prev) => ({ ...prev, enabled: next }));
            toggleVoiceAgentEnabled(next);
          }}
          className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 self-start md:self-auto ${
            form.enabled
              ? "bg-teal-50 text-[#0F766E] border-teal-300 hover:bg-teal-100"
              : "bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200"
          }`}
        >
          <PhoneCall className="h-4 w-4" />
          <span>
            {form.enabled ? "Agente de Llamadas Activo" : "Agente de Llamadas Pausado"}
          </span>
          <span
            className={`w-8 h-4.5 flex items-center rounded-full p-0.5 transition-colors ${
              form.enabled ? "bg-[#0D9488]" : "bg-slate-400"
            }`}
          >
            <span
              className={`bg-white w-3.5 h-3.5 rounded-full shadow-xs transform transition-transform ${
                form.enabled ? "translate-x-3.5" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN (7 cols): Voice Identity, Greeting & Voice FAQs */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Identidad de Voz y Saludo Telefónico */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Mic className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  1. Identidad de Voz y Saludo al Contestar
                </h3>
                <p className="text-xs text-slate-500">
                  Define cómo se presenta tu asistente telefónico en los primeros segundos de cada llamada
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nombre del Asistente Telefónico IA
              </label>
              <input
                type="text"
                required
                value={form.assistantName}
                onChange={(e) =>
                  setForm({ ...form, assistantName: e.target.value })
                }
                placeholder="Ej. Sofía · Recepción Telefónica IA"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Estilo de Voz
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {VOICE_STYLE_OPTIONS.map((v) => {
                  const selected = form.voiceStyle === v.value;
                  return (
                    <button
                      key={v.value}
                      type="button"
                      onClick={() => setForm({ ...form, voiceStyle: v.value })}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "bg-teal-50/80 border-[#0D9488] ring-2 ring-[#0D9488]/15"
                          : "bg-slate-50/70 border-slate-200 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Volume2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            selected ? "text-[#0D9488]" : "text-slate-400"
                          }`}
                        />
                        <span
                          className={`text-xs font-bold ${
                            selected ? "text-[#0F766E]" : "text-slate-800"
                          }`}
                        >
                          {v.value}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {v.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Guion de saludo inicial telefónico
              </label>
              <textarea
                rows={3}
                value={form.greetingScript}
                onChange={(e) =>
                  setForm({ ...form, greetingScript: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3">
              <div>
                <p className="text-xs font-bold text-slate-800">
                  Guardar resumen y transcripción automática de cada llamada
                </p>
                <p className="text-[11px] text-slate-500">
                  Disponible inmediatamente en la pestaña Llamadas IA
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, recordCalls: !prev.recordCalls }))
                }
                className={`w-10 h-5.5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                  form.recordCalls ? "bg-[#0D9488]" : "bg-slate-300"
                }`}
                aria-label="Activar transcripción de llamadas"
              >
                <span
                  className={`bg-white w-4.5 h-4.5 rounded-full shadow-xs transform transition-transform ${
                    form.recordCalls ? "translate-x-4.5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* 2. Preguntas Frecuentes en Llamadas */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  2. Preguntas Frecuentes por Teléfono
                </h3>
                <p className="text-xs text-slate-500">
                  Respuestas breves y claras pensadas específicamente para conversación telefónica
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {form.faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) =>
                        handleUpdateFaq(faq.id, "question", e.target.value)
                      }
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteFaq(faq.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Eliminar pregunta"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) =>
                      handleUpdateFaq(faq.id, "answer", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 focus:border-[#0D9488] focus:outline-hidden resize-none"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3.5 space-y-2">
              <input
                type="text"
                value={newFaqQuestion}
                onChange={(e) => setNewFaqQuestion(e.target.value)}
                placeholder="Nueva pregunta telefónica frecuente..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  placeholder="Respuesta concisa que dirá la voz IA..."
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold px-4 py-2 cursor-pointer shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Agregar</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Tone, Call Transfer & Handoff Rules, Voice Tester */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tono de Voz */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  3. Tono en Llamadas
                </h3>
                <p className="text-xs text-slate-500">
                  Ritmo y calidez al hablar por teléfono
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VOICE_TONE_OPTIONS.map((t) => {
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

          {/* Reglas de Derivación y Transferencia */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  4. Reglas de Derivación y Transferencia
                </h3>
                <p className="text-xs text-slate-500">
                  Cuándo transferir la llamada a una persona de tu equipo
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 flex items-center gap-1.5">
                <PhoneForwarded className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Teléfono o extensión de transferencia humana</span>
              </label>
              <input
                type="text"
                value={form.transferNumber}
                onChange={(e) =>
                  setForm({ ...form, transferNumber: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>

            <div className="space-y-2">
              {form.handoffRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 rounded-xl bg-amber-50/60 border border-amber-200/80 px-3 py-2.5 text-xs text-slate-800"
                >
                  <span className="leading-snug">{rule}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteRule(idx)}
                    className="p-1 rounded-md text-amber-700 hover:bg-amber-100 cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newRuleText}
                onChange={(e) => setNewRuleText(e.target.value)}
                placeholder="Ej. Transferir si piden hablar con gerencia..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleAddRule}
                className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                + Regla
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Palabras clave de transferencia inmediata
              </label>
              <input
                type="text"
                value={form.handoffKeywords}
                onChange={(e) =>
                  setForm({ ...form, handoffKeywords: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>
          </div>

          {/* Voice Quick Simulator */}
          <div className="rounded-2xl bg-[#0F172A] text-white p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-400">
                <Sparkles className="h-4 w-4" />
                <span>Simular llamada con {form.assistantName}</span>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30">
                {form.voiceStyle}
              </span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={testPhrase}
                onChange={(e) => setTestPhrase(e.target.value)}
                placeholder="Ej. Quiero saber horarios y disponibilidad..."
                className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleSimulateVoice}
                className="px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                Probar
              </button>
            </div>
            {testReply && (
              <div className="rounded-xl bg-slate-900/90 border border-teal-500/30 p-3 text-xs text-slate-200 leading-relaxed flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{testReply}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
