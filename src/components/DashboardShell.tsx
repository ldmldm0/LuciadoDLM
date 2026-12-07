"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { INDUSTRY_OPTIONS } from "@/data/industryData";
import { IndustryKey } from "@/types/schema";
import {
  Activity,
  AlertTriangle,
  Bell,
  Bot,
  Building2,
  Check,
  Edit3,
  Home,
  Layers,
  LogOut,
  Menu,
  MessageSquare,
  PhoneCall,
  PlusCircle,
  Scale,
  Scissors,
  Settings,
  Shield,
  Sparkles,
  Stethoscope,
  Users,
  UtensilsCrossed,
  Wallet,
  X,
} from "lucide-react";
import StripeRechargeModal from "./StripeRechargeModal";
import CallDetailDrawer from "./CallDetailDrawer";

export type OperationalBoardTab =
  | "reservas_clinica"
  | "mesas"
  | "abogados_consultas"
  | "propiedades_visitas"
  | "barberos_turnos";

export type NavTab =
  | "inicio"
  | OperationalBoardTab
  | "conversaciones"
  | "llamadas"
  | "agente"
  | "equipo"
  | "billetera"
  | "configuracion"
  | "superadmin";

// Modular registry mapping each IndustryKey to its operational board tab
// Ready for future dynamic industry definitions created by Superadmin
export const INDUSTRY_BOARD_META: Record<
  IndustryKey,
  {
    tabId: OperationalBoardTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  clinica: {
    tabId: "reservas_clinica",
    label: "Reservas de Clínica",
    icon: Stethoscope,
  },
  restaurante: {
    tabId: "mesas",
    label: "Mesas y Reservas",
    icon: UtensilsCrossed,
  },
  abogados: {
    tabId: "abogados_consultas",
    label: "Abogados y Consultas",
    icon: Scale,
  },
  inmobiliaria: {
    tabId: "propiedades_visitas",
    label: "Propiedades y Visitas",
    icon: Building2,
  },
  barberia: {
    tabId: "barberos_turnos",
    label: "Barberos y Turnos",
    icon: Scissors,
  },
};

export const OPERATIONAL_BOARD_TABS: OperationalBoardTab[] = [
  "reservas_clinica",
  "mesas",
  "abogados_consultas",
  "propiedades_visitas",
  "barberos_turnos",
];

interface DashboardShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  children: React.ReactNode;
}

