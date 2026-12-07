"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  CLINIC_TIME_SLOTS,
  MEDICAL_SPECIALTIES,
} from "@/data/industryBoardsData";
import { MedicalSpecialty } from "@/types/schema";
import {
  CheckCircle2,
  Clock,
  Play,
  Plus,
  Stethoscope,
  Unlock,
  User,
  X,
} from "lucide-react";

export default function ClinicRoomsView() {
  const {
    clinicRooms,
    currentDataset,
    assignClinicAppointment,
    startClinicConsultation,
    releaseClinicRoom,
  } = useApp();

  const [specialtyFilter, setSpecialtyFilter] = useState<
    "Todas" | MedicalSpecialty
  >("Todas");

  // Modal state: Asignar Cita
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("");
  const [patientName, setPatientName] = useState("");
  const [reason, setReason] = useState("");
  const [timeSlot, setTimeSlot] = useState(CLINIC_TIME_SLOTS[1].slot);
  const [startImmediately, setStartImmediately] = useState(false);

  const availableRooms = clinicRooms.filter((r) => r.status === "Disponible");
  const reservedCount = clinicRooms.filter(
    (r) => r.status === "Reservada"
  ).length;
  const inConsultCount = clinicRooms.filter(
    (r) => r.status === "En Consulta"
  ).length;

  const filteredRooms = clinicRooms.filter((r) =>
    specialtyFilter === "Todas" ? true : r.specialty === specialtyFilter
  );

  const openAssignModal = (preselectedRoomId?: string) => {
    const targetId = preselectedRoomId || availableRooms[0]?.id || clinicRooms[0]?.id || "";
    setSelectedRoomId(targetId);
    setPatientName("");
    setReason("");
    setTimeSlot(CLINIC_TIME_SLOTS[1].slot);
    setStartImmediately(false);
    setIsModalOpen(true);
  };

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomId || !patientName.trim()) return;
    const slotMeta =
      CLINIC_TIME_SLOTS.find((s) => s.slot === timeSlot) ||
      CLINIC_TIME_SLOTS[1];

    assignClinicAppointment(
      selectedRoomId,
      {
        patientName: patientName.trim(),
        reason: reason.trim() || "Valoración médica general",
        timeSlot: slotMeta.slot,
        endTime: slotMeta.end,
        source: "Agenda Manual",
      },
      startImmediately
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
              <Stethoscope className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Reservas de Clínica
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName} • 8 Consultorios
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Control visual de consultorios y boxes por especialidad médica, citas agendadas y pacientes en consulta.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openAssignModal()}
          disabled={availableRooms.length === 0}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>+ Asignar Nueva Cita</span>
        </button>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Consultorios Disponibles
          </span>
          <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
            {availableRooms.length} / {clinicRooms.length}
          </p>
          <span className="text-[11px] text-slate-500">
            Listos para atención inmediata
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Citas Reservadas
          </span>
          <p className="text-2xl font-extrabold text-sky-700 mt-1">
            {reservedCount} consultorios
          </p>
          <span className="text-[11px] text-slate-500">
            Bloqueados por horario asignado
          </span>
        </div>

        <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200 shadow-2xs">
          <span className="text-xs font-bold text-amber-900">
            En Consulta Ahora
          </span>
          <p className="text-2xl font-extrabold text-amber-800 mt-1">
            {inConsultCount} pacientes
          </p>
          <span className="text-[11px] text-amber-800 font-medium">
            Atención médica en curso
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Especialidades Activas
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {MEDICAL_SPECIALTIES.length} áreas
          </p>
          <span className="text-[11px] text-slate-500">
            Incluye triage y urgencias
          </span>
        </div>
      </div>

      {/* Interactive Medical Specialty Pill Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["Todas", ...MEDICAL_SPECIALTIES] as const).map((spec) => (
            <button
              key={spec}
              type="button"
              onClick={() => setSpecialtyFilter(spec)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                specialtyFilter === spec
                  ? "bg-[#0F172A] text-white shadow-2xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0D9488]" /> Disponible
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" /> Reservada
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> En Consulta
          </span>
        </div>
      </div>

      {/* 8-CARD GRID (Consultorios / Boxes) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredRooms.map((room) => {
          const isAvailable = room.status === "Disponible";
          const isReserved = room.status === "Reservada";
          const isInConsult = room.status === "En Consulta";

          const cardBorder = isAvailable
            ? "border-slate-200/90 bg-white hover:border-teal-300"
            : isReserved
            ? "border-sky-300 bg-sky-50/40"
            : "border-amber-300 bg-amber-50/40";

          return (
            <div
              key={room.id}
              className={`rounded-2xl p-4 border shadow-xs flex flex-col justify-between transition-all ${cardBorder}`}
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {room.name}
                    </h3>
                    <span className="text-[11px] font-medium text-slate-500">
                      {room.floor}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 shrink-0">
                    {room.specialty}
                  </span>
                </div>

                {/* Doctor Assigned */}
                <p className="mt-2.5 text-xs font-bold text-[#0F766E] flex items-center gap-1.5">
                  <Stethoscope className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                  <span className="truncate">{room.doctorName}</span>
                </p>

                {/* Status Indicators */}
                <div className="mt-3">
                  {isAvailable ? (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 text-xs font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Disponible</span>
                    </div>
                  ) : (
                    <div
                      className={`rounded-xl p-3 border space-y-1.5 ${
                        isReserved
                          ? "bg-white border-sky-200"
                          : "bg-white border-amber-300"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${
                          isReserved ? "text-sky-700" : "text-amber-800"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isReserved ? "bg-sky-600" : "bg-amber-500 animate-pulse"
                          }`}
                        />
                        {isReserved
                          ? `Reservada ${room.appointment?.timeSlot}`
                          : "En Consulta"}
                      </span>

                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5 truncate">
                        <User className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                        <span className="truncate">
                          {room.appointment?.patientName}
                        </span>
                      </p>

                      <p className="text-[11px] text-slate-600 leading-snug">
                        {room.appointment?.reason}
                      </p>

                      <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                          <Clock className="h-3 w-3 text-amber-600" />
                          Termina {room.appointment?.endTime}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-200/70">
                {isAvailable ? (
                  <button
                    type="button"
                    onClick={() => openAssignModal(room.id)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Asignar Cita
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    {isReserved && (
                      <button
                        type="button"
                        onClick={() => startClinicConsultation(room.id)}
                        className="flex-1 py-2 px-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <Play className="h-3 w-3" />
                        <span>Iniciar Consulta</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => releaseClinicRoom(room.id)}
                      className="flex-1 py-2 px-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Unlock className="h-3 w-3" />
                      <span>Liberar Consultorio</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Asignar Cita */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clinic-assign-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="clinic-assign-modal-title" className="text-base font-bold">
                    Asignar Cita a Consultorio
                  </h3>
                  <p className="text-xs text-slate-300">
                    Bloquea el horario del consultorio y notifica al paciente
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

            <form onSubmit={handleAssign} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Consultorio / Especialidad
                </label>
                <select
                  required
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  {availableRooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} · {r.specialty} ({r.doctorName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nombre del Paciente
                </label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Ej. Ana Sofía Morales"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Motivo de Consulta
                </label>
                <input
                  type="text"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Ej. Revisión general, limpieza, control pediátrico..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Bloque Horario
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  {CLINIC_TIME_SLOTS.map((s) => (
                    <option key={s.slot} value={s.slot}>
                      {s.slot}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={startImmediately}
                  onChange={(e) => setStartImmediately(e.target.checked)}
                  className="rounded accent-[#0D9488]"
                />
                <span>Iniciar consulta inmediatamente (paciente en sala)</span>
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
                  Confirmar Cita
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
