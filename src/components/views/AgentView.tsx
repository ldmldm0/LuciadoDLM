"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { AgentConfig, AgentFaqItem, AgentServiceItem } from "@/types/schema";
import {
  Bot,
  HelpCircle,
  ListChecks,
  MessageSquareText,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";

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
    desc: "Ideal para inmobiliarias y seguimiento de interesados.",
  },
  {
    value: "Ejecutivo y Formal",
    desc: "Ideal para despachos legales, oficinas y empresas.",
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

  // Add new service inline inputs
  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrice, setNewServicePrice] = useState("");
  const [newServiceDuration, setNewServiceDuration] = useState("");

  // Add new FAQ inline inputs
  const [newFaqQuestion, setNewFaqQuestion] = useState("");
  const [newFaqAnswer, setNewFaqAnswer] = useState("");

  // Add new handoff rule inline input
  const [newRuleText, setNewRuleText] = useState("");

  // Friendly live tester
  const [testInput, setTestInput] = useState("");
  const [testOutput, setTestOutput] = useState<string | null>(null);

  useEffect(() => {
    setForm(agentConfig);
    setTestOutput(null);
  }, [agentConfig, currentDataset.key]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveAgentConfig(form);
  };

  // Services CRUD
  const handleAddService = () => {
    if (!newServiceName.trim()) return;
    const item: AgentServiceItem = {
      id: `srv-${Date.now()}`,
      name: newServiceName.trim(),
      priceLabel: newServicePrice.trim() || "A consultar",
      durationLabel: newServiceDuration.trim() || "45 min",
    };
    setForm((prev) => ({ ...prev, services: [...prev.services, item] }));
    setNewServiceName("");
    setNewServicePrice("");
    setNewServiceDuration("");
  };

  const handleUpdateService = (
    id: string,
    field: keyof Omit<AgentServiceItem, "id">,
    val: string
  ) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.id === id ? { ...s, [field]: val } : s
      ),
    }));
  };

  const handleDeleteService = (id: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  // FAQs CRUD
  const handleAddFaq = () => {
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const item: AgentFaqItem = {
      id: `faq-${Date.now()}`,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
    };
    setForm((prev) => ({ ...prev, faqs: [...prev.faqs, item] }));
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

  // Handoff Rules CRUD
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

  const handleSimulateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testInput.trim()) return;
    const sampleService = form.services[0];
    setTestOutput(
      `${form.assistantName}: ¡Hola! Gracias por comunicarte con ${currentDataset.businessName}. Respecto a "${testInput.trim()}", ${
        sampleService
          ? `nuestro servicio de ${sampleService.name} tiene un valor base de ${sampleService.priceLabel} (${sampleService.durationLabel}). `
          : ""
      }¿Te gustaría que te agende un horario disponible?`
    );
    showToast(`Respuesta de prueba generada por "${form.assistantName}".`);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Personalizar tu Agente IA
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Completa estos campos sencillos para enseñarle a tu asistente qué ofrece tu negocio, cómo saludar y cuándo avisar a tu equipo.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start">
          <button
            type="button"
            onClick={resetAgentConfigToDefault}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restaurar valores</span>
          </button>
          <button
            type="submit"
            id="save-agent-config-btn"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-xs transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Guardar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN (7 cols): Identity, Welcome, Services & FAQs */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Nombre del Asistente & Mensaje de Bienvenida */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  1. Nombre del Asistente y Saludo Inicial
                </h3>
                <p className="text-xs text-slate-500">
                  Así se presentará tu asistente en WhatsApp, llamadas y en el encabezado del panel
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="structured-assistant-name"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Nombre del Asistente IA
              </label>
              <input
                id="structured-assistant-name"
                type="text"
                required
                value={form.assistantName}
                onChange={(e) =>
                  setForm({ ...form, assistantName: e.target.value })
                }
                placeholder="Ej. Sofía · Recepcionista IA"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
              />
            </div>

            <div>
              <label
                htmlFor="agent-welcome-message"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Mensaje de bienvenida automático
              </label>
              <textarea
                id="agent-welcome-message"
                rows={3}
                value={form.welcomeMessage}
                onChange={(e) =>
                  setForm({ ...form, welcomeMessage: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
              />
              {/* Friendly live bubble preview */}
              <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Vista previa del saludo en WhatsApp:
                </span>
                <div className="inline-block rounded-2xl rounded-tl-xs bg-[#0D9488] text-white px-3.5 py-2 text-xs leading-relaxed shadow-2xs">
                  <span className="block text-[10px] font-bold text-teal-100 mb-0.5">
                    {form.assistantName}
                  </span>
                  {form.welcomeMessage}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Servicios / Especialidades y Precios Base (Lista Editable) */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                  <ListChecks className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    2. Servicios / Especialidades y Precios Base
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tu asistente usará esta lista para informar precios y duraciones a tus clientes
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#0D9488] bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                {form.services.length} servicios
              </span>
            </div>

            <div className="space-y-2.5">
              {form.services.map((srv) => (
                <div
                  key={srv.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-slate-200/80 bg-slate-50/50 p-2.5"
                >
                  <input
                    type="text"
                    value={srv.name}
                    onChange={(e) =>
                      handleUpdateService(srv.id, "name", e.target.value)
                    }
                    aria-label="Nombre del servicio"
                    className="sm:col-span-6 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  />
                  <input
                    type="text"
                    value={srv.priceLabel}
                    onChange={(e) =>
                      handleUpdateService(srv.id, "priceLabel", e.target.value)
                    }
                    aria-label="Precio base"
                    className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-mono font-bold text-[#0F766E] focus:border-[#0D9488] focus:outline-hidden"
                  />
                  <div className="sm:col-span-3 flex items-center gap-1.5">
                    <input
                      type="text"
                      value={srv.durationLabel}
                      onChange={(e) =>
                        handleUpdateService(
                          srv.id,
                          "durationLabel",
                          e.target.value
                        )
                      }
                      aria-label="Duración estimada"
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 focus:border-[#0D9488] focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteService(srv.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                      title="Eliminar servicio"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Service Bar */}
            <div className="rounded-xl border border-dashed border-teal-300 bg-teal-50/30 p-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={newServiceName}
                onChange={(e) => setNewServiceName(e.target.value)}
                placeholder="Nuevo servicio o especialidad..."
                className="sm:col-span-6 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
              <input
                type="text"
                value={newServicePrice}
                onChange={(e) => setNewServicePrice(e.target.value)}
                placeholder="Precio (ej. $45 USD)"
                className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleAddService}
                className="sm:col-span-3 inline-flex items-center justify-center gap-1 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold py-2 px-3 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Agregar</span>
              </button>
            </div>
          </div>

          {/* 3. Preguntas Frecuentes del Negocio (FAQs Editables) */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  3. Preguntas Frecuentes del Negocio
                </h3>
                <p className="text-xs text-slate-500">
                  Respuestas claras que tu asistente dará automáticamente a dudas repetitivas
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
                      aria-label="Pregunta frecuente"
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteFaq(faq.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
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
                    aria-label="Respuesta de pregunta frecuente"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 focus:border-[#0D9488] focus:outline-hidden resize-none"
                  />
                </div>
              ))}
            </div>

            {/* Add FAQ Box */}
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3.5 space-y-2">
              <input
                type="text"
                value={newFaqQuestion}
                onChange={(e) => setNewFaqQuestion(e.target.value)}
                placeholder="Nueva pregunta frecuente (ej. ¿Aceptan seguros o tarjetas?)"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  placeholder="Respuesta exacta que dará tu asistente..."
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Agregar pregunta</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Tone, Human Handoff Rules & Live Tester */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tone Selector */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Tono de Conversación
                </h3>
                <p className="text-xs text-slate-500">
                  Elige el estilo de trato hacia tus clientes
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

          {/* 4. Reglas de Derivación a Humano */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  4. Reglas de Derivación a Humano
                </h3>
                <p className="text-xs text-slate-500">
                  Cuándo debe pausarse el asistente y avisar a tu equipo
                </p>
              </div>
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
                    title="Quitar regla"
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
                placeholder="Ej. Avisar si solicitan hablar con dirección..."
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
                Palabras clave de aviso inmediato (separadas por coma)
              </label>
              <input
                type="text"
                value={form.handoffKeywords}
                onChange={(e) =>
                  setForm({ ...form, handoffKeywords: e.target.value })
                }
                placeholder="urgencia, queja, hablar con encargado..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>
          </div>

          {/* Friendly Live Assistant Tester */}
          <div className="rounded-2xl bg-[#0F172A] text-white p-5 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-400">
              <Sparkles className="h-4 w-4" />
              <span>Probar respuesta de {form.assistantName}</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                placeholder="Escribe una pregunta de prueba..."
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