export default function DashboardShell({
  activeTab,
  onSelectTab,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const {
    session,
    logout,
    activeIndustry,
    setActiveIndustry,
    currentDataset,
    restaurantTables,
    clinicRooms,
    lawyers,
    realEstateProperties,
    barbers,
    brandName,
    setBrandName,
    assistantActive,
    setAssistantActive,
    prepaidBalanceUsd,
    openRechargeModal,
    conversations,
    toastMessage,
    showToast,
  } = useApp();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isEditingBrand, setIsEditingBrand] = useState(false);
  const [tempBrandName, setTempBrandName] = useState(brandName);

  const humanAlertCount = conversations.filter((c) => !c.aiEnabled).length;
  const isLowBalance = prepaidBalanceUsd < 5.0;
  const isSuperadmin = session?.role === "superadmin";

  // Dynamic live badge count for each industry's operational board
  const boardBadgeByIndustry: Record<IndustryKey, string> = {
    clinica: `${clinicRooms.filter((r) => r.status === "Disponible").length}/${clinicRooms.length}`,
    restaurante: `${restaurantTables.filter((t) => t.status === "Disponible").length}/${restaurantTables.length}`,
    abogados: `${lawyers.filter((l) => l.status === "Disponible").length}/${lawyers.length}`,
    inmobiliaria: `${realEstateProperties.filter((p) => p.status === "Disponible para Visita").length}/${realEstateProperties.length}`,
    barberia: `${barbers.filter((b) => b.status === "Disponible").length}/${barbers.length}`,
  };

  const currentBoardMeta = INDUSTRY_BOARD_META[activeIndustry];

  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number | string;
    badgeTone?: "amber" | "teal";
  }[] = [
    { id: "inicio", label: "Inicio", icon: Home },
    {
      id: currentBoardMeta.tabId,
      label: currentBoardMeta.label,
      icon: currentBoardMeta.icon,
      badge: boardBadgeByIndustry[activeIndustry],
      badgeTone: "teal",
    },
    {
      id: "conversaciones",
      label: "Conversaciones",
      icon: MessageSquare,
      badge: humanAlertCount > 0 ? humanAlertCount : undefined,
      badgeTone: "amber",
    },
    { id: "llamadas", label: "Llamadas IA", icon: PhoneCall },
    { id: "agente", label: "Agente IA", icon: Bot },
    { id: "equipo", label: "Equipo y Usuarios", icon: Users },
    { id: "billetera", label: "Billetera y Consumo", icon: Wallet },
    { id: "configuracion", label: "Configuración", icon: Settings },
  ];

  const handleSaveBrand = () => {
    if (tempBrandName.trim()) {
      setBrandName(tempBrandName.trim());
      showToast(`Marca blanca actualizada a "${tempBrandName.trim()}"`);
    }
    setIsEditingBrand(false);
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const handleIndustrySwitch = (nextInd: IndustryKey) => {
    setActiveIndustry(nextInd);
    // If user is currently viewing an operational board, seamlessly switch to the new industry's board
    if (
      OPERATIONAL_BOARD_TABS.includes(activeTab as OperationalBoardTab)
    ) {
      onSelectTab(INDUSTRY_BOARD_META[nextInd].tabId);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col lg:flex-row">
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Fixed Left Sidebar (#0F172A) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-68 bg-[#0F172A] text-slate-200 flex flex-col justify-between border-r border-slate-800 transition-transform duration-200 lg:translate-x-0 lg:static lg:shrink-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* White-Label Editable Brand Logo Header */}
          <div className="px-5 py-5 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="h-10 w-10 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center shrink-0 shadow-inner">
                <Sparkles className="h-5 w-5 text-teal-400" />
              </div>

              {isEditingBrand ? (
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  <input
                    type="text"
                    value={tempBrandName}
                    onChange={(e) => setTempBrandName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSaveBrand()}
                    autoFocus
                    className="w-full bg-slate-800 text-white text-sm font-bold px-2 py-1 rounded-md border border-teal-500 focus:outline-hidden"
                    aria-label="Editar nombre de marca blanca"
                  />
                  <button
                    type="button"
                    onClick={handleSaveBrand}
                    className="p-1 rounded-md bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                    title="Guardar marca"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="min-w-0 flex-1 group">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-base tracking-tight text-white truncate">
                      {brandName}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setTempBrandName(brandName);
                        setIsEditingBrand(true);
                      }}
                      className="opacity-70 group-hover:opacity-100 text-slate-400 hover:text-teal-400 transition-opacity p-0.5 cursor-pointer"
                      title="Personalizar nombre Marca Blanca"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-[11px] text-teal-400/90 font-medium block truncate">
                    SaaS Omnicanal • Marca Blanca
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Active Business Indicator inside Sidebar */}
          <div className="px-4 pt-3.5 pb-1">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block">
                {currentDataset.label}
              </span>
              <p className="text-xs font-extrabold text-white truncate mt-0.5">
                {currentDataset.businessName}
              </p>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav
            className="px-3 py-3 space-y-1 overflow-y-auto flex-1"
            aria-label="Navegación Principal"
          >
            <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Panel del Negocio
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0D9488]/20 text-teal-300 border border-[#0D9488]/40 shadow-xs"
                      : "text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-teal-400" : "text-slate-400"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${
                        item.badgeTone === "teal"
                          ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                          : "bg-amber-500 text-slate-950"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Exclusive Superadmin Section */}
            {isSuperadmin && (
              <div className="pt-4 mt-4 border-t border-slate-800/80 space-y-1">
                <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-teal-400 flex items-center gap-1.5">
                  <Shield className="h-3 w-3" />
                  <span>Administración Global</span>
                </div>
                <button
                  type="button"
                  id="nav-superadmin-btn"
                  onClick={() => {
                    onSelectTab("superadmin");
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === "superadmin"
                      ? "bg-[#0D9488] text-white shadow-md shadow-teal-950/40"
                      : "bg-teal-500/10 text-teal-300 border border-teal-500/30 hover:bg-teal-500/20"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Shield className="h-4 w-4 shrink-0" />
                    <span className="truncate">Superadmin (Clientes)</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-slate-950/40 text-teal-200">
                    Admin
                  </span>
                </button>
              </div>
            )}
          </nav>
        </div>

        {/* Sidebar Footer: Session Info & Logout */}
        <div className="p-4 border-t border-slate-800/80 space-y-3 bg-slate-950/30">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                  isSuperadmin
                    ? "bg-[#0D9488] text-white"
                    : "bg-teal-600/30 border border-teal-500/40 text-teal-300"
                }`}
              >
                {session?.avatarInitials || "CD"}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {session?.name || "Cliente Demo"}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {session?.email || "clinica@demo.com"}
                </p>
              </div>
            </div>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                isSuperadmin
                  ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {isSuperadmin ? "Admin" : "Owner"}
            </span>
          </div>

          <button
            type="button"
            id="sidebar-logout-btn"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-800/90 hover:bg-rose-600/90 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700/80 hover:border-rose-500 transition-all cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-7 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left: Mobile Menu + Business Name + AI Toggle */}
            <div className="flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Abrir menú lateral"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                    {currentDataset.businessName}
                  </h1>

                  <button
                    type="button"
                    id="toggle-ai-assistant-status"
                    onClick={() => {
                      const next = !assistantActive;
                      setAssistantActive(next);
                      showToast(
                        next
                          ? "Asistente IA Activado: Respondiendo WhatsApp y llamadas."
                          : "Asistente IA Pausado: Las conversaciones entrantes pasan directo a tu equipo."
                      );
                    }}
                    className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer select-none ${
                      assistantActive
                        ? "bg-teal-50 text-[#0F766E] border-teal-200 hover:bg-teal-100/80"
                        : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100/80"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        assistantActive
                          ? "bg-[#0D9488] ring-4 ring-teal-500/20"
                          : "bg-amber-500"
                      }`}
                    />
                    <span>{assistantActive ? "IA Activa" : "IA Pausada"}</span>
                    <span
                      className={`w-7 h-4 flex items-center rounded-full p-0.5 transition-colors ${
                        assistantActive ? "bg-[#0D9488]" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`bg-white w-3 h-3 rounded-full shadow-xs transform transition-transform ${
                          assistantActive ? "translate-x-3" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  {currentDataset.specialty}
                </p>
              </div>
            </div>

            {/* Right: Live Industry Switcher ("Modo Demo Rubro") + Balance + Recharge */}
            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <div className="flex items-center gap-2 bg-slate-100 border border-slate-200/90 rounded-xl px-2.5 py-1.5">
                <Layers className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                <label
                  htmlFor="industry-demo-selector"
                  className="text-[11px] font-bold text-slate-500 hidden xl:inline whitespace-nowrap"
                >
                  Modo Demo Rubro:
                </label>
                <select
                  id="industry-demo-selector"
                  value={activeIndustry}
                  onChange={(e) =>
                    handleIndustrySwitch(e.target.value as IndustryKey)
                  }
                  className="bg-transparent text-xs font-bold text-slate-900 focus:outline-hidden cursor-pointer pr-1"
                  aria-label="Modo Demo Rubro"
                >
                  {INDUSTRY_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {isLowBalance && (
                <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold animate-pulse">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>Saldo bajo (${prepaidBalanceUsd.toFixed(2)})</span>
                </div>
              )}

              <div className="hidden sm:flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <Activity className="h-3.5 w-3.5 text-[#0D9488]" />
                <span className="text-xs text-slate-500">Saldo:</span>
                <span
                  className={`text-xs font-extrabold font-mono ${
                    isLowBalance ? "text-rose-600" : "text-slate-900"
                  }`}
                >
                  ${prepaidBalanceUsd.toFixed(2)} USD
                </span>
              </div>

              <button
                type="button"
                id="header-quick-recharge-btn"
                onClick={() => openRechargeModal(50)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-xs px-3.5 py-2 shadow-xs transition-all cursor-pointer"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                <span>Recargar Saldo</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTab("conversaciones")}
                className="relative p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                title="Ver conversaciones"
              >
                <Bell className="h-4 w-4" />
                {humanAlertCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
                    {humanAlertCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Toast Notification Banner */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 max-w-md rounded-xl bg-[#0F172A] text-white px-4 py-3 shadow-xl border border-teal-500/40 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="h-7 w-7 rounded-lg bg-[#0D9488] flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <p className="text-xs sm:text-sm font-medium leading-snug">
              {toastMessage}
            </p>
          </div>
        )}

        {/* Active View Content */}
        <main className="flex-1 p-4 sm:p-7 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Global Interactive Modals & Drawers */}
      <StripeRechargeModal />
      <CallDetailDrawer />
    </div>
  );
}
