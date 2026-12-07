"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import {
  CheckCircle2,
  Download,
  PlusCircle,
  Receipt,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

const QUICK_RECHARGE_AMOUNTS = [
  {
    amount: 20,
    label: "$20 USD",
    tag: "Básico",
    estimate: "~290 min Voz IA o 1,000 plantillas WA",
  },
  {
    amount: 50,
    label: "$50 USD",
    tag: "Más Popular",
    estimate: "~735 min Voz IA + Tokens GPT-4o",
    featured: true,
  },
  {
    amount: 100,
    label: "$100 USD",
    tag: "Alto Volumen",
    estimate: "~1,470 min Voz IA para operación multi-sede",
  },
];

export default function WalletView() {
  const {
    prepaidBalanceUsd,
    openRechargeModal,
    rechargeHistory,
    consumptionBreakdown,
    teamMembers,
    businessConfig,
    currentDataset,
    showToast,
  } = useApp();

  const totalMonthUsageUsd = consumptionBreakdown.reduce(
    (acc, item) => acc + item.totalUsd,
    0
  );
  const subUsersCount = teamMembers.filter((m) => m.role !== "Owner").length;
  const extraUsersUsd = subUsersCount * 10;
  const basePlanUsd = 150;
  const totalMonthlySubscription = basePlanUsd + extraUsersUsd;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="text-xl font-bold text-slate-900">
            Billetera Prepago y Consumo
          </h2>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
            {currentDataset.businessName} • Stripe Billing
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Gestiona tu suscripción fija mensual, asientos de equipo y bolsa prepago para telefonía e inteligencia artificial.
        </p>
      </div>

      {/* Top Grid: Fixed Monthly Subscription + Prepaid Wallet Pool */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Monthly Fixed Subscription (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white p-6 border border-slate-800 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                Suscripción Activa
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Activo
              </span>
            </div>

            <h3 className="text-2xl font-extrabold mt-3 tracking-tight">
              Plan Negocio Pro
            </h3>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-teal-400">
                ${totalMonthlySubscription}.00 USD
              </span>
              <span className="text-xs text-slate-400">/ mes total</span>
            </div>

            <div className="mt-4 rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Licencia Base Plan Negocio Pro</span>
                <span className="font-mono font-bold text-white">
                  ${basePlanUsd}.00 USD
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-teal-400" />
                  Sub-usuarios ({subUsersCount} × $10 USD/mes)
                </span>
                <span className="font-mono font-bold text-teal-300">
                  +${extraUsersUsd}.00 USD
                </span>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>
                  Asistente IA Omnicanal 24/7 (WhatsApp Oficial + Voz Vapi)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>
                  1,000 conversaciones de servicio Meta WhatsApp gratis/mes
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>
                  Inbox Integrado + Webhooks n8n dedicados + Base PostgreSQL
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Próximo corte: 01 Ene 2027</span>
            <button
              type="button"
              onClick={() =>
                showToast(
                  "Abriendo portal de facturación de Stripe para gestionar método de pago..."
                )
              }
              className="text-teal-400 hover:text-teal-300 font-semibold cursor-pointer"
            >
              Portal Stripe →
            </button>
          </div>
        </div>

        {/* Card 2: Prepaid Balance Pool & Fast Recharge Buttons (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Bolsa de Saldo Prepago (Pay-As-You-Go)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Al recargar aquí, el saldo se actualiza al instante en toda la app
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 font-medium block">
                  Saldo Disponible
                </span>
                <span className="text-3xl font-extrabold text-[#0D9488]">
                  ${prepaidBalanceUsd.toFixed(2)} USD
                </span>
              </div>
            </div>

            {/* Quick Recharge Buttons ($20, $50, $100 USD) */}
            <div className="mt-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Recarga Rápida Instantánea con Stripe Checkout
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {QUICK_RECHARGE_AMOUNTS.map((pkg) => (
                  <button
                    key={pkg.amount}
                    type="button"
                    onClick={() => openRechargeModal(pkg.amount)}
                    className={`group text-left rounded-2xl p-4 border transition-all flex flex-col justify-between cursor-pointer ${
                      pkg.featured
                        ? "bg-teal-50/50 border-[#0D9488] ring-2 ring-[#0D9488]/15 hover:bg-teal-50"
                        : "bg-slate-50/70 border-slate-200 hover:border-[#0D9488] hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            pkg.featured
                              ? "bg-[#0D9488] text-white"
                              : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {pkg.tag}
                        </span>
                        <PlusCircle className="h-4 w-4 text-[#0D9488] group-hover:scale-110 transition-transform" />
                      </div>

                      <p className="text-2xl font-extrabold text-slate-900 mt-2.5">
                        {pkg.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 leading-snug">
                        {pkg.estimate}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0D9488]">
                      Recargar {pkg.label} →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
              Alerta de saldo bajo configurada en{" "}
              <strong className="text-slate-800">
                ${businessConfig.lowBalanceThresholdUsd.toFixed(2)} USD
              </strong>{" "}
              vía WhatsApp
            </span>
            <button
              type="button"
              onClick={() => openRechargeModal(50)}
              className="font-semibold text-[#0D9488] hover:text-[#0F766E] cursor-pointer"
            >
              Ingresar otro monto personalizado →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Transparent Consumption Breakdown + Recharge History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Transparent Provider Consumption Breakdown (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Desglose Transparente de Consumo por Proveedor
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Costos reales de infraestructura del ciclo actual ({currentDataset.label})
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">
                Total Consumido del Mes
              </span>
              <span className="text-lg font-extrabold text-slate-900">
                ${totalMonthUsageUsd.toFixed(2)} USD
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {consumptionBreakdown.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200/80 p-4 bg-slate-50/50 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-slate-900">
                        {item.serviceName}
                      </h4>
                      <span className="text-[11px] font-semibold bg-white text-slate-600 px-2 py-0.5 rounded-md border border-slate-200">
                        {item.provider}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-base font-extrabold font-mono text-slate-900">
                      ${item.totalUsd.toFixed(2)} USD
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      {item.consumedUnits} ({item.unitRate})
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="h-2 w-full rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0D9488]"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Unidad: {item.unitMeasure}</span>
                    <span>{item.percentage}% del gasto variable</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recharge History (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Historial de Recargas
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Comprobantes emitidos automáticamente vía Stripe
                </p>
              </div>
              <Receipt className="h-5 w-5 text-[#0D9488]" />
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {rechargeHistory.map((rec) => (
                <div
                  key={rec.id}
                  className="py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        +${rec.amountUsd.toFixed(2)} USD
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
                        {rec.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {rec.method}
                    </p>
                    <span className="text-[11px] text-slate-400">
                      {rec.date} • {rec.invoiceId}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `Descargando factura PDF ${rec.invoiceId} de Stripe...`
                      )
                    }
                    className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
                    title="Descargar comprobante PDF"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => openRechargeModal(50)}
            className="mt-5 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            + Realizar Nueva Recarga de Saldo
          </button>
        </div>
      </div>
    </div>
  );
}
