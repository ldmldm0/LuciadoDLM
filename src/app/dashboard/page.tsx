"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { isValidIndustry, readStoredDemoSession } from "@/lib/demoAuth";
import DashboardShell, { NavTab } from "@/components/DashboardShell";
import HomeView from "@/components/views/HomeView";
import RestaurantTablesView from "@/components/views/RestaurantTablesView";
import ConversationsView from "@/components/views/ConversationsView";
import CallsView from "@/components/views/CallsView";
import AgentView from "@/components/views/AgentView";
import TeamView from "@/components/views/TeamView";
import WalletView from "@/components/views/WalletView";
import SettingsView from "@/components/views/SettingsView";
import SuperadminView from "@/components/views/SuperadminView";

const VALID_TABS: NavTab[] = [
  "inicio",
  "mesas",
  "conversaciones",
  "llamadas",
  "agente",
  "equipo",
  "billetera",
  "configuracion",
  "superadmin",
];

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

  const tabParam = searchParams.get("tab") as NavTab | null;
  const demoParam = searchParams.get("demo");

  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    if (tabParam && VALID_TABS.includes(tabParam)) return tabParam;
    if (demoParam === "restaurante") return "mesas";
    return "inicio";
  });

  const [authChecked, setAuthChecked] = useState(false);

  // Sync URL query tab param changes cleanly (e.g. ?tab=mesas or ?tab=superadmin)
  useEffect(() => {
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  // 100% Client-side localStorage ("nexa_demo_session") guard — ZERO bounce-back loops
  useEffect(() => {
    // 1. If URL explicitly launched a demo industry (?demo=clinica|restaurante|inmobiliaria|barberia), ensure session is set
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

    // 2. If React state already has session, we are good!
    if (session) {
      setAuthChecked(true);
      return;
    }

    // 3. Synchronously check localStorage ("nexa_demo_session") before EVER redirecting
    const stored = readStoredDemoSession();
    if (stored) {
      restoreSessionFromStorage();
      setAuthChecked(true);
      return;
    }

    // 4. Only redirect to /login if hydration finished AND neither React state nor localStorage has a session
    if (authHydrated) {
      setAuthChecked(true);
      router.replace("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authHydrated, session, demoParam]);

  // Guard industry-specific and role-specific tabs
  useEffect(() => {
    if (activeTab === "superadmin" && session && session.role !== "superadmin") {
      setActiveTab("inicio");
    }
    if (activeTab === "mesas" && activeIndustry !== "restaurante") {
      setActiveTab("inicio");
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
      {activeTab === "mesas" && activeIndustry === "restaurante" && (
        <RestaurantTablesView />
      )}
      {activeTab === "conversaciones" && <ConversationsView />}
      {activeTab === "llamadas" && <CallsView />}
      {activeTab === "agente" && <AgentView />}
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
