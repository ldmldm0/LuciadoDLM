"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  CalendarCheck,
  Clock,
  DollarSign,
  FileText,
  PhoneCall,
  PhoneForwarded,
  PhoneIncoming,
  Search,
} from "lucide-react";

export default function CallsView() {
  const { calls, currentDataset, openCallDrawer, simulateIncomingInteraction } =
    useApp();

  const [typeFilter, setTypeFilter] = useState<
    "Todos" | "success" | "info" | "callback"
  >("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCalls = calls.filter((call) => {
    const matchesType =
      typeFilter === "Todos" ? true : call.outcomeType === typeFilter;
    const matchesSearch =
      call.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.contactPhone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const totalCostUsd = calls.reduce((acc, c) => acc + c.costUsd, 0);
  const convertedCallsCount = calls.filter(
    (c) => c.outcomeType === "success"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Llamadas IA (Voz Neuronal)
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName} • Vapi + Twilio
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Registro interactivo de llamadas atendidas por voz IA. Haz clic en &quot;Ver detalle&quot; para abrir el resumen y la transcripción completa.
          </p>
        </div>

        <button
          type="button"
          onClick={() => simulateIncomingInteraction("call")}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <PhoneIncoming className="h-4 w-4" />
          <span>Simular Nueva Llamada Entrante</span>
        </button>
      </div>

      {/* Summary Strips */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center shrink-0">
            <PhoneCall className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">
              Llamadas Registradas
            </span>
            <p className="text-xl font-extrabold text-slate-900">
              {calls.length} llamadas
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center shrink-0">
            <CalendarCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">
              Conversiones Cerradas por Voz
            </span>
            <p className="text-xl font-extrabold text-slate-900">
              {convertedCallsCount} confirmadas
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/90 shadow-2xs flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center shrink-0">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">
              Consumo Acumulado en Lista
            </span>
            <p className="text-xl font-extrabold text-slate-900">
              ${totalCostUsd.toFixed(2)} USD
            </p>
          </div>
        </div>
      </div>

      {/* Filters & Table */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-4 sm:px-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative w-full md:w-80">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por contacto, teléfono o resumen..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-hidden"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "Todos", label: "Todas" },
                { id: "success", label: "Agendadas / Cerradas" },
                { id: "info", label: "Consultas" },
                { id: "callback", label: "Devolver Llamada" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTypeFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  typeFilter === f.id
                    ? "bg-[#0F172A] text-white shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Número / Contacto</th>
                <th className="py-3.5 px-4">Fecha y Hora</th>
                <th className="py-3.5 px-4">Duración</th>
                <th className="py-3.5 px-4">Resultado</th>
                <th className="py-3.5 px-4 text-right">Costo (USD)</th>
                <th className="py-3.5 px-6 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredCalls.map((call) => {
                const badgeStyle =
                  call.outcomeType === "success"
                    ? "bg-teal-50 text-[#0D9488] border-teal-200"
                    : call.outcomeType === "info"
                    ? "bg-sky-50 text-sky-700 border-sky-200"
                    : "bg-amber-50 text-amber-800 border-amber-200";

                return (
                  <tr
                    key={call.id}
                    className="hover:bg-slate-50/90 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-900">
                        {call.contactPhone}
                      </p>
                      <span className="text-xs text-slate-500">
                        {call.contactName}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {call.date}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {call.duration}
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${badgeStyle}`}
                      >
                        {call.outcomeType === "success" && (
                          <CalendarCheck className="h-3.5 w-3.5" />
                        )}
                        {call.outcomeType === "callback" && (
                          <PhoneForwarded className="h-3.5 w-3.5" />
                        )}
                        {call.outcome}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                      ${call.costUsd.toFixed(2)} USD
                    </td>

                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openCallDrawer(call)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 hover:bg-[#0D9488] text-[#0F766E] hover:text-white border border-teal-200/90 px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Ver detalle</span>
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredCalls.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-slate-400"
                  >
                    No se encontraron llamadas con el filtro seleccionado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
