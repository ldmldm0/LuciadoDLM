"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { WeeklyScheduleDay } from "@/types/schema";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Save,
  XCircle,
} from "lucide-react";

const MONTH_NAMES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const WEEKDAY_HEADERS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

function formatIsoDate(year: number, monthIndex: number, day: number): string {
  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

export default function ScheduleView() {
  const {
    businessSchedule,
    currentDataset,
    updateWeeklySchedule,
    toggleCalendarDate,
    showToast,
  } = useApp();

  const [weeklyDraft, setWeeklyDraft] = useState<WeeklyScheduleDay[]>(
    businessSchedule.weekly
  );
  // Default to December 2026
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(11); // 0-indexed -> 11 = Diciembre

  useEffect(() => {
    setWeeklyDraft(businessSchedule.weekly);
  }, [businessSchedule.weekly, currentDataset.key]);

  const toggleDayEnabled = (dayKey: WeeklyScheduleDay["dayKey"]) => {
    const next = weeklyDraft.map((d) =>
      d.dayKey === dayKey ? { ...d, enabled: !d.enabled } : d
    );
    setWeeklyDraft(next);
    updateWeeklySchedule(next);
  };

  const updateDayHours = (
    dayKey: WeeklyScheduleDay["dayKey"],
    field: "openHour" | "closeHour",
    value: string
  ) => {
    setWeeklyDraft((prev) =>
      prev.map((d) => (d.dayKey === dayKey ? { ...d, [field]: value } : d))
    );
  };

  const handleSaveWeekly = (e: React.FormEvent) => {
    e.preventDefault();
    updateWeeklySchedule(weeklyDraft);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // Build calendar cells (Monday-first grid)
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayJs = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun..6=Sat
  const leadingEmptyCells = firstDayJs === 0 ? 6 : firstDayJs - 1;

  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNum = i + 1;
    const iso = formatIsoDate(viewYear, viewMonth, dayNum);
    const jsDow = new Date(viewYear, viewMonth, dayNum).getDay();
    const weeklyEntry = businessSchedule.weekly.find(
      (d) => d.dayOfWeekIndex === jsDow
    );
    const baseAvailable = weeklyEntry ? weeklyEntry.enabled : true;
    const override = businessSchedule.dateOverrides[iso];
    const isAvailable = override ? override === "available" : baseAvailable;

    return {
      dayNum,
      iso,
      isAvailable,
      isOverridden: Boolean(override),
    };
  });

  const availableDaysCount = calendarDays.filter((d) => d.isAvailable).length;
  const blockedDaysCount = calendarDays.length - availableDaysCount;
  const blockedDatesThisMonth = calendarDays.filter((d) => !d.isAvailable);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="h-8 w-8 rounded-lg bg-[#0F172A] text-teal-400 flex items-center justify-center">
              <CalendarDays className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Horarios y Disponibilidad
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Configura tu horario semanal habitual y haz clic en cualquier día del calendario mensual para marcarlo disponible (verde) o vacaciones/bloqueado (rojo).
          </p>
        </div>

        <button
          type="button"
          onClick={() => updateWeeklySchedule(weeklyDraft)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>Guardar Horarios</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* BLOCK 1: Weekly Schedule (5 cols) */}
        <form
          onSubmit={handleSaveWeekly}
          className="lg:col-span-5 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5"
        >
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  1. Horario Semanal
                </h3>
                <p className="text-xs text-slate-500">
                  Activa o desactiva cada día y ajusta apertura y cierre
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {weeklyDraft.map((day) => (
              <div
                key={day.dayKey}
                className={`rounded-xl p-3 border transition-all flex flex-wrap items-center justify-between gap-2.5 ${
                  day.enabled
                    ? "bg-emerald-50/40 border-emerald-200/80"
                    : "bg-slate-50 border-slate-200/80 opacity-80"
                }`}
              >
                <div className="flex items-center gap-3 min-w-[125px]">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={day.enabled}
                    aria-label={`Activar o desactivar ${day.dayLabel}`}
                    onClick={() => toggleDayEnabled(day.dayKey)}
                    className={`w-10 h-5.5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                      day.enabled ? "bg-[#0D9488]" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`bg-white w-4.5 h-4.5 rounded-full shadow-xs transform transition-transform ${
                        day.enabled ? "translate-x-4.5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                      {day.dayLabel}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${
                        day.enabled ? "text-emerald-700" : "text-rose-600"
                      }`}
                    >
                      {day.enabled ? "Laborable" : "Cerrado"}
                    </span>
                  </div>
                </div>

                {day.enabled ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="time"
                      value={day.openHour}
                      onChange={(e) =>
                        updateDayHours(day.dayKey, "openHour", e.target.value)
                      }
                      aria-label={`Hora apertura ${day.dayLabel}`}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-mono font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                    />
                    <span className="text-xs text-slate-400 font-bold">a</span>
                    <input
                      type="time"
                      value={day.closeHour}
                      onChange={(e) =>
                        updateDayHours(day.dayKey, "closeHour", e.target.value)
                      }
                      aria-label={`Hora cierre ${day.dayLabel}`}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-mono font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-slate-400 px-3 py-1 rounded-lg bg-white border border-slate-200">
                    Sin atención
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                const mon = weeklyDraft[0];
                const synced = weeklyDraft.map((d) => ({
                  ...d,
                  openHour: mon.openHour,
                  closeHour: mon.closeHour,
                }));
                setWeeklyDraft(synced);
                updateWeeklySchedule(synced);
                showToast(
                  `Horario de Lunes (${mon.openHour} - ${mon.closeHour}) copiado a toda la semana.`
                );
              }}
              className="text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
            >
              Copiar hora del Lunes a todos
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              Aplicar horas
            </button>
          </div>
        </form>

        {/* BLOCK 2: Monthly Visual Availability Calendar (Green / Red) (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Calendar Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  2. Calendario Mensual de Disponibilidad
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Haz clic en cualquier día para alternarlo entre <strong>Disponible (verde)</strong> y <strong>Bloqueado / Vacaciones (rojo)</strong>.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="p-1.5 rounded-lg hover:bg-white text-slate-700 transition-colors cursor-pointer"
                  aria-label="Mes anterior"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 min-w-[125px] text-center">
                  {MONTH_NAMES[viewMonth]} {viewYear}
                </span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1.5 rounded-lg hover:bg-white text-slate-700 transition-colors cursor-pointer"
                  aria-label="Mes siguiente"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Legend & Monthly Counters */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-emerald-800">
                  <span className="h-3 w-3 rounded-md bg-emerald-500" />
                  Disponible ({availableDaysCount} días)
                </span>
                <span className="inline-flex items-center gap-1.5 text-rose-800">
                  <span className="h-3 w-3 rounded-md bg-rose-500" />
                  Bloqueado / Vacaciones ({blockedDaysCount} días)
                </span>
              </div>

              <span className="text-[11px] font-medium text-slate-400">
                Clic en un día = cambiar estado al instante
              </span>
            </div>

            {/* Weekday Column Headers */}
            <div className="grid grid-cols-7 gap-2 text-center">
              {WEEKDAY_HEADERS.map((wd) => (
                <div
                  key={wd}
                  className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 py-1"
                >
                  {wd}
                </div>
              ))}
            </div>

            {/* Calendar Day Grid */}
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: leadingEmptyCells }).map((_, idx) => (
                <div key={`empty-${idx}`} className="h-16 sm:h-18 rounded-xl bg-slate-50/40" />
              ))}

              {calendarDays.map((cell) => (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => toggleCalendarDate(cell.iso)}
                  className={`h-16 sm:h-18 rounded-xl border p-2 flex flex-col justify-between text-left transition-all cursor-pointer group ${
                    cell.isAvailable
                      ? "bg-emerald-50/85 hover:bg-emerald-100/90 border-emerald-300 text-emerald-950 shadow-2xs"
                      : "bg-rose-50/90 hover:bg-rose-100/90 border-rose-300 text-rose-950 shadow-2xs"
                  }`}
                  title={
                    cell.isAvailable
                      ? `${cell.iso}: Disponible — Clic para bloquear por vacaciones o feriado`
                      : `${cell.iso}: Bloqueado — Clic para habilitar`
                  }
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs sm:text-sm font-extrabold">
                      {cell.dayNum}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        cell.isAvailable ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-bold truncate flex items-center gap-0.5 ${
                      cell.isAvailable ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {cell.isAvailable ? (
                      <>
                        <CheckCircle2 className="h-2.5 w-2.5 shrink-0 hidden sm:inline" />
                        <span>Abierto</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-2.5 w-2.5 shrink-0 hidden sm:inline" />
                        <span>Bloqueado</span>
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Blocked Dates Summary Strip */}
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700">
              Días bloqueados en {MONTH_NAMES[viewMonth]}:{" "}
              <strong className="text-rose-700">
                {blockedDatesThisMonth.length === 0
                  ? "Ninguno"
                  : blockedDatesThisMonth.map((d) => d.dayNum).join(", ")}
              </strong>
            </span>
            <span className="text-[11px] text-slate-500">
              Tu asistente IA no agendará citas en los días en rojo.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
