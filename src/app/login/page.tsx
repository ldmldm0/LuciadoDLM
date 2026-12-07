"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { IndustryKey } from "@/types/schema";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  Lock,
  Mail,
  Scale,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";

const QUICK_DEMO_SESSIONS: {
  id: string;
  industry: IndustryKey;
  title: string;
  business: string;
  email: string;
  password: string;
  highlight: string;
  redirectPath: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "demo-clinica",
    industry: "clinica",
    title: "Clínica Médica",
    business: "Clínica Dental Sonrisa",
    email: "clinica@demo.com",
    password: "123456",
    highlight: "8 consultorios, especialidades médicas y urgencias",
    redirectPath: "/dashboard?demo=clinica&tab=reservas_clinica",
    icon: Stethoscope,
  },
  {
    id: "demo-restaurante",
    industry: "restaurante",
    title: "Restaurante",
    business: "Restaurante La Brasa",
    email: "restaurante@demo.com",
    password: "123456",
    highlight: "10 mesas, sillas, 3 Walk-in y bloqueo horario",
    redirectPath: "/dashboard?demo=restaurante&tab=mesas",
    icon: UtensilsCrossed,
  },
  {
    id: "demo-abogados",
    industry: "abogados",
    title: "Despacho de Abogados",
    business: "Salazar & Asociados",
    email: "abogados@demo.com",
    password: "123456",
    highlight: "5 abogados por materia y consultas pagadas hoy",
    redirectPath: "/dashboard?demo=abogados&tab=abogados_consultas",
    icon: Scale,
  },
  {
    id: "demo-inmobiliaria",
    industry: "inmobiliaria",
    title: "Inmobiliaria",
    business: "Inmobiliaria Horizonte",
    email: "inmobiliaria@demo.com",
    password: "123456",
    highlight: "8 propiedades, interesados, visitas y asesores",
    redirectPath: "/dashboard?demo=inmobiliaria&tab=propiedades_visitas",
    icon: Home,
  },
  {
    id: "demo-barberia",
    industry: "barberia",
    title: "Barbería / Estética",
    business: "Barbería Estilo Urbano",
    email: "barberia@demo.com",
    password: "123456",
    highlight: "5 barberos con agenda por silla y servicios",
    redirectPath: "/dashboard?demo=barberia&tab=barberos_turnos",
    icon: Scissors,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { brandName, loginDemoSession, loginWithCredentials, showToast } =
    useApp();

  const [email, setEmail] = useState("clinica@demo.com");
  const [password, setPassword] = useState("123456");

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const { redirectPath } = loginWithCredentials(email, password);
    router.push(redirectPath);
  };

  const handleQuickDemo = (item: (typeof QUICK_DEMO_SESSIONS)[number]) => {
    loginDemoSession(item.industry);
    router.push(item.redirectPath);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Left Branding Panel (#0F172A) */}
      <div className="lg:w-5/12 bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        <div>
          <Link href="/" className="flex items-center gap-3 group w-fit">
            <div className="h-11 w-11 rounded-xl bg-[#0D9488] flex items-center justify-center text-white shadow-md">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight block group-hover:text-teal-300 transition-colors">
                {brandName}
              </span>
              <span className="text-xs text-teal-400 font-medium">
                Plataforma Omnicanal de Asistentes IA
              </span>
            </div>
          </Link>

          <div className="mt-12 sm:mt-16 space-y-4 max-w-md">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Automatiza WhatsApp, Llamadas Telefónicas y la Agenda de tu negocio.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Inicia sesión con tu cuenta o selecciona cualquiera de los{" "}
              <strong className="text-white">5 rubros de demostración</strong>{" "}
              para comprobar al instante cómo se transforma todo el panel para cada industria.
            </p>
          </div>

          <div className="mt-8 space-y-3 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
              <span>Atención inmediata 24/7 por WhatsApp y llamadas de voz</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
              <span>Tableros visuales de consultorios, mesas, abogados, propiedades y barberos</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0" />
              <span>Bandeja de 3 columnas con chatbot IA y Control Humano</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 mt-10 flex items-center justify-between text-xs text-slate-400">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-teal-400 font-semibold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Volver al Inicio</span>
          </Link>
          <span className="text-teal-400 font-semibold">{brandName}</span>
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200/90 shadow-lg p-7 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Iniciar Sesión
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Elige un rubro demo para entrar directamente a su tablero operativo o inicia sesión con tu correo.
            </p>
          </div>

          {/* 5 Direct Functional Demo Rubros */}
          <div className="space-y-2.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Acceso Directo por Rubro (1 Clic)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {QUICK_DEMO_SESSIONS.map((item, idx) => {
                const Icon = item.icon;
                const isFullSpan = idx === QUICK_DEMO_SESSIONS.length - 1 && QUICK_DEMO_SESSIONS.length % 2 === 1;
                return (
                  <button
                    key={item.id}
                    type="button"
                    id={item.id}
                    onClick={() => handleQuickDemo(item)}
                    className={`rounded-xl bg-slate-50 hover:bg-teal-50/80 border border-slate-200 hover:border-[#0D9488] p-3 text-left transition-all flex flex-col justify-between gap-1.5 group cursor-pointer ${
                      isFullSpan ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-8 w-8 rounded-lg bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-slate-900 truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] font-semibold text-[#0F766E] truncate">
                            {item.business}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0D9488] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {item.highlight}
                    </p>
                    <p className="text-[10px] font-mono text-slate-500">
                      {item.email} / {item.password}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="flex-1 border-t border-slate-200" />
            <span className="px-3 text-xs font-medium text-slate-400">
              o ingresa manualmente con tu correo
            </span>
            <div className="flex-1 border-t border-slate-200" />
          </div>

          {/* Standard Email + Password Form */}
          <form onSubmit={handleFormLogin} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Correo Electrónico
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@negocio.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Contraseña
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        "Te enviamos instrucciones de recuperación a tu correo."
                      )
                    }
                    className="text-[11px] font-semibold text-[#0D9488] hover:underline cursor-pointer"
                  >
                    ¿Olvidaste?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0D9488]/20"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              id="login-submit-btn"
              className="w-full rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold py-3 px-4 text-sm shadow-md shadow-teal-950/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Iniciar Sesión</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            <span>Conexión privada y encriptada para tu negocio</span>
          </div>
        </div>
      </div>
    </div>
  );
}
