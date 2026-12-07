"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { BARBER_SERVICES } from "@/data/industryBoardsData";
import ProfileAvatar from "@/components/ProfileAvatar";
import {
  CalendarPlus,
  CheckCircle2,
  Clock,
  Scissors,
  Unlock,
  Users,
  X,
} from "lucide-react";

export default function BarbersView() {
  const {
    barbers,
    currentDataset,
    scheduleBarberAppointment,
    releaseBarberChair,
  } = useApp();

  const [availabilityFilter, setAvailabilityFilter] = useState<
    "Todos" | "Disponibles ahora" | "Con citas hoy"
  >("Todos");

  // Modal state: Agendar con este Barbero
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBarberId, setSelectedBarberId] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [serviceName, setServiceName] = useState(BARBER_SERVICES[0].name);
  const [time, setTime] = useState("Hoy 17:30");
  const [startNow, setStartNow] = useState(false);

  const availableNowCount = barbers.filter(
    (b) => b.status === "Disponible"
  ).length;
  const busyNowCount = barbers.filter(
    (b) => b.status === "Atendiendo ahora"
  ).length;
  const totalAppointmentsToday = barbers.reduce(
    (acc, b) => acc + b.appointmentsToday.length,
    0
  );

  const filteredBarbers = barbers.filter((b) => {
    if (availabilityFilter === "Disponibles ahora") {
      return b.status === "Disponible";
    }
    if (availabilityFilter === "Con citas hoy") {
      return b.appointmentsToday.length > 0;
    }
    return true;
  });

  const openScheduleModal = (barberId: string) => {
    setSelectedBarberId(barberId);
    setClientName("");
    setServiceName(BARBER_SERVICES[0].name);
    setTime("Hoy 17:30");
    setStartNow(false);
    setIsModalOpen(true);
  };

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBarberId || !clientName.trim()) return;
    const svc =
      BARBER_SERVICES.find((s) => s.name === serviceName) || BARBER_SERVICES[0];

    scheduleBarberAppointment(
      selectedBarberId,
      {
        time,
        clientName: clientName.trim(),
        service: svc.name,
        priceUsd: svc.priceUsd,
      },
      startNow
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
              <Scissors className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Barberos y Turnos
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              Equipo Activo: {barbers.length} Barberos
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Control de sillas, turnos agendados hoy por barbero y asignación rápida para {currentDataset.businessName}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openScheduleModal(barbers[0].id)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>+ Agendar Nuevo Turno</span>
        </button>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Equipo Activo
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {barbers.length} Barberos
          </p>
          <span className="text-[11px] text-slate-500">
            5 sillas operativas hoy
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Disponibles Ahora
          </span>
          <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
            {availableNowCount} / {barbers.length}
          </p>
          <span className="text-[11px] text-slate-500">
            Sillas libres para atención inmediata
          </span>
        </div>

        <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200 shadow-2xs">
          <span className="text-xs font-bold text-amber-900">
            Atendiendo Ahora
          </span>
          <p className="text-2xl font-extrabold text-amber-800 mt-1">
            {busyNowCount} en silla
          </p>
          <span className="text-[11px] text-amber-800 font-medium">
            Servicio en curso
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Citas Agendadas Hoy
          </span>
          <p className="text-2xl font-extrabold text-sky-700 mt-1">
            {totalAppointmentsToday} turnos
          </p>
          <span className="text-[11px] text-slate-500">
            Confirmados vía WhatsApp y Voz IA
          </span>
        </div>
      </div>

      {/* Quick Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["Todos", "Disponibles ahora", "Con citas hoy"] as const).map(
            (f) => (
              <button
                key={f}
                type="button"
                onClick={() => setAvailabilityFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  availabilityFilter === f
                    ? "bg-[#0F172A] text-white shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {f}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Users className="h-4 w-4 text-[#0D9488]" />
          <span>Equipo Activo: {barbers.length} Barberos</span>
        </div>
      </div>

      {/* 5-CARD GRID (Barbero #1 al Barbero #5) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredBarbers.map((barber) => {
          const isAvailable = barber.status === "Disponible";
          const isBusy = barber.status === "Atendiendo ahora";

          const cardBorder = isAvailable
            ? "border-slate-200/90 bg-white hover:border-teal-300"
            : isBusy
            ? "border-amber-300 bg-amber-50/35"
            : "border-sky-300 bg-sky-50/35";

          const ringTone = isAvailable ? "teal" : isBusy ? "amber" : "sky";

          return (
            <div
              key={barber.id}
              className={`rounded-2xl p-5 border shadow-xs flex flex-col justify-between transition-all ${cardBorder}`}
            >
              <div>
                {/* Barber Header with Circular Avatar */}
                <div className="flex items-center gap-3">
                  <ProfileAvatar
                    avatarId={barber.avatarId}
                    name={barber.name}
                    size="lg"
                    ringColor={ringTone}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-slate-900 text-teal-400">
                        #{barber.number}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 truncate">
                        {barber.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] mt-0.5">
                      <Scissors className="h-3 w-3 text-[#0D9488]" />
                      {barber.specialty}
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mt-3.5 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                      isAvailable
                        ? "bg-teal-50 text-[#0D9488] border-teal-200"
                        : isBusy
                        ? "bg-amber-100 text-amber-900 border-amber-300"
                        : "bg-sky-50 text-sky-700 border-sky-200"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isAvailable
                          ? "bg-[#0D9488]"
                          : isBusy
                          ? "bg-amber-500 animate-pulse"
                          : "bg-sky-600"
                      }`}
                    />
                    {barber.status}
                  </span>

                  <span className="text-[11px] font-semibold text-slate-500">
                    {barber.appointmentsToday.length} cita(s) hoy
                  </span>
                </div>

                {/* Today's Appointments for this Barber */}
                <div className="mt-4 space-y-2.5">
                  {barber.appointmentsToday.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-teal-200 bg-teal-50/40 p-3.5 text-center">
                      <CheckCircle2 className="h-5 w-5 text-[#0D9488] mx-auto mb-1" />
                      <p className="text-xs font-bold text-[#0F766E]">
                        Silla libre — Disponible ahora
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Sin turnos bloqueados en este momento
                      </p>
                    </div>
                  ) : (
                    barber.appointmentsToday.map((appt) => (
                      <div
                        key={appt.id}
                        className="rounded-xl bg-white border border-slate-200/90 p-3 space-y-1 shadow-2xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-slate-900">
                            <Clock className="h-3 w-3 text-[#0D9488]" />
                            {appt.time} · {appt.clientName}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-[#0F766E]">
                            ${appt.priceUsd} USD
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-600">
                          {appt.service}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Bottom Functional Buttons */}
              <div className="mt-5 pt-3.5 border-t border-slate-200/70 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openScheduleModal(barber.id)}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Agendar con este Barbero
                </button>
                {barber.appointmentsToday.length > 0 && (
                  <button
                    type="button"
                    onClick={() => releaseBarberChair(barber.id)}
                    className="py-2 px-3 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    <span>Liberar Silla</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Agendar con este Barbero */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="barber-schedule-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Scissors className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="barber-schedule-modal-title" className="text-base font-bold">
                    Agendar Turno con Barbero
                  </h3>
                  <p className="text-xs text-slate-300">
                    La cita se agregará inmediatamente a su tarjeta de hoy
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
                  Barbero Asignado
                </label>
                <select
                  value={selectedBarberId}
                  onChange={(e) => setSelectedBarberId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  {barbers.map((b) => (
                    <option key={b.id} value={b.id}>
                      #{b.number} {b.name} ({b.specialty})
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
                  placeholder="Ej. Andrés Pérez"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Servicio
                  </label>
                  <select
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {BARBER_SERVICES.map((svc) => (
                      <option key={svc.name} value={svc.name}>
                        {svc.name} (${svc.priceUsd})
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
                    <option value="Hoy 18:30">Hoy 18:30</option>
                    <option value="Hoy 19:30">Hoy 19:30</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={startNow}
                  onChange={(e) => setStartNow(e.target.checked)}
                  className="rounded accent-[#0D9488]"
                />
                <span>Marcar como &quot;Atendiendo ahora&quot; inmediatamente</span>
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
                  Confirmar Turno
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
