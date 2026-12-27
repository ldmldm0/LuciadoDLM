"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  BellRing,
  Bot,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  Image as ImageIcon,
  Lock,
  Mail,
  MessageCircle,
  PhoneForwarded,
  Save,
  Send,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  WifiOff,
  Wrench,
} from "lucide-react";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function SettingsView() {
  const {
    businessConfig,
    updateBusinessConfig,
    agentConfig,
    updateAssistantName,
    openOnboarding,
    activeIndustry,
    businessFiles,
    addBusinessFile,
    removeBusinessFile,
    systemAlert,
    isSystemAlertDismissed,
    triggerSystemAlert,
    reopenSystemAlert,
    showToast,
  } = useApp();

  const [formState, setFormState] = useState(businessConfig);
  const [assistantNameDraft, setAssistantNameDraft] = useState(
    agentConfig.assistantName
  );
  const [alertSimOpen, setAlertSimOpen] = useState(false);

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          addBusinessFile({
            name: file.name,
            fileType: "image",
            sizeLabel: formatFileSize(file.size),
            category: "Foto del negocio",
            previewUrl:
              typeof reader.result === "string" ? reader.result : undefined,
          });
        };
        reader.readAsDataURL(file);
      } else {
        addBusinessFile({
          name: file.name,
          fileType: "pdf",
          sizeLabel: formatFileSize(file.size),
          category: "Catálogo / PDF",
        });
      }
    });
  };

  useEffect(() => {
    setFormState(businessConfig);
    setAssistantNameDraft(agentConfig.assistantName);
  }, [
    activeIndustry,
    businessConfig.businessName,
    businessConfig.notificationEmail,
    agentConfig.assistantName,
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessConfig(formState);
    if (assistantNameDraft.trim()) {
      updateAssistantName(assistantNameDraft.trim());
    }
    showToast(
      `Configuración de "${formState.businessName}" y asistente "${assistantNameDraft.trim()}" guardados correctamente.`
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
            Edita los datos comerciales de tu negocio, el nombre de tu Asistente IA, canales conectados y alertas de saldo bajo.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start">
          <button
            type="button"
            onClick={openOnboarding}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#0D9488]" />
            <span>Asistente de bienvenida</span>
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-xs transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Guardar Cambios</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Business Data, Editable AI Name & Low Balance Alert (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Identidad del Negocio y Asistente IA
                </h3>
                <p className="text-xs text-slate-500">
                  Se refleja en tiempo real en el encabezado y en las conversaciones del chat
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
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-assistant-name"
                  className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1"
                >
                  <Bot className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Nombre del Asistente IA</span>
                </label>
                <input
                  id="settings-assistant-name"
                  type="text"
                  value={assistantNameDraft}
                  onChange={(e) => setAssistantNameDraft(e.target.value)}
                  placeholder="Ej. Sofía · Recepcionista IA"
                  className="w-full rounded-xl border border-teal-200 bg-teal-50/30 px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Especialidad / Giro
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
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Correo para Notificaciones</span>
                </label>
                <input
                  type="email"
                  value={formState.notificationEmail}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      notificationEmail: e.target.value,
                    })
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
                    setFormState({
                      ...formState,
                      address: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Low Balance Threshold ($10 USD default) */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Alerta Automática de Saldo Bajo ($10 USD)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Aviso por correo y WhatsApp para evitar pausas del asistente
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
                Alerta Activa
              </span>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <label className="text-sm font-bold text-slate-900 block">
                    Enviar aviso automático cuando el saldo baje de:
                  </label>
                  <span className="text-xs text-slate-500">
                    Se notifica al correo <strong>{formState.notificationEmail}</strong> y por WhatsApp
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-teal-300 text-[#0D9488] font-extrabold text-lg shrink-0">
                  <span>$</span>
                  <input
                    type="number"
                    min="5"
                    max="50"
                    step="1"
                    value={formState.lowBalanceThresholdUsd}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        lowBalanceThresholdUsd: Number(e.target.value),
                      })
                    }
                    className="w-14 text-right focus:outline-hidden"
                    aria-label="Umbral de saldo bajo en USD"
                  />
                  <span className="text-xs font-bold text-slate-500">USD</span>
                </div>
              </div>

              <input
                type="range"
                min="5"
                max="30"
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
                        `Alerta de prueba enviada a ${formState.notificationEmail} y WhatsApp ${formState.lowBalanceNotifyPhone} (umbral $${formState.lowBalanceThresholdUsd.toFixed(2)} USD).`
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

        {/* Right Column: WhatsApp & Voice Line Connections (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Conexión Oficial de WhatsApp
                  </h3>
                  <p className="text-xs text-slate-500">
                    Línea oficial conectada a tu bandeja omnicanal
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
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3 text-slate-400" />
                    <span>Número de Teléfono / WhatsApp del Negocio</span>
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                    Solo lectura
                  </span>
                </label>
                <input
                  type="text"
                  id="settings-whatsapp-phone-readonly"
                  value={formState.whatsappPhone}
                  readOnly
                  aria-readonly="true"
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm font-mono text-slate-600 cursor-not-allowed select-all focus:outline-hidden"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Número oficial verificado. Para solicitar un cambio contacta a soporte.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ID de Cuenta WhatsApp
                </label>
                <input
                  type="text"
                  value={formState.whatsappBusinessId}
                  readOnly
                  aria-readonly="true"
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm font-mono text-slate-600 cursor-not-allowed focus:outline-hidden"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                Estado del número:{" "}
                <strong className="text-slate-800">Calidad Alta (Verde)</strong>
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
                  : "Reconectar línea"}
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
                    Línea de Llamadas Telefónicas IA
                  </h3>
                  <p className="text-xs text-slate-500">
                    Modo de recepción telefónica de tu negocio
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
                        : "Número dedicado atendido 100% por tu asistente de voz IA."}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3 text-slate-400" />
                    <span>Teléfono del Negocio</span>
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                    Solo lectura
                  </span>
                </label>
                <input
                  type="text"
                  value={formState.voiceForwardFrom}
                  readOnly
                  aria-readonly="true"
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-mono text-slate-600 cursor-not-allowed focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3 text-slate-400" />
                    <span>Número Virtual Asignado</span>
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                    Solo lectura
                  </span>
                </label>
                <input
                  type="text"
                  value={formState.voiceVirtualNumber}
                  readOnly
                  aria-readonly="true"
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-mono text-slate-600 cursor-not-allowed focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Files, Photos & PDF Catalogs Manager */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center shrink-0">
              <ImageIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Archivos, Fotos y Catálogos del Negocio
              </h3>
              <p className="text-xs text-slate-500">
                Sube imágenes o PDFs (catálogos, menús, fichas, fotos de tus instalaciones) para adjuntarlos a las Preguntas Frecuentes del asistente
              </p>
            </div>
          </div>

          <label
            htmlFor="settings-media-file-upload"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold px-4 py-2.5 shadow-xs transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <Upload className="h-4 w-4" />
            <span>Subir Fotos o PDF</span>
            <input
              id="settings-media-file-upload"
              type="file"
              accept="image/*,.pdf"
              multiple
              className="sr-only"
              onChange={(e) => {
                handleFilesSelected(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>

        {/* Drag/Click Upload Dropzone */}
        <label
          htmlFor="settings-media-dropzone-input"
          className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border-2 border-dashed border-teal-200 bg-teal-50/30 hover:bg-teal-50/60 px-5 py-4 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white border border-teal-200 text-[#0D9488] flex items-center justify-center shrink-0">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-800">
                Haz clic para seleccionar fotos (PNG, JPG, WebP) o documentos PDF
              </p>
              <p className="text-[11px] text-slate-500">
                Quedan disponibles al instante en la biblioteca y en las Preguntas Frecuentes del Agente IA Conversacional
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#0F766E] bg-white px-3 py-1.5 rounded-lg border border-teal-200 shrink-0">
            {businessFiles.length} archivo(s)
          </span>
          <input
            id="settings-media-dropzone-input"
            type="file"
            accept="image/*,.pdf"
            multiple
            className="sr-only"
            onChange={(e) => {
              handleFilesSelected(e.target.files);
              e.target.value = "";
            }}
          />
        </label>

        {/* Uploaded Files Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {businessFiles.map((file) => (
            <div
              key={file.id}
              className="rounded-xl border border-slate-200/90 bg-slate-50/60 overflow-hidden flex flex-col justify-between group hover:border-teal-300 transition-all"
            >
              {file.fileType === "image" && file.previewUrl ? (
                <div className="h-32 w-full bg-slate-900 overflow-hidden relative">
                  <img
                    src={file.previewUrl}
                    alt={file.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-950/75 text-white">
                    Imagen
                  </span>
                </div>
              ) : (
                <div className="h-32 w-full bg-slate-100 flex flex-col items-center justify-center gap-2 border-b border-slate-200/70">
                  <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
                    <FileText className="h-6 w-6" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    Documento PDF
                  </span>
                </div>
              )}

              <div className="p-3.5 flex items-start justify-between gap-2 bg-white">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {file.sizeLabel} • {file.uploadedAt}
                  </p>
                  {file.category && (
                    <span className="inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-[#0F766E] border border-teal-200/70">
                      {file.category}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeBusinessFile(file.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  title="Eliminar archivo"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Discrete Collapsible Demo Block: Prueba de Alertas del Sistema (Modo Demo) */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
        <button
          type="button"
          id="toggle-alert-simulator-btn"
          onClick={() => setAlertSimOpen((prev) => !prev)}
          aria-expanded={alertSimOpen}
          className="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-8 w-8 rounded-xl bg-slate-100 text-slate-600 border border-slate-200 flex items-center justify-center shrink-0">
              <Wrench className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-800">
                Prueba de Alertas del Sistema (Modo Demo)
              </h3>
              <p className="text-xs text-slate-500">
                Simula estados de servicio para demostrar cómo reacciona el panel ante incidencias
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                !systemAlert
                  ? "bg-teal-50 text-[#0D9488] border-teal-200"
                  : systemAlert.severity === "critical"
                  ? "bg-rose-50 text-rose-700 border-rose-200 font-mono"
                  : "bg-amber-50 text-amber-800 border-amber-300 font-mono"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  !systemAlert
                    ? "bg-[#0D9488]"
                    : systemAlert.severity === "critical"
                    ? "bg-rose-600"
                    : "bg-amber-500"
                }`}
              />
              {!systemAlert
                ? "Sistema Normal (OK)"
                : `Alerta: ${systemAlert.code}${
                    isSystemAlertDismissed ? " (oculta)" : ""
                  }`}
            </span>

            {alertSimOpen ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </div>
        </button>

        {alertSimOpen && (
          <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-600">
                Selecciona un escenario para activar o limpiar el banner global en la parte superior del panel:
              </p>
              {systemAlert && isSystemAlertDismissed && (
                <button
                  type="button"
                  onClick={reopenSystemAlert}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Volver a mostrar banner ({systemAlert.code})</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              {/* 1. Sistema Normal (Todo OK) */}
              <button
                type="button"
                id="sim-alert-ok-btn"
                onClick={() => triggerSystemAlert("OK")}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  !systemAlert
                    ? "bg-teal-50/80 border-[#0D9488] ring-2 ring-[#0D9488]/15"
                    : "bg-white border-slate-200 hover:border-teal-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="h-7 w-7 rounded-lg bg-teal-100 text-[#0D9488] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-[#0F766E]">
                    Todo OK
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Simular Sistema Normal (Todo OK)
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Oculta cualquier banner de alerta activo.
                  </span>
                </div>
              </button>

              {/* 2. Caída de IA (ERR-010A) */}
              <button
                type="button"
                id="sim-alert-err-010a-btn"
                onClick={() => triggerSystemAlert("ERR-010A")}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  systemAlert?.code === "ERR-010A"
                    ? "bg-rose-50 border-rose-500 ring-2 ring-rose-500/15"
                    : "bg-white border-slate-200 hover:border-rose-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="h-7 w-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                    <ShieldAlert className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                    ERR-010A
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Simular Caída de IA (ERR-010A)
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Banner rojo: asistente pausado temporalmente.
                  </span>
                </div>
              </button>

              {/* 3. Falla de Conexión (ERR-012C) */}
              <button
                type="button"
                id="sim-alert-err-012c-btn"
                onClick={() => triggerSystemAlert("ERR-012C")}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  systemAlert?.code === "ERR-012C"
                    ? "bg-rose-50 border-rose-500 ring-2 ring-rose-500/15"
                    : "bg-white border-slate-200 hover:border-rose-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="h-7 w-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                    <WifiOff className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                    ERR-012C
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Simular Falla de Conexión (ERR-012C)
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Banner rojo: problema de conexión con código de soporte.
                  </span>
                </div>
              </button>

              {/* 4. Falla de Agenda (ERR-030D) */}
              <button
                type="button"
                id="sim-alert-err-030d-btn"
                onClick={() => triggerSystemAlert("ERR-030D")}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  systemAlert?.code === "ERR-030D"
                    ? "bg-amber-50 border-amber-500 ring-2 ring-amber-500/15"
                    : "bg-white border-slate-200 hover:border-amber-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="h-7 w-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <CalendarClock className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    ERR-030D
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Simular Falla de Agenda (ERR-030D)
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Banner ámbar: retraso en sincronización del calendario.
                  </span>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
