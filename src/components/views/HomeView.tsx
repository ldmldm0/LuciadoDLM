"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarCheck,
  MessageCircle,
  PhoneCall,
  Plus,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { NavTab } from "../DashboardShell";

type ChartMetric = "whatsapp" | "llamadas" | "tokens";

interface HomeViewProps {
  onNavigate: (tab: NavTab) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const {
    activeIndustry,
    currentDataset,
    restaurantTables,
    dailyUsage,
    movements,
    prepaidBalanceUsd,
    setPrepaidBalanceUsd,
    openRechargeModal,
    simulateIncomingInteraction,
    showToast,
  } = useApp();

  const [selectedMetric, setSelectedMetric] = useState<ChartMetric>("whatsapp");
  const [channelFilter, setChannelFilter] = useState<
    "Todos" | "WhatsApp" | "Llamada IA"
  >("Todos");

  const kpis = currentDataset.kpis;
  const isLowBalance = prepaidBalanceUsd <= 10.0;
  const balancePercentage = Math.min(
    100,
    Math.max(6, Math.round((prepaidBalanceUsd / 30) * 100))
  );
  const whatsappPercentage = Math.min(
    100,
    Math.round((kpis.whatsappFreeUsed / kpis.whatsappFreeLimit) * 100)
  );
  const availableTablesCount = restaurantTables.filter(
    (t) => t.status === "Disponible"
  ).length;

  const metricConfig: Record<
    ChartMetric,
    {
      label: string;
      unit: string;
      color: string;
      subtitle: string;
    }
  > = {
    whatsapp: {
      label: "Conversaciones WhatsApp",
      unit: "conversaciones",
      color: "#0D9488",
      subtitle: `Sesiones diarias procesadas para ${currentDataset.businessName} en Meta Cloud API`,
    },
    llamadas: {
      label: "Llamadas IA (Minutos)",
      unit: "min de voz",
      color: "#0284C7",
      subtitle: "Minutos diarios de telefonía de voz neuronal (Vapi + Twilio)",
    },
    tokens: {
      label: "Tokens de IA (Miles)",
      unit: "kTokens",
      color: "#0F766E",
      subtitle: "Volumen diario de tokens procesados por el motor LLM del negocio",
    },
  };

  const activeMetric = metricConfig[selectedMetric];

  const filteredMovements = movements.filter((item) =>
    channelFilter === "Todos" ? true : item.channel === channelFilter
  );

  const boardBannerCopy: Record<
    typeof activeIndustry,
    { subtitle: string; cta: string; tab: NavTab }
  > = {
    clinica: {
      subtitle:
        "Mapa de 8 consultorios y boxes por especialidad médica, citas reservadas y pacientes en consulta",
      cta: "Abrir Reservas de Clínica",
      tab: "reservas_clinica",
    },
    restaurante: {
      subtitle: `Gestión de 10 mesas, sillas y bloqueo por horario (${availableTablesCount} mesas libres • 3 de respaldo Walk-in)`,
      cta: "Abrir Mesas y Reservas",
      tab: "mesas",
    },
    abogados: {
      subtitle:
        "Equipo de 5 abogados por especialidad (Laboral, Familiar, Penal, Civil, Mercantil) y consultas pagadas hoy",
      cta: "Abrir Abogados y Consultas",
      tab: "abogados_consultas",
    },
    inmobiliaria: {
      subtitle:
        "8 edificios y propiedades con contador de interesados, visitas agendadas y asesores opcionales",
      cta: "Abrir Propiedades y Visitas",
      tab: "propiedades_visitas",
    },
    barberia: {
      subtitle:
        "Equipo activo de 5 barberos con citas por silla, servicios y disponibilidad en vivo",
      cta: "Abrir Barberos y Turnos",
      tab: "barberos_turnos",
    },
  };

  const activeBoardBanner = boardBannerCopy[activeIndustry];

