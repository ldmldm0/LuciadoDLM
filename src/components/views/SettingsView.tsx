"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  BellRing,
  Building2,
  CheckCircle2,
  MessageCircle,
  PhoneForwarded,
  Save,
  Send,
  Smartphone,
  Webhook,
} from "lucide-react";

export default function SettingsView() {
  const { businessConfig, updateBusinessConfig, activeIndustry, showToast } =
    useApp();

  const [formState, setFormState] = useState(businessConfig);

  useEffect(() => {
    setFormState(businessConfig);
  }, [activeIndustry, businessConfig.businessName, businessConfig.brandName]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessConfig(formState);
    showToast(
      "Configuración del negocio, canales y umbrales de alerta guardados en PostgreSQL."
    );
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Configuración del Negocio y Conexiones
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Personaliza los datos de tu organización, canales de WhatsApp / Telefonía SIP y alertas automáticas de saldo bajo.
          </p>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>Guardar Cambios</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Business Data & Low Balance Alert (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Datos de la Organización & Marca Blanca
                </h3>
                <p className="text-xs text-slate-500">
                  Información utilizada por el asistente IA al presentarse con tus clientes
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nombre Comercial del Negocio
                </label>
                <input
                  type="text"
                  value={formState.businessName}
                  onChange={(e) =>
                    setFormState({ ...formState, businessName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nombre de Marca Blanca (Sidebar)
                </label>
                <input
                  type="text"
                  value={formState.brandName}
                  onChange={(e) =>
                    setFormState({ ...formState, brandName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Giro / Especialidad
                </label>
                <input
                  type="text"
                  value={formState.specialty}
                  onChange={(e) =>
                    setFormState({ ...formState, specialty: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Identificación Fiscal / RFC / NIF
                </label>
                <input
                  type="text"
                  value={formState.taxId}
                  onChange={(e) =>
                    setFormState({ ...formState, taxId: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Dirección del Establecimiento (Enviada al confirmar citas/reservas)
                </label>
                <input
                  type="text"
                  value={formState.address}
                  onChange={(e) =>
                    setFormState({ ...formState, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Low Balance Threshold */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Umbral de Alerta de Saldo Bajo
                  </h3>
                  <p className="text-xs text-slate-500">
                    Notificación preventiva por WhatsApp para evitar pausas del asistente
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
                Alerta Activa
              </span>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-bold text-slate-900 block">
                    Avisar por WhatsApp cuando el saldo baje de:
                  </label>
                  <span className="text-xs text-slate-500">
                    Dispara un workflow automático de n8n al móvil del dueño
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-teal-300 text-[#0D9488] font-extrabold text-lg">
                  <span>$</span>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    step="0.5"
                    value={formState.lowBalanceThresholdUsd}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        lowBalanceThresholdUsd: Number(e.target.value),
                      })
                    }
                    className="w-16 text-right focus:outline-hidden"
                    aria-label="Umbral de saldo bajo en USD"
                  />
                  <span className="text-xs font-bold text-slate-500">USD</span>
                </div>
              </div>

              <input
                type="range"
                min="1"
                max="25"
                step="1"
                value={formState.lowBalanceThresholdUsd}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    lowBalanceThresholdUsd: Number(e.target.value),
                  })
                }
                className="w-full accent-[#0D9488] cursor-pointer"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    WhatsApp receptor de alertas
                  </label>
                  <input
                    type="text"
                    value={formState.lowBalanceNotifyPhone}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        lowBalanceNotifyPhone: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `Alerta de prueba enviada al ${formState.lowBalanceNotifyPhone}: "Aviso: Tu saldo en ${formState.businessName} es menor a $${formState.lowBalanceThresholdUsd.toFixed(2)} USD".`
                      )
                    }
                    className="w-full py-2 px-3 rounded-xl bg-white hover:bg-teal-50 text-[#0D9488] border border-teal-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Enviar Alerta de Prueba</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: WhatsApp Status, Voice Line & Webhook (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Conexión Oficial de WhatsApp (Meta)
                  </h3>
                  <p className="text-xs text-slate-500">
                    WhatsApp Business Cloud API conectado al Inbox y n8n
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  formState.whatsappConnected
                    ? "bg-teal-50 text-[#0D9488] border-teal-200"
                    : "bg-rose-50 text-rose-600 border-rose-200"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    formState.whatsappConnected ? "bg-[#0D9488]" : "bg-rose-500"
                  }`}
                />
                {formState.whatsappConnected
                  ? "Número Conectado"
                  : "Desconectado"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Número Oficial Conectado
                </label>
                <input
                  type="text"
                  value={formState.whatsappPhone}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      whatsappPhone: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ID de Cuenta WABA (Meta)
                </label>
                <input
                  type="text"
                  value={formState.whatsappBusinessId}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      whatsappBusinessId: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                Calidad de número Meta:{" "}
                <strong className="text-slate-800">Alta (Verde)</strong>
              </span>
              <button
                type="button"
                onClick={() =>
                  setFormState({
                    ...formState,
                    whatsappConnected: !formState.whatsappConnected,
                  })
                }
                className="font-semibold text-[#0D9488] hover:underline cursor-pointer"
              >
                {formState.whatsappConnected
                  ? "Simular desconexión"
                  : "Reconectar API"}
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                  <PhoneForwarded className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Línea de Llamadas IA (Vapi / Twilio)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Modo de recepción telefónica del negocio
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-[#0D9488] border border-teal-200">
                {formState.voiceLineStatus}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(["Desvío activo", "Número virtual"] as const).map((mode) => {
                const isSelected = formState.voiceLineStatus === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      setFormState({ ...formState, voiceLineStatus: mode })
                    }
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-teal-50/70 border-[#0D9488] ring-2 ring-[#0D9488]/15"
                        : "bg-slate-50 border-slate-200 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">
                        {mode}
                      </span>
                      <Smartphone
                        className={`h-4 w-4 ${
                          isSelected ? "text-[#0D9488]" : "text-slate-400"
                        }`}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      {mode === "Desvío activo"
                        ? "Desvía llamadas cuando recepción está ocupada o fuera de horario."
                        : "Número SIP dedicado 100% atendido por el agente de voz IA."}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Teléfono Fijo del Negocio (Origen)
                </label>
                <input
                  type="text"
                  value={formState.voiceForwardFrom}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      voiceForwardFrom: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Número Virtual Asignado (Twilio/Vapi)
                </label>
                <input
                  type="text"
                  value={formState.voiceVirtualNumber}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      voiceVirtualNumber: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1.5">
                <Webhook className="h-3.5 w-3.5 text-[#0D9488]" />
                Endpoint Webhook Individual (n8n / PostgreSQL)
              </label>
              <input
                type="text"
                value={formState.n8nWebhookUrl}
                onChange={(e) =>
                  setFormState({ ...formState, n8nWebhookUrl: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-mono text-slate-700 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
