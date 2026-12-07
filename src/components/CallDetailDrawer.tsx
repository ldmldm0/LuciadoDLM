"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  Bot,
  CalendarCheck,
  Clock,
  Cpu,
  DollarSign,
  FileText,
  Pause,
  PhoneCall,
  Play,
  Sparkles,
  User,
  Volume2,
  X,
} from "lucide-react";

export default function CallDetailDrawer() {
  const { selectedCallForDrawer, closeCallDrawer, showToast } = useApp();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  if (!selectedCallForDrawer) return null;

  const call = selectedCallForDrawer;

  const outcomeBadgeClass =
    call.outcomeType === "success"
      ? "bg-teal-50 text-[#0D9488] border-teal-200"
      : call.outcomeType === "info"
      ? "bg-sky-50 text-sky-700 border-sky-200"
      : "bg-amber-50 text-amber-700 border-amber-200";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-call-title"
    >
      <div className="fixed inset-0" onClick={closeCallDrawer} />

      <div className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="bg-[#0F172A] px-6 py-5 text-white flex items-start justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-[#0D9488] flex items-center justify-center text-white shadow-xs">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="drawer-call-title" className="text-base font-bold">
                  {call.contactName}
                </h2>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${outcomeBadgeClass}`}
                >
                  {call.outcome}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono mt-0.5">
                {call.contactPhone} • {call.date}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCallDrawer}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
            aria-label="Cerrar panel lateral"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Metadata Pills */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Duración</span>
              </div>
              <p className="text-base font-bold text-slate-900 mt-1">
                {call.duration}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <DollarSign className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Costo Voz + IA</span>
              </div>
              <p className="text-base font-bold text-slate-900 mt-1">
                ${call.costUsd.toFixed(2)} USD
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Cpu className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Proveedor</span>
              </div>
              <p className="text-xs font-semibold text-slate-800 mt-1.5 truncate">
                {call.provider}
              </p>
            </div>
          </div>

          {/* Simulated Audio Player */}
          <div className="rounded-xl bg-slate-900 text-white p-4 flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className="h-10 w-10 rounded-full bg-[#0D9488] hover:bg-[#0F766E] flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer"
              aria-label={isPlayingAudio ? "Pausar grabación" : "Reproducir grabación"}
            >
              {isPlayingAudio ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" />
              )}
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-200 flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-teal-400" />
                  Grabación Stereo SIP ({call.aiModel})
                </span>
                <span className="font-mono text-slate-400">
                  {isPlayingAudio ? "01:14" : "00:00"} / {call.duration}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full bg-[#0D9488] transition-all duration-500 ${
                    isPlayingAudio ? "w-2/5" : "w-1/6"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Executive AI Summary */}
          <div className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" />
                Resumen Inteligente de Llamada
              </h3>
              <span className="text-[11px] font-medium bg-white text-slate-600 px-2 py-0.5 rounded-md border border-teal-200">
                Sentimiento: {call.sentiment}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {call.summary}
            </p>
            {call.bookingDetails && (
              <div className="mt-2 pt-2.5 border-t border-teal-200/70 flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
                <CalendarCheck className="h-4 w-4 shrink-0" />
                <span>Registro Confirmado: {call.bookingDetails}</span>
              </div>
            )}
          </div>

          {/* Full Call Transcript */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-slate-400" />
                Transcripción Completa (Deepgram Nova-2)
              </h3>
              <span className="text-xs text-slate-400">
                {call.transcript.length} intervenciones
              </span>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              {call.transcript.map((turn, index) => {
                const isAI = turn.speaker === "Asistente IA";
                return (
                  <div key={index} className="flex gap-3 items-start">
                    <div
                      className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isAI
                          ? "bg-[#0D9488] text-white"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {isAI ? (
                        <Bot className="h-4 w-4" />
                      ) : (
                        <User className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1 bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs">
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-xs font-bold ${
                            isAI ? "text-[#0D9488]" : "text-slate-800"
                          }`}
                        >
                          {turn.speaker}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {turn.timeOffset}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {turn.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              showToast(
                `Transcripción de ${call.contactName} reenviada al webhook n8n de la organización.`
              );
            }}
            className="text-xs font-semibold text-[#0D9488] hover:text-[#0F766E] transition-colors cursor-pointer"
          >
            Reenviar payload a webhook n8n →
          </button>
          <button
            type="button"
            onClick={closeCallDrawer}
            className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
          >
            Cerrar Detalle
          </button>
        </div>
      </div>
    </div>
  );
}
