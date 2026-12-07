"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  PROPERTY_CATEGORIES,
  PROPERTY_VISIT_SLOTS,
  REAL_ESTATE_ADVISORS,
} from "@/data/industryBoardsData";
import { PropertyCategory } from "@/types/schema";
import ProfileAvatar from "@/components/ProfileAvatar";
import {
  Building2,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Eye,
  Lock,
  Unlock,
  User,
  Users,
  X,
} from "lucide-react";

export default function RealEstateView() {
  const {
    realEstateProperties,
    currentDataset,
    schedulePropertyVisit,
    releasePropertyVisit,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<
    "Todos" | PropertyCategory
  >("Todos");

  // Modal state: Agendar Visita (with optional Real Estate Advisor)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>("");
  const [visitorName, setVisitorName] = useState("");
  const [timeSlot, setTimeSlot] = useState(PROPERTY_VISIT_SLOTS[3]);
  const [advisorId, setAdvisorId] = useState<string>(""); // "" = Sin asignar / Libre
  const [notes, setNotes] = useState("");
  const [markNegotiation, setMarkNegotiation] = useState(false);

  const availableProps = realEstateProperties.filter(
    (p) => p.status === "Disponible para Visita"
  );
  const scheduledCount = realEstateProperties.filter(
    (p) => p.status === "Visita Agendada"
  ).length;
  const negotiationCount = realEstateProperties.filter(
    (p) => p.status === "En Negociación / Apartada"
  ).length;
  const totalInterested = realEstateProperties.reduce(
    (acc, p) => acc + p.interestedCount,
    0
  );

  const filteredProperties = realEstateProperties.filter((p) =>
    categoryFilter === "Todos" ? true : p.building === categoryFilter
  );

  const openVisitModal = (preselectedId?: string) => {
    const targetId =
      preselectedId ||
      availableProps[0]?.id ||
      realEstateProperties[0]?.id ||
      "";
    setSelectedPropertyId(targetId);
    setVisitorName("");
    setTimeSlot(PROPERTY_VISIT_SLOTS[3]);
    setAdvisorId("");
    setNotes("");
    setMarkNegotiation(false);
    setIsModalOpen(true);
  };

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPropertyId || !visitorName.trim()) return;
    const chosenAdvisor = REAL_ESTATE_ADVISORS.find((a) => a.id === advisorId);

    schedulePropertyVisit(
      selectedPropertyId,
      {
        visitorName: visitorName.trim(),
        timeSlot,
        advisorId: chosenAdvisor?.id,
        advisorName: chosenAdvisor?.name,
        advisorAvatarId: chosenAdvisor?.avatarId,
        notes: notes.trim() || undefined,
      },
      markNegotiation
    );
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="h-8 w-8 rounded-lg bg-[#0F172A] text-teal-400 flex items-center justify-center">
              <Building2 className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Propiedades y Visitas
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName} • 8 Unidades
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Control de edificios, departamentos y casas con conteo de interesados, horarios de recorrido y asignación opcional de asesor inmobiliario.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openVisitModal()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>+ Agendar Nueva Visita</span>
        </button>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Disponibles para Visita
          </span>
          <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
            {availableProps.length} / {realEstateProperties.length}
          </p>
          <span className="text-[11px] text-slate-500">
            Listas para agendar recorrido
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Visitas Agendadas Hoy
          </span>
          <p className="text-2xl font-extrabold text-sky-700 mt-1">
            {scheduledCount} propiedades
          </p>
          <span className="text-[11px] text-slate-500">
            Con horario bloqueado
          </span>
        </div>

        <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200 shadow-2xs">
          <span className="text-xs font-bold text-amber-900">
            En Negociación / Apartada
          </span>
          <p className="text-2xl font-extrabold text-amber-800 mt-1">
            {negotiationCount} unidades
          </p>
          <span className="text-[11px] text-amber-800 font-medium">
            Oferta o depósito en curso
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Total Interesados Activos
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {totalInterested} personas
          </p>
          <span className="text-[11px] text-slate-500">
            Prospectos calificados por IA
          </span>
        </div>
      </div>

      {/* Building / Type Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["Todos", ...PROPERTY_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                categoryFilter === cat
                  ? "bg-[#0F172A] text-white shadow-2xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0D9488]" /> Disponible
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" /> Visita Agendada
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> En Negociación
          </span>
        </div>
      </div>

      {/* 8-CARD GRID (Edificios, Pisos y Propiedades) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredProperties.map((prop) => {
          const isAvailable = prop.status === "Disponible para Visita";
          const isScheduled = prop.status === "Visita Agendada";
          const isNegotiation = prop.status === "En Negociación / Apartada";

          const cardBorder = isAvailable
            ? "border-slate-200/90 bg-white hover:border-teal-300"
            : isScheduled
            ? "border-sky-300 bg-sky-50/40"
            : "border-amber-300 bg-amber-50/40";

          return (
            <div
              key={prop.id}
              className={`rounded-2xl p-4 border shadow-xs flex flex-col justify-between transition-all ${cardBorder}`}
            >
              <div>
                {/* Property Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] block">
                      {prop.building}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-snug mt-0.5">
                      {prop.unitLabel}
                    </h3>
                  </div>
                  <span className="text-[11px] font-extrabold font-mono text-slate-800 bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg shrink-0">
                    {prop.priceLabel}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 mt-1">{prop.specs}</p>

                {/* Highlighted Interested Counter Badge */}
                <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold">
                  <Eye className="h-3 w-3 text-teal-400 shrink-0" />
                  <span>
                    {prop.interestedCount === 0
                      ? "0 interesados"
                      : `${prop.interestedCount} interesados${
                          prop.visitsTodayCount > 0
                            ? ` · ${prop.visitsTodayCount} visita${
                                prop.visitsTodayCount > 1 ? "s" : ""
                              } hoy`
                            : ""
                        }`}
                  </span>
                </div>

                {/* Status / Visit Box */}
                <div className="mt-3">
                  {isAvailable ? (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 text-xs font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Disponible para Visita</span>
                    </div>
                  ) : (
                    <div
                      className={`rounded-xl p-3 border space-y-2 ${
                        isScheduled
                          ? "bg-white border-sky-200"
                          : "bg-white border-amber-300"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${
                          isScheduled ? "text-sky-700" : "text-amber-800"
                        }`}
                      >
                        <Lock className="h-3 w-3 shrink-0" />
                        {isScheduled
                          ? `Visita Agendada ${prop.visit?.timeSlot}`
                          : "En Negociación / Apartada"}
                      </span>

                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5 truncate">
                        <User className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                        <span className="truncate">
                          {prop.visit?.visitorName}
                        </span>
                      </p>

                      {prop.visit?.timeSlot && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                          <Clock className="h-3 w-3 text-amber-600" />
                          Horario: {prop.visit.timeSlot}
                        </span>
                      )}

                      {/* Optional Real Estate Advisor Mini Pill with Circular Avatar */}
                      <div className="pt-1.5 border-t border-slate-100">
                        {prop.visit?.advisorName &&
                        prop.visit?.advisorAvatarId ? (
                          <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-teal-50 border border-teal-200/80 max-w-full">
                            <ProfileAvatar
                              avatarId={prop.visit.advisorAvatarId}
                              name={prop.visit.advisorName}
                              size="sm"
                              ringColor="teal"
                            />
                            <span className="text-[11px] font-bold text-[#0F766E] truncate">
                              Asesor: {prop.visit.advisorName}
                            </span>
                          </div>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-semibold">
                            <Users className="h-3 w-3" />
                            Sin asesor asignado
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Functional Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-200/70">
                {isAvailable ? (
                  <button
                    type="button"
                    onClick={() => openVisitModal(prop.id)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Agendar Visita
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openVisitModal(prop.id)}
                      className="flex-1 py-2 px-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Agendar Visita
                    </button>
                    <button
                      type="button"
                      onClick={() => releasePropertyVisit(prop.id)}
                      className="flex-1 py-2 px-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Unlock className="h-3 w-3" />
                      <span>Finalizar / Liberar</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Agendar Visita (with Optional Real Estate Advisor Selector) */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-visit-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="property-visit-modal-title" className="text-base font-bold">
                    Agendar Visita a Propiedad
                  </h3>
                  <p className="text-xs text-slate-300">
                    Suma un interesado, bloquea horario y asigna asesor opcional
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

            <form onSubmit={handleScheduleVisit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Propiedad / Unidad
                </label>
                <select
                  value={selectedPropertyId}
                  onChange={(e) => setSelectedPropertyId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  {realEstateProperties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.building} · {p.unitLabel} ({p.priceLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nombre del Interesado / Visitante
                </label>
                <input
                  type="text"
                  required
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Ej. Arq. Daniela Méndez"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Horario de Visita
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {PROPERTY_VISIT_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Asignar asesor inmobiliario (Opcional)
                  </label>
                  <select
                    value={advisorId}
                    onChange={(e) => setAdvisorId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    <option value="">Sin asignar / Libre</option>
                    {REAL_ESTATE_ADVISORS.map((adv) => (
                      <option key={adv.id} value={adv.id}>
                        {adv.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Notas del Interesado (Opcional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Crédito bancario aprobado / Pago de contado..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={markNegotiation}
                  onChange={(e) => setMarkNegotiation(e.target.checked)}
                  className="rounded accent-[#0D9488]"
                />
                <span>Marcar unidad como &quot;En Negociación / Apartada&quot;</span>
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
                  Confirmar Visita
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
