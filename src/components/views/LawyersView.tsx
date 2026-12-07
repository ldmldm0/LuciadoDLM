"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { LEGAL_SPECIALTIES } from "@/data/industryBoardsData";
import { LegalSpecialty } from "@/types/schema";
import ProfileAvatar from "@/components/ProfileAvatar";
import {
  Briefcase,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Scale,
  Unlock,
  Video,
  Building,
  X,
} from "lucide-react";

export default function LawyersView() {
  const {
    lawyers,
    currentDataset,
    scheduleLegalConsultation,
    releaseLawyerSlot,
  } = useApp();

  const [caseFilter, setCaseFilter] = useState<"Todos" | LegalSpecialty>(
    "Todos"
  );
  const [availabilityFilter, setAvailabilityFilter] = useState<
    "Todos" | "Disponibles ahora" | "Con consultas hoy"
  >("Todos");

  // Modal state: Agendar Consulta
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLawyerId, setSelectedLawyerId] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [caseType, setCaseType] = useState<LegalSpecialty>("Laboral");
  const [caseTitle, setCaseTitle] = useState("");
  const [modality, setModality] = useState<"Presencial" | "Videollamada">(
    "Presencial"
  );
  const [time, setTime] = useState("Hoy 18:00");
  const [isPaid, setIsPaid] = useState(true);

  const availableNowCount = lawyers.filter(
    (l) => l.status === "Disponible"
  ).length;
  const totalConsultationsToday = lawyers.reduce(
    (acc, l) => acc + l.consultationsToday.length,
    0
  );
  const inConsultationCount = lawyers.filter(
    (l) => l.status === "En Consulta"
  ).length;

  const filteredLawyers = lawyers.filter((lawyer) => {
    const matchesCase =
      caseFilter === "Todos" ? true : lawyer.specialty === caseFilter;
    const matchesAvail =
      availabilityFilter === "Disponibles ahora"
        ? lawyer.status === "Disponible"
        : availabilityFilter === "Con consultas hoy"
        ? lawyer.consultationsToday.length > 0
        : true;
    return matchesCase && matchesAvail;
  });

  const openScheduleModal = (lawyerId: string) => {
    const target = lawyers.find((l) => l.id === lawyerId) || lawyers[0];
    setSelectedLawyerId(target.id);
    setCaseType(target.specialty);
    setClientName("");
    setCaseTitle("");
    setModality("Presencial");
    setTime("Hoy 18:00");
    setIsPaid(true);
    setIsModalOpen(true);
  };

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLawyerId || !clientName.trim()) return;
    scheduleLegalConsultation(selectedLawyerId, {
      time,
      clientName: clientName.trim(),
      caseTitle:
        caseTitle.trim() || `Asesoría Especializada (${caseType})`,
      caseType,
      modality,
      isPaid,
    });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="h-8 w-8 rounded-lg bg-[#0F172A] text-teal-400 flex items-center justify-center">
              <Scale className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Abogados y Consultas
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName} • 5 Abogados Titulares
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Filtra casos legales por materia, consulta disponibilidad inmediata del equipo y agenda consultas pagadas presenciales o por videollamada.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openScheduleModal(lawyers[0].id)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>+ Agendar Consulta Legal</span>
        </button>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Equipo Legal Activo
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {lawyers.length} abogados
          </p>
          <span className="text-[11px] text-slate-500">
            5 especialidades jurídicas
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Disponibles Ahora
          </span>
          <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
            {availableNowCount} / {lawyers.length}
          </p>
          <span className="text-[11px] text-slate-500">
            Atención inmediata hoy
          </span>
        </div>

        <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200 shadow-2xs">
          <span className="text-xs font-bold text-amber-900">
            En Consulta Actual
          </span>
          <p className="text-2xl font-extrabold text-amber-800 mt-1">
            {inConsultationCount} en sesión
          </p>
          <span className="text-[11px] text-amber-800 font-medium">
            Atendiendo cliente ahora
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Consultas Agendadas Hoy
          </span>
          <p className="text-2xl font-extrabold text-sky-700 mt-1">
            {totalConsultationsToday} citas
          </p>
          <span className="text-[11px] text-slate-500">
            Presenciales y videollamadas
          </span>
        </div>
      </div>

      {/* Filters Bar: Case Type + Availability */}
      <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Caso:
          </span>
          {(["Todos", ...LEGAL_SPECIALTIES] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setCaseFilter(sp)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                caseFilter === sp
                  ? "bg-[#0F172A] text-white shadow-2xs"
                  : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {sp}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            ["Todos", "Disponibles ahora", "Con consultas hoy"] as const
          ).map((av) => (
            <button
              key={av}
              type="button"
              onClick={() => setAvailabilityFilter(av)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                availabilityFilter === av
                  ? "bg-[#0D9488] text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              {av}
            </button>
          ))}
        </div>
      </div>

      {/* 5-CARD GRID (Equipo de Abogados) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredLawyers.map((lawyer) => {
          const isAvailable = lawyer.status === "Disponible";
          const isInConsult = lawyer.status === "En Consulta";

          const cardBorder = isAvailable
            ? "border-slate-200/90 bg-white hover:border-teal-300"
            : isInConsult
            ? "border-amber-300 bg-amber-50/35"
            : "border-sky-300 bg-sky-50/35";

          const ringTone = isAvailable
            ? "teal"
            : isInConsult
            ? "amber"
            : "sky";

          return (
            <div
              key={lawyer.id}
              className={`rounded-2xl p-5 border shadow-xs flex flex-col justify-between transition-all ${cardBorder}`}
            >
              <div>
                {/* Lawyer Profile Header with Circular Avatar */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <ProfileAvatar
                      avatarId={lawyer.avatarId}
                      name={lawyer.name}
                      size="lg"
                      ringColor={ringTone}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-slate-900 text-teal-400">
                          #{lawyer.number}
                        </span>
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                          {lawyer.name}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] mt-0.5">
                        <Briefcase className="h-3 w-3 text-[#0D9488]" />
                        Especialidad: {lawyer.specialty}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mt-3.5 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                      isAvailable
                        ? "bg-teal-50 text-[#0D9488] border-teal-200"
                        : isInConsult
                        ? "bg-amber-100 text-amber-900 border-amber-300"
                        : "bg-sky-50 text-sky-700 border-sky-200"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isAvailable
                          ? "bg-[#0D9488]"
                          : isInConsult
                          ? "bg-amber-500 animate-pulse"
                          : "bg-sky-600"
                      }`}
                    />
                    {lawyer.status}
                  </span>

                  <span className="text-[11px] font-semibold text-slate-500">
                    {lawyer.consultationsToday.length} consulta(s) hoy
                  </span>
                </div>

                {/* Today's Scheduled Consultations List */}
                <div className="mt-4 space-y-2.5">
                  {lawyer.consultationsToday.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-teal-200 bg-teal-50/40 p-3.5 text-center">
                      <CheckCircle2 className="h-5 w-5 text-[#0D9488] mx-auto mb-1" />
                      <p className="text-xs font-bold text-[#0F766E]">
                        Sin citas pendientes — Disponible ahora
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Listo para recibir casos de {lawyer.specialty}
                      </p>
                    </div>
                  ) : (
                    lawyer.consultationsToday.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl bg-white border border-slate-200/90 p-3 space-y-1.5 shadow-2xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-slate-800">
                            <Clock className="h-3 w-3 text-[#0D9488]" />
                            {c.time} · {c.clientName}
                          </span>
                          {c.isPaid && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 shrink-0">
                              Consulta Pagada
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-medium text-slate-700 leading-snug">
                          {c.caseTitle}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                          <span className="inline-flex items-center gap-1">
                            {c.modality === "Videollamada" ? (
                              <Video className="h-3 w-3 text-sky-600" />
                            ) : (
                              <Building className="h-3 w-3 text-slate-400" />
                            )}
                            {c.modality}
                          </span>
                          <span className="font-semibold text-slate-600">
                            {c.caseType}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Bottom Functional Buttons */}
              <div className="mt-5 pt-3.5 border-t border-slate-200/70 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openScheduleModal(lawyer.id)}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Agendar Consulta
                </button>
                {lawyer.consultationsToday.length > 0 && (
                  <button
                    type="button"
                    onClick={() => releaseLawyerSlot(lawyer.id)}
                    className="py-2 px-3 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    <span>Finalizar / Liberar</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Agendar Consulta */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-schedule-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="legal-schedule-modal-title" className="text-base font-bold">
                    Agendar Consulta Legal
                  </h3>
                  <p className="text-xs text-slate-300">
                    Asigna la consulta directamente al abogado especialista
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSchedule} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Abogado Titular
                </label>
                <select
                  value={selectedLawyerId}
                  onChange={(e) => {
                    setSelectedLawyerId(e.target.value);
                    const found = lawyers.find((l) => l.id === e.target.value);
                    if (found) setCaseType(found.specialty);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  {lawyers.map((l) => (
                    <option key={l.id} value={l.id}>
                      #{l.number} {l.name} ({l.specialty})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nombre del Cliente
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Roberto Castro"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Tipo de Caso
                  </label>
                  <select
                    value={caseType}
                    onChange={(e) =>
                      setCaseType(e.target.value as LegalSpecialty)
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {LEGAL_SPECIALTIES.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Horario
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    <option value="Hoy 15:30">Hoy 15:30</option>
                    <option value="Hoy 16:30">Hoy 16:30</option>
                    <option value="Hoy 17:30">Hoy 17:30</option>
                    <option value="Hoy 18:00">Hoy 18:00</option>
                    <option value="Mañana 10:00">Mañana 10:00</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Asunto / Detalle de la Consulta
                </label>
                <input
                  type="text"
                  required
                  value={caseTitle}
                  onChange={(e) => setCaseTitle(e.target.value)}
                  placeholder="Ej. Revisión de contrato mercantil / Despido laboral"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Modalidad
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(["Presencial", "Videollamada"] as const).map((mod) => (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => setModality(mod)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        modality === mod
                          ? "bg-teal-50 border-[#0D9488] text-[#0F766E]"
                          : "bg-slate-50 border-slate-200 text-slate-600"
                      }`}
                    >
                      {mod}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPaid}
                  onChange={(e) => setIsPaid(e.target.checked)}
                  className="rounded accent-[#0D9488]"
                />
                <span>Marcar como Consulta Pagada ($95 USD)</span>
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  Confirmar Consulta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