  return (
    <div className="space-y-6">
      {/* Modular Industry Operational Board Quick Banner */}
      <div className="rounded-2xl bg-[#0F172A] text-white p-4 sm:px-5 border border-teal-500/40 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-teal-400">
            Tablero Operativo · {currentDataset.label}
          </p>
          <p className="text-sm font-bold mt-0.5">{activeBoardBanner.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate(activeBoardBanner.tab)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold px-4 py-2.5 transition-colors cursor-pointer"
        >
          <span>{activeBoardBanner.cta}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Live Demo Action Bar */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center border border-teal-200/60">
            <Zap className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-slate-800">
              Simulador Interactivo en Vivo • Rubro: {currentDataset.label}
            </p>
            <p className="text-[11px] text-slate-500">
              Simula nuevas interacciones en tiempo real o prueba la alerta visual de saldo bajo (≤ $10 USD)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => simulateIncomingInteraction("whatsapp")}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-[#0D9488] text-slate-700 border border-slate-200 transition-colors cursor-pointer"
          >
            + Simular Evento WhatsApp
          </button>
          <button
            type="button"
            onClick={() => simulateIncomingInteraction("call")}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-[#0D9488] text-slate-700 border border-slate-200 transition-colors cursor-pointer"
          >
            + Simular Llamada IA
          </button>
          <button
            type="button"
            onClick={() => {
              if (isLowBalance) {
                setPrepaidBalanceUsd(18.4);
                showToast("Saldo restaurado a $18.40 USD.");
              } else {
                setPrepaidBalanceUsd(8.5);
                showToast(
                  "⚠️ Alerta automática enviada por correo: tu saldo bajó a $8.50 USD (≤ $10.00 USD)."
                );
              }
            }}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              isLowBalance
                ? "bg-teal-50 text-[#0D9488] border-teal-200 hover:bg-teal-100"
                : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
            }`}
          >
            {isLowBalance
              ? "Restaurar Saldo ($18.40)"
              : "Probar Alerta Saldo Bajo ($8.50)"}
          </button>
        </div>
      </div>

      {/* 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* KPI 1: Saldo Prepago actual */}
        <div
          className={`rounded-2xl bg-white p-5 border shadow-xs flex flex-col justify-between transition-all ${
            isLowBalance
              ? "border-rose-300 ring-2 ring-rose-500/15"
              : "border-slate-200/90"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Saldo Prepago
              </span>
              <div
                className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                  isLowBalance
                    ? "bg-rose-50 text-rose-600 border border-rose-200"
                    : "bg-teal-50 text-[#0D9488] border border-teal-200/60"
                }`}
              >
                <Wallet className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-1.5">
              <span
                className={`text-3xl font-extrabold tracking-tight ${
                  isLowBalance ? "text-rose-600" : "text-slate-900"
                }`}
              >
                ${prepaidBalanceUsd.toFixed(2)}
              </span>
              <span className="text-sm font-semibold text-slate-500">USD</span>
            </div>

            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isLowBalance ? "bg-rose-500" : "bg-[#0D9488]"
                  }`}
                  style={{ width: `${balancePercentage}%` }}
                />
              </div>

              {isLowBalance ? (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>Alerta enviada por correo (≤ $10.00 USD)</span>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Cubre aprox.{" "}
                  <span className="font-semibold text-slate-700">
                    ~{Math.round(prepaidBalanceUsd / 0.068)} min
                  </span>{" "}
                  de voz IA
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => openRechargeModal(50)}
            className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Recargar Saldo</span>
          </button>
        </div>

        {/* KPI 2: Conversaciones WhatsApp (Meta) */}
        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                WhatsApp (Meta)
              </span>
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <MessageCircle className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                {kpis.whatsappFreeUsed}
              </span>
              <span className="text-sm font-semibold text-slate-500">
                / 1,000 gratis
              </span>
            </div>

            <div className="mt-3 space-y-1.5">
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
                  style={{ width: `${whatsappPercentage}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 leading-snug">
                <span className="font-semibold text-[#0F766E]">
                  {kpis.whatsappFreeUsed} / 1,000
                </span>{" "}
                conversaciones de servicio gratuitas del mes
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Disponibles gratis:{" "}
              <strong className="text-slate-800">
                {Math.max(0, kpis.whatsappFreeLimit - kpis.whatsappFreeUsed)}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => onNavigate("conversaciones")}
              className="font-semibold text-[#0D9488] hover:text-[#0F766E] inline-flex items-center gap-0.5 cursor-pointer"
            >
              Abrir Inbox <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* KPI 3: Llamadas IA (Voz) */}
        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Minutos de Voz IA
              </span>
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <PhoneCall className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                {kpis.voiceMinutesMonth} min
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0D9488] bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200/70">
                <TrendingUp className="h-3 w-3" /> +18%
              </span>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Total de llamadas atendidas en el mes:{" "}
              <span className="font-bold text-slate-800">
                {kpis.voiceCallsCountMonth} llamadas
              </span>
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Motor: <strong className="text-slate-800">Vapi + Twilio</strong>
            </span>
            <button
              type="button"
              onClick={() => onNavigate("llamadas")}
              className="font-semibold text-[#0D9488] hover:text-[#0F766E] inline-flex items-center gap-0.5 cursor-pointer"
            >
              Transcripciones <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* KPI 4: Dynamic Industry Conversions / Appointments */}
        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                {kpis.conversionsLabel}
              </span>
              <div className="h-9 w-9 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                <CalendarCheck className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                {kpis.conversionsCountMonth}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                este mes
              </span>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              {kpis.conversionsSubtitle}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Conversión:{" "}
              <strong className="text-[#0D9488]">{kpis.conversionRate}</strong>
            </span>
            <button
              type="button"
              onClick={() => onNavigate("agente_conversacional")}
              className="font-semibold text-[#0D9488] hover:text-[#0F766E] inline-flex items-center gap-0.5 cursor-pointer"
            >
              Ajustar Agente IA <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Area Chart "Consumo Diario" + Table "Últimos Movimientos" */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recharts Area Chart (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Consumo Diario
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeMetric.subtitle}
                </p>
              </div>

              <div
                className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/70 self-start"
                role="tablist"
                aria-label="Filtro de métrica de Consumo Diario"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedMetric === "whatsapp"}
                  onClick={() => setSelectedMetric("whatsapp")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedMetric === "whatsapp"
                      ? "bg-white text-[#0D9488] shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedMetric === "llamadas"}
                  onClick={() => setSelectedMetric("llamadas")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedMetric === "llamadas"
                      ? "bg-white text-[#0D9488] shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Llamadas IA
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedMetric === "tokens"}
                  onClick={() => setSelectedMetric("tokens")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedMetric === "tokens"
                      ? "bg-white text-[#0D9488] shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Tokens de IA
                </button>
              </div>
            </div>

            <div className="h-72 w-full mt-5">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={dailyUsage}
                  margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="saasTealGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={activeMetric.color}
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="95%"
                        stopColor={activeMetric.color}
                        stopOpacity={0.03}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12, fill: "#64748B" }}
                    axisLine={{ stroke: "#E2E8F0" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#64748B" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0F172A",
                      borderColor: "#1E293B",
                      borderRadius: "12px",
                      color: "#F8FAFC",
                      fontSize: "12px",
                    }}
                    itemStyle={{ color: "#2DD4BF", fontWeight: 600 }}
                    formatter={(value) => [
                      `${value} ${activeMetric.unit}`,
                      activeMetric.label,
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey={selectedMetric}
                    stroke={activeMetric.color}
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#saasTealGradient)"
                    activeDot={{
                      r: 5,
                      fill: activeMetric.color,
                      stroke: "#ffffff",
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: activeMetric.color }}
              />
              <span className="font-medium text-slate-700">
                {activeMetric.label}
              </span>
            </div>
            <span>Esquema preparado para telemetría PostgreSQL + n8n</span>
          </div>
        </div>

        {/* Table "Últimos Movimientos" (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Últimos Movimientos
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bitácora de interacciones y tarifación exacta en USD
                </p>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/70">
                {(["Todos", "WhatsApp", "Llamada IA"] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannelFilter(ch)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      channelFilter === ch
                        ? "bg-white text-[#0D9488] shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-2.5 pr-2">Fecha / Canal</th>
                    <th className="py-2.5 px-2">Detalle & Duración</th>
                    <th className="py-2.5 pl-2 text-right">Costo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredMovements.slice(0, 6).map((mov) => {
                    const isWA = mov.channel === "WhatsApp";
                    const isHuman = mov.status === "Derivado a humano";
                    return (
                      <tr
                        key={mov.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3 pr-2 align-top whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-semibold text-[11px] border ${
                              isWA
                                ? "bg-teal-50 text-[#0D9488] border-teal-200/80"
                                : "bg-sky-50 text-sky-700 border-sky-200/80"
                            }`}
                          >
                            {isWA ? (
                              <MessageCircle className="h-3 w-3" />
                            ) : (
                              <PhoneCall className="h-3 w-3" />
                            )}
                            {mov.channel}
                          </span>
                          <span className="block text-[11px] text-slate-400 mt-1">
                            {mov.timestamp}
                          </span>
                        </td>

                        <td className="py-3 px-2 align-top">
                          <p
                            className={`font-semibold leading-snug ${
                              isHuman ? "text-amber-700" : "text-slate-800"
                            }`}
                          >
                            {mov.detail}
                          </p>
                          <span className="text-[11px] text-slate-400 block mt-0.5">
                            {mov.durationOrConv}
                          </span>
                        </td>

                        <td className="py-3 pl-2 align-top text-right whitespace-nowrap">
                          <span className="font-mono font-bold text-slate-900">
                            ${mov.costUsd.toFixed(2)} USD
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-400">
              Mostrando {Math.min(6, filteredMovements.length)} de{" "}
              {filteredMovements.length} registros
            </span>
            <button
              type="button"
              onClick={() => onNavigate("billetera")}
              className="font-semibold text-[#0D9488] hover:text-[#0F766E] cursor-pointer"
            >
              Ver desglose completo →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
