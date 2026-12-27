"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { isValidIndustry, readStoredDemoSession } from "@/lib/demoAuth";
import DashboardShell, {
  INDUSTRY_BOARD_META,
  NavTab,
  OPERATIONAL_BOARD_TABS,
  OperationalBoardTab,
} from "@/components/DashboardShell";
import HomeView from "@/components/views/HomeView";
import RestaurantTablesView from "@/components/views/RestaurantTablesView";
import ClinicRoomsView from "@/components/views/ClinicRoomsView";
import LawyersView from "@/components/views/LawyersView";
import RealEstateView from "@/components/views/RealEstateView";
import BarbersView from "@/components/views/BarbersView";
import ScheduleView from "@/components/views/ScheduleView";
import ConversationsView from "@/components/views/ConversationsView";
import TemplatesView from "@/components/views/TemplatesView";
import CallsView from "@/components/views/CallsView";
import AgentView from "@/components/views/AgentView";
import VoiceAgentView from "@/components/views/VoiceAgentView";
import TeamView from "@/components/views/TeamView";
import WalletView from "@/components/views/WalletView";
import SettingsView from "@/components/views/SettingsView";
import SuperadminView from "@/components/views/SuperadminView";

const VALID_TABS: NavTab[] = [
  "inicio",
  ...OPERATIONAL_BOARD_TABS,
  "horarios",
  "conversaciones",
  "plantillas",
  "llamadas",
  "agente_conversacional",
  "agente_llamadas",
  "equipo",
  "billetera",
  "configuracion",
  "superadmin",
];

function normalizeTabParam(raw: string | null): NavTab | null {
  if (!raw) return null;
  if (raw === "agente") return "agente_conversacional";
  if (VALID_TABS.includes(raw as NavTab)) return raw as NavTab;
  return null;
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    session,
    authHydrated,
    restoreSessionFromStorage,
    loginDemoSession,
    activeIndustry,
  } = useApp();

  const tabParam = normalizeTabParam(searchParams.get("tab"));
  const demoParam = searchParams.get("demo");

  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    if (tabParam) return tabParam;
    if (isValidIndustry(demoParam)) {
      return INDUSTRY_BOARD_META[demoParam].tabId;
    }
    return "inicio";
  });

  const [authChecked, setAuthChecked] = useState(false);

  // Sync URL query tab param changes cleanly
  useEffect(() => {
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  // 100% Client-side localStorage ("nexa_demo_session") guard — ZERO bounce-back loops
  useEffect(() => {
    if (isValidIndustry(demoParam)) {
      const current = session || readStoredDemoSession();
      if (!current || current.defaultIndustry !== demoParam) {
        loginDemoSession(demoParam);
      } else if (!session) {
        restoreSessionFromStorage();
      }
      setAuthChecked(true);
      return;
    }

    if (session) {
      setAuthChecked(true);
      return;
    }

    const stored = readStoredDemoSession();
    if (stored) {
      restoreSessionFromStorage();
      setAuthChecked(true);
      return;
    }

    if (authHydrated) {
      setAuthChecked(true);
      router.replace("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authHydrated, session, demoParam]);

  // Keep operational board tab aligned with active industry
  useEffect(() => {
    if (activeTab === "superadmin" && session && session.role !== "superadmin") {
      setActiveTab("inicio");
    }
    if (OPERATIONAL_BOARD_TABS.includes(activeTab as OperationalBoardTab)) {
      const expectedBoardTab = INDUSTRY_BOARD_META[activeIndustry].tabId;
      if (activeTab !== expectedBoardTab) {
        setActiveTab(expectedBoardTab);
      }
    }
  }, [activeTab, session, activeIndustry]);

  const effectiveSession = session || readStoredDemoSession();

  if (!authChecked || !effectiveSession) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm font-semibold text-slate-500">
        Cargando panel de control...
      </div>
    );
  }

  return (
    <DashboardShell activeTab={activeTab} onSelectTab={setActiveTab}>
      {activeTab === "inicio" && <HomeView onNavigate={setActiveTab} />}
      {activeTab === "reservas_clinica" && activeIndustry === "clinica" && (
        <ClinicRoomsView />
      )}
      {activeTab === "mesas" && activeIndustry === "restaurante" && (
        <RestaurantTablesView />
      )}
      {activeTab === "abogados_consultas" && activeIndustry === "abogados" && (
        <LawyersView />
      )}
      {activeTab === "propiedades_visitas" &&
        activeIndustry === "inmobiliaria" && <RealEstateView />}
      {activeTab === "barberos_turnos" && activeIndustry === "barberia" && (
        <BarbersView />
      )}
      {activeTab === "horarios" && <ScheduleView />}
      {activeTab === "conversaciones" && <ConversationsView />}
      {activeTab === "plantillas" && <TemplatesView />}
      {activeTab === "llamadas" && <CallsView />}
      {activeTab === "agente_conversacional" && <AgentView />}
      {activeTab === "agente_llamadas" && <VoiceAgentView />}
      {activeTab === "equipo" && <TeamView />}
      {activeTab === "billetera" && <WalletView />}
      {activeTab === "configuracion" && <SettingsView />}
      {activeTab === "superadmin" && effectiveSession.role === "superadmin" && (
        <SuperadminView />
      )}
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm font-semibold text-slate-500">
          Cargando panel de control...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
