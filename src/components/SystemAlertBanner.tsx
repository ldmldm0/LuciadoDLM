"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Headphones,
  Mail,
  MessageCircle,
  Send,
  ShieldAlert,
  UserCheck,
  X,
} from "lucide-react";

export default function SystemAlertBanner() {
  const {
    systemAlert,
    isSystemAlertDismissed,
    dismissSystemAlert,
    activateManualModeFromAlert,
    assistantActive,
    currentDataset,
    businessConfig,
    brandName,
    showToast,
  } = useApp();

  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [extraNotes, setExtraNotes] = useState("");
  const [ticketSubmittedId, setTicketSubmittedId] = useState<string | null>(
    null
  );

  // Reset modal submission state whenever alert code changes
  useEffect(() => {
    setTicketSubmittedId(null);
    setExtraNotes("");
  }, [systemAlert?.code]);

  if (!systemAlert) return null;

  const isCritical = systemAlert.severity === "critical";
  const isManualModeActive = !assistantActive;

  const supportSummaryText = `Hola equipo de soporte de ${brandName}, reporto una alerta en el panel de "${currentDataset.businessName}".\nCódigo: ${systemAlert.code}\nDetalle: ${systemAlert.message}\nCorreo de contacto: ${businessConfig.notificationEmail}${
    extraNotes.trim() ? `\nNotas adicionales: ${extraNotes.trim()}` : ""
  }`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    supportSummaryText
  )}`;

  const mailtoHref = `mailto:soporte@nexaaicloud.com?subject=${encodeURIComponent(
    `[Soporte ${systemAlert.code}] ${currentDataset.businessName}`
  )}&body=${encodeURIComponent(supportSummaryText)}`;

  const handleCopySummary = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(supportSummaryText).catch(() => {});
    }
    showToast(`Resumen copiado con código ${systemAlert.code}.`);
  };

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `SUP-${randomNum}`;
    setTicketSubmittedId(ticketId);
    showToast(
      `Reporte #${ticketId} enviado a soporte con el código ${systemAlert.code}.`
    );
  };

  return (
    <>
      {!isSystemAlertDismissed && (
        <div
          id="global-system-alert-banner"
          role="alert"
          aria-live="assertive"
          className={`w-full border-b px-4 sm:px-7 py-3 transition-all ${
            isCritical
              ? "bg-rose-600 text-white border-rose-700 shadow-sm"
              : "bg-amber-50 text-amber-950 border-amber-300 shadow-2xs"
          }`}
        >
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Left: Icon + Message + Code Badge */}
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div
                className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 ${
                  isCritical
                    ? "bg-rose-900/40 border border-rose-300/30 text-white"
                    : "bg-amber-500 text-white shadow-2xs"
                }`}
              >
                {isCritical ? (
                  <ShieldAlert className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono tracking-wide border ${
                      isCritical
                        ? "bg-rose-950/45 text-white border-rose-200/40"
                        : "bg-amber-200/90 text-amber-950 border-amber-400"
                    }`}
                  >
                    Código: {systemAlert.code}
                  </span>
                  <span
                    className={`text-[11px] font-semibold ${
                      isCritical ? "text-rose-100" : "text-amber-800"
                    }`}
                  >
                    Detectado a las {systemAlert.triggeredAt}
                  </span>
                </div>
                <p
                  className={`text-xs sm:text-sm font-semibold mt-1 leading-snug ${
                    isCritical ? "text-white" : "text-amber-950"
                  }`}
                >
                  {systemAlert.message}
                </p>
              </div>
            </div>

            {/* Right: Functional Action Buttons + Dismiss */}
            <div className="flex flex-wrap items-center gap-2 shrink-0 pl-12 lg:pl-0">
              <button
                type="button"
                id="alert-activate-manual-mode-btn"
                onClick={activateManualModeFromAlert}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer shadow-2xs ${
                  isManualModeActive
                    ? isCritical
                      ? "bg-emerald-500 text-white border border-emerald-300/40"
                      : "bg-emerald-600 text-white border border-emerald-700"
                    : isCritical
                    ? "bg-white hover:bg-rose-50 text-rose-700"
                    : "bg-[#0F172A] hover:bg-slate-800 text-white"
                }`}
              >
                {isManualModeActive ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Modo Manual Activo</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>Activar Modo Manual</span>
                  </>
                )}
              </button>

              <button
                type="button"
                id="alert-report-support-btn"
                onClick={() => {
                  setTicketSubmittedId(null);
                  setSupportModalOpen(true);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold border transition-all cursor-pointer ${
                  isCritical
                    ? "bg-rose-700/80 hover:bg-rose-800 text-white border-rose-300/50"
                    : "bg-white hover:bg-amber-100/80 text-amber-950 border-amber-400"
                }`}
              >
                <Headphones className="h-3.5 w-3.5" />
                <span>Reportar a Soporte</span>
              </button>

              <button
                type="button"
                id="alert-dismiss-btn"
                onClick={dismissSystemAlert}
                title="Ocultar temporalmente"
                aria-label="Ocultar alerta temporalmente"
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  isCritical
                    ? "text-rose-100 hover:text-white hover:bg-rose-700/80"
                    : "text-amber-700 hover:text-amber-950 hover:bg-amber-200/70"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* White-Label Support Report Modal */}
      {supportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-report-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                    isCritical
                      ? "bg-rose-500/20 text-rose-300 border border-rose-400/30"
                      : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                  }`}
                >
                  <Headphones className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="support-report-modal-title"
                    className="text-base font-bold"
                  >
                    Reportar Incidencia a Soporte
                  </h3>
                  <p className="text-xs text-slate-300">
                    Envío prioritario con diagnóstico automático prellenado
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSupportModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Cerrar ventana de soporte"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {ticketSubmittedId ? (
              <div className="p-7 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <span className="inline-block text-[11px] font-bold font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    Ticket #{ticketSubmittedId} • {systemAlert.code}
                  </span>
                  <h4 className="text-lg font-extrabold text-slate-900 mt-2">
                    Reporte enviado a Servicio al Cliente
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-sm mx-auto">
                    Nuestro equipo ya recibió la referencia{" "}
                    <strong className="font-mono text-slate-900">
                      {systemAlert.code}
                    </strong>{" "}
                    para{" "}
                    <strong className="text-slate-900">
                      {currentDataset.businessName}
                    </strong>{" "}
                    y te responderá al correo{" "}
                    <strong className="text-slate-800">
                      {businessConfig.notificationEmail}
                    </strong>
                    .
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSupportModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    Entendido, volver al panel
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-xs font-bold"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Seguimiento por WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="p-6 space-y-4">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Datos prellenados del reporte
                    </span>
                    <span
                      className={`text-xs font-bold font-mono px-2.5 py-0.5 rounded-full border ${
                        isCritical
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-amber-50 text-amber-800 border-amber-300"
                      }`}
                    >
                      Código: {systemAlert.code}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-lg bg-white border border-slate-200/80 px-3 py-2">
                      <span className="text-[10px] font-semibold uppercase text-slate-400 block">
                        Negocio
                      </span>
                      <span className="font-bold text-slate-900">
                        {currentDataset.businessName}
                      </span>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200/80 px-3 py-2">
                      <span className="text-[10px] font-semibold uppercase text-slate-400 block">
                        Correo de respuesta
                      </span>
                      <span className="font-semibold text-slate-800 truncate block">
                        {businessConfig.notificationEmail}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-white border border-slate-200/80 px-3 py-2 text-xs text-slate-700">
                    <span className="text-[10px] font-semibold uppercase text-slate-400 block mb-0.5">
                      Estado reportado
                    </span>
                    {systemAlert.message}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="support-extra-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Comentarios adicionales (opcional)
                  </label>
                  <textarea
                    id="support-extra-notes"
                    rows={3}
                    value={extraNotes}
                    onChange={(e) => setExtraNotes(e.target.value)}
                    placeholder="Ej. Ocurrió hace unos minutos mientras atendíamos clientes..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-hidden resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                      title="Enviar por WhatsApp con mensaje prellenado"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#0D9488]" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                      title="Abrir en tu cliente de correo"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#0D9488]" />
                      <span>Correo</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      title="Copiar código y resumen"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="submit"
                    id="submit-support-report-btn"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Enviar Reporte a Soporte</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
