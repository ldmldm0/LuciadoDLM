"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  TemplateCategory,
  TemplateStatus,
  WhatsAppTemplateButton,
} from "@/types/schema";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  MessageSquarePlus,
  Phone,
  Plus,
  RefreshCw,
  Reply,
  Send,
  Trash2,
  X,
  XCircle,
} from "lucide-react";

const CATEGORY_OPTIONS: TemplateCategory[] = [
  "Utilidad",
  "Marketing",
  "Autenticación",
];

const LANGUAGE_OPTIONS = [
  "Español (ES)",
  "Español (MX)",
  "Español (CL)",
  "Inglés (EN)",
];

const STATUS_FILTERS: ("Todas" | TemplateStatus)[] = [
  "Todas",
  "Aprobada",
  "Pendiente",
  "Rechazada",
];

export default function TemplatesView() {
  const {
    whatsappTemplates,
    currentDataset,
    createWhatsAppTemplate,
    updateWhatsAppTemplateStatus,
    deleteWhatsAppTemplate,
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<"Todas" | TemplateStatus>(
    "Todas"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Builder form state
  const [tplName, setTplName] = useState("");
  const [tplCategory, setTplCategory] = useState<TemplateCategory>("Utilidad");
  const [tplLanguage, setTplLanguage] = useState("Español (ES)");
  const [tplBody, setTplBody] = useState(
    "Hola {{1}}, te recordamos tu cita en {{2}}. Responde para confirmar o reprogramar."
  );
  const [tplButtons, setTplButtons] = useState<WhatsAppTemplateButton[]>([
    { id: "init-b1", type: "Respuesta rápida", label: "Confirmar" },
  ]);
  const [newBtnType, setNewBtnType] =
    useState<WhatsAppTemplateButton["type"]>("Respuesta rápida");
  const [newBtnLabel, setNewBtnLabel] = useState("");
  const [newBtnValue, setNewBtnValue] = useState("");

  const approvedCount = whatsappTemplates.filter(
    (t) => t.status === "Aprobada"
  ).length;
  const pendingCount = whatsappTemplates.filter(
    (t) => t.status === "Pendiente"
  ).length;
  const rejectedCount = whatsappTemplates.filter(
    (t) => t.status === "Rechazada"
  ).length;

  const filtered = whatsappTemplates.filter((t) =>
    statusFilter === "Todas" ? true : t.status === statusFilter
  );

  const insertVariable = (num: number) => {
    setTplBody((prev) => `${prev}${prev.endsWith(" ") || !prev ? "" : " "}{{${num}}}`);
  };

  const handleAddButton = () => {
    if (!newBtnLabel.trim() || tplButtons.length >= 3) return;
    setTplButtons((prev) => [
      ...prev,
      {
        id: `btn-${Date.now()}`,
        type: newBtnType,
        label: newBtnLabel.trim(),
        value: newBtnValue.trim() || undefined,
      },
    ]);
    setNewBtnLabel("");
    setNewBtnValue("");
  };

  const handleRemoveButton = (id: string) => {
    setTplButtons((prev) => prev.filter((b) => b.id !== id));
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplName.trim() || !tplBody.trim()) return;
    createWhatsAppTemplate({
      name: tplName,
      category: tplCategory,
      language: tplLanguage,
      body: tplBody.trim(),
      buttons: tplButtons,
    });
    setTplName("");
    setTplCategory("Utilidad");
    setTplLanguage("Español (ES)");
    setTplBody(
      "Hola {{1}}, te recordamos tu cita en {{2}}. Responde para confirmar o reprogramar."
    );
    setTplButtons([
      { id: "init-b1", type: "Respuesta rápida", label: "Confirmar" },
    ]);
    setIsModalOpen(false);
  };

  const renderPreviewText = (body: string) =>
    body
      .replace(/\{\{1\}\}/g, "Juan Pérez")
      .replace(/\{\{2\}\}/g, currentDataset.businessName)
      .replace(/\{\{3\}\}/g, "16:00 hrs");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Plantillas de WhatsApp
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Crea mensajes oficiales con variables y botones interactivos, envíalos a revisión y úsalos directamente desde Conversaciones.
          </p>
        </div>

        <button
          type="button"
          id="open-create-template-btn"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>+ Nueva Plantilla</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Plantillas Aprobadas
            </span>
            <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
              {approvedCount}
            </p>
            <span className="text-xs text-slate-500 mt-0.5 block">
              Listas para enviar desde el chat
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              En Revisión (Pendientes)
            </span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {pendingCount}
            </p>
            <span className="text-xs text-slate-500 mt-0.5 block">
              Verificación habitual en minutos
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Rechazadas
            </span>
            <p className="text-2xl font-extrabold text-rose-600 mt-1">
              {rejectedCount}
            </p>
            <span className="text-xs text-slate-500 mt-0.5 block">
              Ajustables para reenviar a revisión
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
            <XCircle className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTERS.map((st) => {
          const active = statusFilter === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                active
                  ? "bg-[#0F172A] text-white border-[#0F172A] shadow-2xs"
                  : "bg-white text-slate-600 border-slate-200 hover:border-teal-300 hover:text-slate-900"
              }`}
            >
              {st}
            </button>
          );
        })}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((tpl) => {
          const statusStyle =
            tpl.status === "Aprobada"
              ? "bg-teal-50 text-[#0F766E] border-teal-200"
              : tpl.status === "Pendiente"
              ? "bg-amber-50 text-amber-800 border-amber-300"
              : "bg-rose-50 text-rose-700 border-rose-200";

          return (
            <div
              key={tpl.id}
              className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5 flex flex-col justify-between gap-4 hover:border-teal-200 transition-all"
            >
              <div className="space-y-3">
                {/* Top Row: Name + Status */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <FileText className="h-4 w-4 text-[#0D9488] shrink-0" />
                      <h3 className="text-sm font-bold font-mono text-slate-900 truncate">
                        {tpl.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap text-[11px] text-slate-500">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                        {tpl.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe className="h-3 w-3 text-slate-400" />
                        {tpl.language}
                      </span>
                      <span>• {tpl.updatedAt}</span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border shrink-0 ${statusStyle}`}
                  >
                    {tpl.status === "Aprobada" && (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    {tpl.status === "Pendiente" && (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    {tpl.status === "Rechazada" && (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    <span>{tpl.status}</span>
                  </span>
                </div>

                {/* WhatsApp Bubble Preview */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5">
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {tpl.body}
                  </p>
                  {tpl.buttons.length > 0 && (
                    <div className="pt-2 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                      {tpl.buttons.map((btn) => (
                        <span
                          key={btn.id}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-teal-200 text-[#0F766E] text-[11px] font-semibold"
                        >
                          {btn.type === "Respuesta rápida" && (
                            <Reply className="h-3 w-3" />
                          )}
                          {btn.type === "Enlace web" && (
                            <ExternalLink className="h-3 w-3" />
                          )}
                          {btn.type === "Llamar" && (
                            <Phone className="h-3 w-3" />
                          )}
                          <span>{btn.label}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Rejection reason if rejected */}
                {tpl.status === "Rechazada" && tpl.rejectionReason && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 flex items-start gap-2 text-xs text-rose-800">
                    <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{tpl.rejectionReason}</span>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {tpl.status === "Pendiente" && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          updateWhatsAppTemplateStatus(tpl.id, "Aprobada")
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-[#0D9488] text-[#0F766E] hover:text-white border border-teal-200 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Simular Aprobación
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateWhatsAppTemplateStatus(tpl.id, "Rechazada")
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Simular Rechazo
                      </button>
                    </>
                  )}
                  {tpl.status === "Rechazada" && (
                    <button
                      type="button"
                      onClick={() =>
                        updateWhatsAppTemplateStatus(tpl.id, "Pendiente")
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-[#0D9488] text-white text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Reenviar a Revisión</span>
                    </button>
                  )}
                  {tpl.status === "Aprobada" && (
                    <span className="text-[11px] font-semibold text-[#0D9488]">
                      ✓ Disponible para envío en Conversaciones
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => deleteWhatsAppTemplate(tpl.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Eliminar plantilla"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
            No hay plantillas en estado <strong>{statusFilter}</strong>. Crea una nueva plantilla y envíala a revisión.
          </div>
        )}
      </div>

      {/* Create Template Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-template-modal-title"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <MessageSquarePlus className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="create-template-modal-title"
                    className="text-base font-bold"
                  >
                    Crear Plantilla de WhatsApp
                  </h3>
                  <p className="text-xs text-slate-300">
                    Define variables dinámicas, botones interactivos y envíala a revisión
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Cerrar creador de plantilla"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nombre de plantilla
                  </label>
                  <input
                    type="text"
                    required
                    value={tplName}
                    onChange={(e) => setTplName(e.target.value)}
                    placeholder="ej. recordatorio_cita"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Categoría
                  </label>
                  <select
                    value={tplCategory}
                    onChange={(e) =>
                      setTplCategory(e.target.value as TemplateCategory)
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Idioma
                  </label>
                  <select
                    value={tplLanguage}
                    onChange={(e) => setTplLanguage(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Body with variable helpers */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700">
                    Cuerpo del mensaje (soporta variables)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400">
                      Insertar variable:
                    </span>
                    {[1, 2, 3].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => insertVariable(num)}
                        className="px-2 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-[11px] font-mono font-bold cursor-pointer"
                      >
                        {`{{${num}}}`}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={3}
                  required
                  value={tplBody}
                  onChange={(e) => setTplBody(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                />
              </div>

              {/* Interactive Buttons Builder */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-700">
                  Botones interactivos (máximo 3)
                </label>

                {tplButtons.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tplButtons.map((btn) => (
                      <span
                        key={btn.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 text-[#0F766E] border border-teal-200 text-xs font-semibold"
                      >
                        <span>
                          {btn.type}: <strong>{btn.label}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveButton(btn.id)}
                          className="text-teal-700 hover:text-rose-600 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {tplButtons.length < 3 && (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <select
                      value={newBtnType}
                      onChange={(e) =>
                        setNewBtnType(
                          e.target.value as WhatsAppTemplateButton["type"]
                        )
                      }
                      className="sm:col-span-4 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800"
                    >
                      <option value="Respuesta rápida">Respuesta rápida</option>
                      <option value="Enlace web">Enlace web</option>
                      <option value="Llamar">Llamar</option>
                    </select>
                    <input
                      type="text"
                      value={newBtnLabel}
                      onChange={(e) => setNewBtnLabel(e.target.value)}
                      placeholder="Texto del botón (ej. Confirmar cita)"
                      className="sm:col-span-5 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={handleAddButton}
                      className="sm:col-span-3 inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold py-2 px-3 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Agregar</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Live WhatsApp Bubble Preview */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Vista previa en WhatsApp (con variables de ejemplo)
                </span>
                <div className="max-w-md rounded-2xl rounded-tl-xs bg-white border border-slate-200 p-3.5 shadow-2xs space-y-2.5">
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {renderPreviewText(tplBody)}
                  </p>
                  {tplButtons.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {tplButtons.map((b) => (
                        <span
                          key={b.id}
                          className="text-[11px] font-bold text-[#0D9488] bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200"
                        >
                          {b.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="submit-new-template-btn"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Enviar a Revisión</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
