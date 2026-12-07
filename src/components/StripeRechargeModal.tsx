"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const PRESET_AMOUNTS = [20, 50, 100];

export default function StripeRechargeModal() {
  const {
    isRechargeModalOpen,
    closeRechargeModal,
    rechargePresetAmount,
    rechargeBalance,
    prepaidBalanceUsd,
    businessConfig,
  } = useApp();

  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [cardNumber, setCardNumber] = useState<string>("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState<string>("08/29");
  const [cardCvc, setCardCvc] = useState<string>("842");
  const [cardHolder, setCardHolder] = useState<string>(businessConfig.businessName);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (isRechargeModalOpen) {
      setSelectedAmount(rechargePresetAmount || 50);
      setCustomAmount("");
      setCardHolder(businessConfig.businessName);
      setIsProcessing(false);
      setIsSuccess(false);
    }
  }, [isRechargeModalOpen, rechargePresetAmount, businessConfig.businessName]);

  if (!isRechargeModalOpen) return null;

  const finalAmount =
    customAmount && !isNaN(Number(customAmount)) && Number(customAmount) > 0
      ? Number(customAmount)
      : selectedAmount;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      const last4 = cardNumber.trim().slice(-4) || "4242";
      rechargeBalance(finalAmount, last4);
      setTimeout(() => {
        closeRechargeModal();
      }, 1100);
    }, 750);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stripe-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Top Banner */}
        <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center text-white shadow-xs">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="stripe-modal-title" className="text-base font-semibold">
                  Recargar Bolsa de Saldo Prepago
                </h2>
                <span className="text-[11px] font-medium uppercase tracking-wider bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30">
                  Stripe Checkout
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Crédito instantáneo para minutos Vapi/Twilio, WhatsApp y Tokens IA
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeRechargeModal}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto h-16 w-16 rounded-full bg-teal-50 text-[#0D9488] flex items-center justify-center border border-teal-200">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              ¡Pago Confirmado por Stripe!
            </h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Se han acreditado{" "}
              <span className="font-bold text-[#0D9488]">
                +${finalAmount.toFixed(2)} USD
              </span>{" "}
              a la cuenta de{" "}
              <span className="font-semibold text-slate-800">
                {businessConfig.businessName}
              </span>
              .
            </p>
            <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-xs font-medium text-slate-700">
              Nuevo Saldo Disponible:{" "}
              <span className="text-sm font-bold text-slate-900">
                ${prepaidBalanceUsd.toFixed(2)} USD
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePay} className="p-6 space-y-5">
            {/* Balance Context */}
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 border border-slate-200/80">
              <div>
                <span className="text-xs text-slate-500 block">
                  Saldo Prepago Actual
                </span>
                <span className="text-lg font-bold text-slate-900">
                  ${prepaidBalanceUsd.toFixed(2)} USD
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500 block">
                  Saldo tras recarga
                </span>
                <span className="text-lg font-bold text-[#0D9488]">
                  ${(prepaidBalanceUsd + finalAmount).toFixed(2)} USD
                </span>
              </div>
            </div>

            {/* Amount Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Selecciona Monto de Recarga (USD)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {PRESET_AMOUNTS.map((amt) => {
                  const isSelected = !customAmount && selectedAmount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount("");
                      }}
                      className={`py-3 px-4 rounded-xl font-semibold text-sm border transition-all flex flex-col items-center justify-center cursor-pointer ${
                        isSelected
                          ? "bg-teal-50/80 border-[#0D9488] text-[#0D9488] ring-2 ring-[#0D9488]/20"
                          : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-base font-bold">${amt} USD</span>
                      <span className="text-[11px] font-normal text-slate-500">
                        ~{Math.round(amt / 0.068)} min voz IA
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3">
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                    $
                  </span>
                  <input
                    type="number"
                    min="5"
                    max="2000"
                    step="1"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Otro monto personalizado (ej. 75)"
                    className="w-full rounded-xl border border-slate-200 pl-8 pr-14 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    USD
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Stripe Card Fields */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Método de Pago Guardado (Stripe)
                </label>
                <span className="inline-flex items-center gap-1 text-xs text-[#0D9488] font-medium">
                  <Sparkles className="h-3.5 w-3.5" /> Modo Demo Activo
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5 space-y-3 bg-slate-50/50">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">
                    Titular / Razón Social del Negocio
                  </label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>
                <div className="grid grid-cols-12 gap-2.5">
                  <div className="col-span-7">
                    <label className="block text-xs text-slate-500 mb-1">
                      Número de Tarjeta
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>
                  <div className="col-span-3">
                    <label className="block text-xs text-slate-500 mb-1">
                      Expira
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs text-slate-500 mb-1">
                      CVC
                    </label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-60 text-white font-semibold py-3 px-4 text-sm shadow-md shadow-teal-900/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                {isProcessing
                  ? "Procesando transacción con Stripe..."
                  : `Pagar y Recargar $${finalAmount.toFixed(2)} USD`}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                <span>
                  Pagos encriptados TLS 256-bit • Registro automático en PostgreSQL
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
