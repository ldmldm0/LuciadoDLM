"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { RESERVATION_TIME_SLOTS } from "@/data/restaurantTablesData";
import {
  AlertTriangle,
  Armchair,
  CheckCircle2,
  Clock,
  Lock,
  Plus,
  ShieldAlert,
  Sparkles,
  Unlock,
  UserCheck,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";

export default function RestaurantTablesView() {
  const {
    restaurantTables,
    allowAIBackupTables,
    setAllowAIBackupTables,
    reserveRestaurantTable,
    releaseRestaurantTable,
    markTableOccupied,
    currentDataset,
  } = useApp();

  const [zoneFilter, setZoneFilter] = useState<
    "Todas" | "Salón Principal" | "Terraza" | "Salón VIP"
  >("Todas");

  // Manual Reservation Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<string>("");
  const [guestName, setGuestName] = useState<string>("");
  const [partySize, setPartySize] = useState<number>(2);
  const [timeSlot, setTimeSlot] = useState<string>(
    RESERVATION_TIME_SLOTS[1].slot
  );
  const [notes, setNotes] = useState<string>("");
  const [seatImmediately, setSeatImmediately] = useState<boolean>(false);

  const availableTables = restaurantTables.filter(
    (t) => t.status === "Disponible"
  );
  const reservedCount = restaurantTables.filter(
    (t) => t.status === "Reservada"
  ).length;
  const occupiedCount = restaurantTables.filter(
    (t) => t.status === "Ocupada"
  ).length;
  const backupTablesCount = restaurantTables.filter(
    (t) => t.isBackupWalkIn
  ).length;
  const totalSeats = restaurantTables.reduce((acc, t) => acc + t.seats, 0);
  const availableSeats = availableTables.reduce((acc, t) => acc + t.seats, 0);

  const filteredTables = restaurantTables.filter((t) =>
    zoneFilter === "Todas" ? true : t.zone === zoneFilter
  );

  const openReservationModal = (preselectedId?: string) => {
    const firstFree =
      preselectedId ||
      availableTables.find((t) => !t.isBackupWalkIn)?.id ||
      availableTables[0]?.id ||
      "";
    const tableObj = restaurantTables.find((t) => t.id === firstFree);
    setSelectedTableId(firstFree);
    setPartySize(tableObj ? Math.min(2, tableObj.seats) : 2);
    setGuestName("");
    setNotes("");
    setSeatImmediately(false);
    setTimeSlot(RESERVATION_TIME_SLOTS[1].slot);
    setIsModalOpen(true);
  };

  const selectedTableObj = restaurantTables.find(
    (t) => t.id === selectedTableId
  );

  const handleSubmitReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableId || !guestName.trim()) return;
    const slotMeta =
      RESERVATION_TIME_SLOTS.find((s) => s.slot === timeSlot) ||
      RESERVATION_TIME_SLOTS[1];

    reserveRestaurantTable(
      selectedTableId,
      {
        guestName: guestName.trim(),
        partySize,
        timeSlot: slotMeta.slot,
        releaseTime: slotMeta.release,
        source: seatImmediately ? "Walk-in" : "Reserva Manual",
        notes: notes.trim() || undefined,
      },
      seatImmediately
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
              <UtensilsCrossed className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Mesas y Reservas por Horario
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName} • 10 Mesas
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Control de capacidad por sillas, bloqueo estricto por bloque horario y protección de mesas de respaldo Walk-in.
          </p>
        </div>

        <button
          type="button"
          id="open-manual-reservation-btn"
          onClick={() => openReservationModal()}
          disabled={availableTables.length === 0}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>+ Nueva Reserva Manual</span>
        </button>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Mesas Disponibles
          </span>
          <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
            {availableTables.length} / {restaurantTables.length}
          </p>
          <span className="text-[11px] text-slate-500">
            {availableSeats} de {totalSeats} sillas libres
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Reservadas (Bloqueadas)
          </span>
          <p className="text-2xl font-extrabold text-sky-700 mt-1">
            {reservedCount} mesas
          </p>
          <span className="text-[11px] text-slate-500">
            Bloqueo estricto hasta liberación
          </span>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">
            Ocupadas en Salón
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {occupiedCount} mesas
          </p>
          <span className="text-[11px] text-slate-500">
            Comensales actualmente en servicio
          </span>
        </div>

        <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200 shadow-2xs">
          <span className="text-xs font-bold text-amber-900">
            Respaldo Walk-in
          </span>
          <p className="text-2xl font-extrabold text-amber-800 mt-1">
            {backupTablesCount} mesas
          </p>
          <span className="text-[11px] text-amber-800 font-medium">
            {allowAIBackupTables
              ? "IA autorizada si el salón llena"
              : "Reservadas solo sin cita"}
          </span>
        </div>
      </div>

      {/* Walk-in Backup Rule Control Banner */}
      <div
        className={`rounded-2xl p-4 sm:px-5 border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${
          allowAIBackupTables
            ? "bg-teal-50/70 border-teal-200"
            : "bg-amber-50/80 border-amber-200"
        }`}
      >
        <div className="flex items-start sm:items-center gap-3">
          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
              allowAIBackupTables
                ? "bg-[#0D9488] text-white"
                : "bg-amber-500 text-white"
            }`}
          >
            {allowAIBackupTables ? (
              <Sparkles className="h-5 w-5" />
            ) : (
              <ShieldAlert className="h-5 w-5" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Regla de Mesas de Respaldo (&quot;Walk-in / Por si acaso&quot;)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Las <strong>3 mesas marcadas en ámbar</strong> (Mesas 8, 9 y 10 VIP) se reservan para clientes que llegan sin cita. Activa el interruptor si el salón se llena y deseas habilitarlas a la IA.
            </p>
          </div>
        </div>

        <button
          type="button"
          id="toggle-walkin-backup-ai"
          onClick={() => setAllowAIBackupTables(!allowAIBackupTables)}
          className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 self-start md:self-auto ${
            allowAIBackupTables
              ? "bg-[#0D9488] text-white border-[#0D9488] shadow-xs"
              : "bg-white text-amber-900 border-amber-300 hover:bg-amber-100/70"
          }`}
        >
          <span>
            {allowAIBackupTables
              ? "Habilitadas para la IA"
              : "Protegidas (Solo Walk-in)"}
          </span>
          <span
            className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors ${
              allowAIBackupTables ? "bg-teal-900/40" : "bg-amber-200"
            }`}
          >
            <span
              className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                allowAIBackupTables ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Zone Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["Todas", "Salón Principal", "Terraza", "Salón VIP"] as const).map(
            (z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoneFilter(z)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  zoneFilter === z
                    ? "bg-[#0F172A] text-white shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {z}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0D9488]" /> Disponible
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" /> Reservada (Bloqueada)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-800" /> Ocupada
          </span>
        </div>
      </div>

      {/* VISUAL MAP OF 10 TABLES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {filteredTables.map((table) => {
          const isAvailable = table.status === "Disponible";
          const isReserved = table.status === "Reservada";
          const isOccupied = table.status === "Ocupada";

          const cardBorder = isAvailable
            ? table.isBackupWalkIn
              ? "border-amber-300 bg-amber-50/25"
              : "border-slate-200/90 bg-white hover:border-teal-300"
            : isReserved
            ? "border-sky-300 bg-sky-50/40"
            : "border-slate-400 bg-slate-100/80";

          return (
            <div
              key={table.id}
              className={`rounded-2xl p-4 border shadow-xs flex flex-col justify-between transition-all ${cardBorder}`}
            >
              <div>
                {/* Table Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {table.label}
                    </h3>
                    <span className="text-[11px] font-medium text-slate-500">
                      {table.zone}
                    </span>
                  </div>

                  {/* Capacity pill */}
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 shrink-0">
                    <Armchair className="h-3.5 w-3.5 text-[#0D9488]" />
                    {table.seats} sillas
                  </span>
                </div>

                {/* Visual Chair Dots */}
                <div className="mt-3 flex items-center gap-1 flex-wrap">
                  {Array.from({ length: table.seats }).map((_, idx) => {
                    const seated =
                      table.reservation && idx < table.reservation.partySize;
                    return (
                      <span
                        key={idx}
                        className={`h-2.5 w-2.5 rounded-full ${
                          isAvailable
                            ? "bg-teal-200 border border-teal-400"
                            : seated
                            ? isOccupied
                              ? "bg-slate-800"
                              : "bg-sky-600"
                            : "bg-slate-200"
                        }`}
                        title={`Silla ${idx + 1}`}
                      />
                    );
                  })}
                </div>

                {/* Walk-in Backup Badge */}
                {table.isBackupWalkIn && (
                  <div className="mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-bold">
                    <AlertTriangle className="h-3 w-3 shrink-0" />
                    <span>Reserva de Respaldo (Walk-in)</span>
                  </div>
                )}

                {/* Status Block */}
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
                          : "bg-white border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${
                            isReserved ? "text-sky-700" : "text-slate-900"
                          }`}
                        >
                          <Lock className="h-3 w-3" />
                          {isReserved
                            ? `Reservada ${table.reservation?.timeSlot}`
                            : "Ocupada"}
                        </span>
                      </div>

                      <p className="text-xs font-bold text-slate-900 truncate">
                        {table.reservation?.guestName}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3 w-3 text-[#0D9488]" />
                          {table.reservation?.partySize} personas
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                          <Clock className="h-3 w-3 text-amber-600" />
                          Libera {table.reservation?.releaseTime}
                        </span>
                      </div>

                      {table.reservation?.notes && (
                        <p className="text-[10px] text-slate-500 italic truncate pt-0.5">
                          {table.reservation.notes}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons per Table */}
              <div className="mt-4 pt-3 border-t border-slate-200/70">
                {isAvailable ? (
                  <button
                    type="button"
                    onClick={() => openReservationModal(table.id)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {table.isBackupWalkIn && !allowAIBackupTables
                      ? "Asignar Walk-in Manual"
                      : "Asignar Reserva"}
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    {isReserved && (
                      <button
                        type="button"
                        onClick={() => markTableOccupied(table.id)}
                        className="flex-1 py-2 px-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        title="Marcar llegada de comensales"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Sentar</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => releaseRestaurantTable(table.id)}
                      className="flex-1 py-2 px-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Unlock className="h-3.5 w-3.5" />
                      <span>Liberar Mesa</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL: + Nueva Reserva Manual */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manual-res-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="manual-res-modal-title" className="text-base font-bold">
                    Nueva Reserva Manual
                  </h3>
                  <p className="text-xs text-slate-300">
                    Bloqueo estricto por horario hasta su liberación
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

            <form onSubmit={handleSubmitReservation} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Seleccionar Mesa Disponible
                </label>
                <select
                  required
                  value={selectedTableId}
                  onChange={(e) => {
                    setSelectedTableId(e.target.value);
                    const found = restaurantTables.find(
                      (t) => t.id === e.target.value
                    );
                    if (found && partySize > found.seats) {
                      setPartySize(found.seats);
                    }
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  {availableTables.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label} ({t.seats} sillas • {t.zone})
                      {t.isBackupWalkIn ? " [Respaldo Walk-in]" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Bloque Horario
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {RESERVATION_TIME_SLOTS.map((s) => (
                      <option key={s.slot} value={s.slot}>
                        {s.slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Personas (máx. {selectedTableObj?.seats || 8})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={selectedTableObj?.seats || 8}
                    required
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nombre del Cliente / Comensal
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ej. Familia Gutiérrez"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Notas Especiales (Opcional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Cumpleaños, silla de bebé, alergia..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={seatImmediately}
                  onChange={(e) => setSeatImmediately(e.target.checked)}
                  className="rounded accent-[#0D9488]"
                />
                <span>Marcar como &quot;Ocupada&quot; inmediatamente (cliente ya llegó)</span>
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
                  id="confirm-manual-reservation-btn"
                  className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  Bloquear Mesa y Confirmar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
