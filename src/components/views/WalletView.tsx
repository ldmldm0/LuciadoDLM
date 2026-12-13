"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Download,
  Landmark,
  Mail,
  PlusCircle,
  Receipt,
  Send,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";

const QUICK_RECHARGE_AMOUNTS = [
  {
    amount: 20,
    label: "$20 USD",
    tag: "Básico",
    estimate: "~290 min Voz IA o 1,000 recordatorios WA",
  },
  {
    amount: 50,
    label: "$50 USD",
    tag: "Más Popular",
    estimate: "~735 min Voz IA + atención continua",
    featured: true,
  },
  {
    amount: 100,
    label: "$100 USD",
    tag: "Alto Volumen",
    estimate: "~1,470 min Voz IA para alta demanda",
  },
];

export default function WalletView() {
  const {
    prepaidBalanceUsd,
    setPrepaidBalanceUsd,
    openRechargeModal,
    rechargeHistory,
    consumptionBreakdown,
    teamMembers,
    businessConfig,
    currentDataset,
    showToast,
  } = useApp();

  // Manual Transfer / Recharge Request Modal state
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [manualAmount, setManualAmount] = useState("50");
  const [manualMethod, setManualMethod] = useState("Transferencia Bancaria");
  const [manualNotes, setManualNotes] = useState("");

  const isLowBalance = prepaidBalanceUsd <= 10.0;

  const totalMonthUsageUsd = consumptionBreakdown.reduce(
    (acc, item) => acc + item.totalUsd,
    0
  );
  const subUsersCount = teamMembers.filter((m) => m.role !== "Owner").length;
  const extraUsersUsd = subUsersCount * 10;
  const basePlanUsd = 150;
  const totalMonthlySubscription = basePlanUsd + extraUsersUsd;

  const handleManualRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      `Solicitud manual de recarga por $${manualAmount} USD (${manualMethod}) enviada. Recibirás los datos en ${businessConfig.notificationEmail}.`
    );
    setManualModalOpen(false);
    setManualNotes("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Billetera Prepago y Consumo
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Gestiona tu suscripción fija mensual, asientos de equipo y saldo prepago con alertas automáticas al bajar de $10 USD.
          </p>
        </div>

        {/* 1-Click Demo Button to showcase the <= $10 USD alert */}
        <button
          type="button"
          onClick={() => {
            if (isLowBalance) {
              setPrepaidBalanceUsd(18.4);
              showToast("Saldo restaurado a $18.40 USD.");
            } else {
              setPrepaidBalanceUsd(8.5);
              showToast(
                `Alerta automática enviada a ${businessConfig.notificationEmail}: saldo actual $8.50 USD (menor o igual a $10 USD).`
              );
            }
          }}
          className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition-colors self-start cursor-pointer ${
            isLowBalance
              ? "bg-teal-50 text-[#0D9488] border-teal-200 hover:bg-teal-100"
              : "bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100"
          }`}
        >
          {isLowBalance
            ? "Restaurar saldo ($18.40 USD)"
            : "Simular alerta saldo ≤ $10 USD ($8.50)"}
        </button>
      </div>

      {/* Prominent $10 USD Low-Balance Visual Alert Banner */}
      {isLowBalance ? (
        <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-extrabold text-rose-950">
                  Saldo Prepago Bajo (${prepaidBalanceUsd.toFixed(2)} USD)
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-rose-700 border border-rose-200">
                  <Mail className="h-3 w-3" />
                  Alerta automática enviada por correo al bajar de $10 USD
                </span>
              </div>
              <p className="text-xs text-rose-800 mt-1">
                Se notificó automáticamente a{" "}
                <strong>{businessConfig.notificationEmail}</strong> para recargar antes de que se agote tu saldo operativo.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openRechargeModal(50)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer shrink-0"
          >
            <CreditCard className="h-4 w-4" />
            <span>Recargar ahora</span>
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-teal-50/70 border border-teal-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-[#0F766E]">
            <Mail className="h-4 w-4 text-[#0D9488] shrink-0" />
            <span>
              <strong>Protección de saldo activa:</strong> Alerta automática enviada por correo al bajar de{" "}
              <strong>$10.00 USD</strong> a{" "}
              <strong className="underline">{businessConfig.notificationEmail}</strong>.
            </span>
          </div>
          <span className="text-xs font-bold text-[#0D9488] bg-white px-2.5 py-1 rounded-full border border-teal-200">
            Saldo saludable (${prepaidBalanceUsd.toFixed(2)} USD)
          </span>
        </div>
      )}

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
                  Asistente IA Omnicanal 24/7 (WhatsApp Oficial + Llamadas IA)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>
                  1,000 conversaciones de servicio WhatsApp gratis/mes
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
                <span>
                  Bandeja Integrada + Sincronización en tiempo real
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
                  "Abriendo portal de facturación para administrar tu tarjeta de suscripción..."
                )
              }
              className="text-teal-400 hover:text-teal-300 font-semibold cursor-pointer"
            >
              Gestionar tarjeta →
            </button>
          </div>
        </div>

        {/* Card 2: Prepaid Balance Pool — Card Top-up + Manual Request (7 cols) */}
        <div
          className={`lg:col-span-7 rounded-2xl bg-white p-6 border shadow-xs flex flex-col justify-between ${
            isLowBalance
              ? "border-rose-300 ring-2 ring-rose-500/15"
              : "border-slate-200/90"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center border ${
                    isLowBalance
                      ? "bg-rose-50 text-rose-600 border-rose-200"
                      : "bg-teal-50 text-[#0D9488] border-teal-200/60"
                  }`}
                >
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Bolsa de Saldo Prepago
                  </h3>
                  <p className="text-xs text-slate-500">
                    Recarga directa con tarjeta o solicita una recarga manual / transferencia
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 font-medium block">
                  Saldo Disponible
                </span>
                <span
                  className={`text-3xl font-extrabold ${
                    isLowBalance ? "text-rose-600" : "text-[#0D9488]"
                  }`}
                >
                  ${prepaidBalanceUsd.toFixed(2)} USD
                </span>
              </div>
            </div>

            {/* Direct Card Recharge Buttons ($20, $50, $100 USD) */}
            <div className="mt-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Recarga Directa con Tarjeta (Instantánea)</span>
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

          {/* Manual Recharge Request Bar */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#0D9488] shrink-0" />
              ¿Prefieres transferencia bancaria o factura empresarial?
            </span>
            <button
              type="button"
              id="open-manual-topup-btn"
              onClick={() => setManualModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <Landmark className="h-3.5 w-3.5 text-[#0D9488]" />
              <span>Solicitar recarga manual</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Transparent Consumption Breakdown + Recharge History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Desglose Transparente de Consumo
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Costos variables del ciclo actual ({currentDataset.label})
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
                        {item.unitMeasure}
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

        <div className="lg:col-span-5 rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Historial de Recargas
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Comprobantes disponibles para descarga inmediata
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
                      showToast(`Descargando comprobante PDF ${rec.invoiceId}...`)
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
            + Realizar Nueva Recarga con Tarjeta
          </button>
        </div>
      </div>

      {/* Modal: Solicitud Manual de Recarga / Transferencia */}
      {manualModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manual-topup-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="manual-topup-modal-title" className="text-base font-bold">
                    Solicitar Recarga Manual
                  </h3>
                  <p className="text-xs text-slate-300">
                    Transferencia bancaria o factura empresarial
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setManualModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleManualRequestSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Monto a solicitar (USD)
                </label>
                <select
                  value={manualAmount}
                  onChange={(e) => setManualAmount(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  <option value="20">$20 USD</option>
                  <option value="50">$50 USD</option>
                  <option value="100">$100 USD</option>
                  <option value="250">$250 USD</option>
                  <option value="500">$500 USD</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Método preferido
                </label>
                <select
                  value={manualMethod}
                  onChange={(e) => setManualMethod(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                >
                  <option value="Transferencia Bancaria">
                    Transferencia Bancaria
                  </option>
                  <option value="Factura Empresarial (Orden de compra)">
                    Factura Empresarial (Orden de compra)
                  </option>
                  <option value="Link de Pago por WhatsApp">
                    Link de Pago por WhatsApp
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Correo donde enviaremos las instrucciones
                </label>
                <input
                  type="email"
                  readOnly
                  value={businessConfig.notificationEmail}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Comentarios adicionales (Opcional)
                </label>
                <input
                  type="text"
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                  placeholder="Ej. Requiero factura fiscal con RUT/RFC..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setManualModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Enviar Solicitud</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
