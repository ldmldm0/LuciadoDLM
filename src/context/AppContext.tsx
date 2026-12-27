"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  AICallRecord,
  ActivityMovement,
  AgentConfig,
  AuthSession,
  BarberAppointment,
  BarberProfile,
  BusinessProfileConfig,
  BusinessScheduleState,
  ClinicAppointment,
  ClinicRoom,
  DailyUsagePoint,
  IndustryDataset,
  IndustryKey,
  LawyerProfile,
  LegalConsultation,
  LegalSpecialty,
  MediaAttachment,
  MedicalSpecialty,
  OmnichannelConversation,
  PropertyVisit,
  ProviderConsumptionBreakdown,
  RealEstateAdvisor,
  RealEstateProperty,
  RechargeRecord,
  RestaurantTable,
  SpecialistWorker,
  SuperadminClientOrg,
  SystemAlertCode,
  SystemStatusAlert,
  TableReservation,
  TeamMember,
  TeamMemberRole,
  TemplateStatus,
  VoiceAgentConfig,
  WeeklyScheduleDay,
  WhatsAppTemplate,
} from "@/types/schema";
import {
  INDUSTRY_DATASETS,
  INITIAL_RECHARGE_HISTORY,
  INITIAL_SUPERADMIN_CLIENTS,
} from "@/data/industryData";
import {
  INITIAL_RESTAURANT_TABLES,
  RESERVATION_TIME_SLOTS,
} from "@/data/restaurantTablesData";
import {
  INITIAL_BARBERS,
  INITIAL_CLINIC_ROOMS,
  INITIAL_LAWYERS,
  INITIAL_REAL_ESTATE_PROPERTIES,
  LEGAL_SPECIALTIES,
  MEDICAL_SPECIALTIES,
  REAL_ESTATE_ADVISORS,
} from "@/data/industryBoardsData";
import { INITIAL_SCHEDULES_BY_INDUSTRY } from "@/data/scheduleData";
import {
  ALL_CONVERSATION_CHANNELS,
  EXTRA_MULTICHANNEL_CONVERSATIONS_BY_INDUSTRY,
  INITIAL_BUSINESS_FILES_BY_INDUSTRY,
  INITIAL_SPECIALISTS_BY_INDUSTRY,
  INITIAL_VOICE_AGENT_BY_INDUSTRY,
  INITIAL_WHATSAPP_TEMPLATES_BY_INDUSTRY,
} from "@/data/extensionsData";
import {
  DEMO_SESSION_PROFILES,
  clearStoredDemoSession,
  isValidIndustry,
  readStoredDemoSession,
  writeStoredDemoSession,
} from "@/lib/demoAuth";

interface AppContextType {
  // Authentication & Roles (100% client-side localStorage: nexa_demo_session)
  session: AuthSession | null;
  authHydrated: boolean;
  restoreSessionFromStorage: () => AuthSession | null;
  loginDemoSession: (industry: IndustryKey) => AuthSession;
  loginWithCredentials: (
    email: string,
    password: string
  ) => { session: AuthSession; redirectPath: string };
  logout: () => void;

  // Dynamic Live Industry Switcher ("Modo Demo Rubro")
  activeIndustry: IndustryKey;
  setActiveIndustry: (industry: IndustryKey) => void;
  currentDataset: IndustryDataset;

  // Global White-Label & Business Config
  brandName: string;
  setBrandName: (name: string) => void;
  businessConfig: BusinessProfileConfig;
  updateBusinessConfig: (partial: Partial<BusinessProfileConfig>) => void;
  assistantActive: boolean;
  setAssistantActive: (active: boolean) => void;

  // Prepaid Balance & Billing (Stripe Checkout simulation)
  prepaidBalanceUsd: number;
  setPrepaidBalanceUsd: (val: number) => void;
  rechargeBalance: (amountUsd: number, cardLast4?: string) => void;
  rechargeHistory: RechargeRecord[];
  isRechargeModalOpen: boolean;
  rechargePresetAmount: number;
  openRechargeModal: (presetAmount?: number) => void;
  closeRechargeModal: () => void;

  // Dashboard Metrics & Live Simulator
  dailyUsage: DailyUsagePoint[];
  movements: ActivityMovement[];
  consumptionBreakdown: ProviderConsumptionBreakdown[];
  simulateIncomingInteraction: (type: "whatsapp" | "call") => void;

  // 1. Restaurant Board (Preserved intact)
  restaurantTables: RestaurantTable[];
  allowAIBackupTables: boolean;
  setAllowAIBackupTables: (allow: boolean) => void;
  reserveRestaurantTable: (
    tableId: string,
    reservation: TableReservation,
    markAsOccupied?: boolean
  ) => void;
  releaseRestaurantTable: (tableId: string) => void;
  markTableOccupied: (tableId: string) => void;

  // 2. Clinic Board ("Reservas de Clínica")
  clinicRooms: ClinicRoom[];
  assignClinicAppointment: (
    roomId: string,
    appointment: ClinicAppointment,
    startImmediately?: boolean
  ) => void;
  startClinicConsultation: (roomId: string) => void;
  releaseClinicRoom: (roomId: string) => void;

  // 3. Law Firm Board ("Abogados y Consultas")
  lawyers: LawyerProfile[];
  scheduleLegalConsultation: (
    lawyerId: string,
    consultation: Omit<LegalConsultation, "id">,
    startNow?: boolean
  ) => void;
  releaseLawyerSlot: (lawyerId: string) => void;

  // 4. Real Estate Board ("Propiedades y Visitas")
  realEstateProperties: RealEstateProperty[];
  realEstateAdvisors: RealEstateAdvisor[];
  schedulePropertyVisit: (
    propertyId: string,
    visit: PropertyVisit,
    markNegotiation?: boolean
  ) => void;
  releasePropertyVisit: (propertyId: string) => void;

  // 5. Barbershop Board ("Barberos y Turnos")
  barbers: BarberProfile[];
  scheduleBarberAppointment: (
    barberId: string,
    appointment: Omit<BarberAppointment, "id">,
    startNow?: boolean
  ) => void;
  releaseBarberChair: (barberId: string) => void;

  // 3-Column Integrated Multichannel Inbox & Interactive AI Chatbot Simulator
  conversations: OmnichannelConversation[];
  typingConversationId: string | null;
  toggleConversationAI: (conversationId: string) => void;
  sendChatMessage: (conversationId: string, text: string) => void;
  sendTemplateToConversation: (
    conversationId: string,
    template: WhatsAppTemplate,
    resolvedText: string
  ) => void;
  updateConversationNotes: (conversationId: string, notes: string) => void;

  // WhatsApp Templates Module ("Plantillas")
  whatsappTemplates: WhatsAppTemplate[];
  createWhatsAppTemplate: (
    tpl: Omit<WhatsAppTemplate, "id" | "status" | "updatedAt">
  ) => void;
  updateWhatsAppTemplateStatus: (
    templateId: string,
    status: TemplateStatus,
    rejectionReason?: string
  ) => void;
  deleteWhatsAppTemplate: (templateId: string) => void;

  // AI Voice Calls & Transcript Drawer
  calls: AICallRecord[];
  selectedCallForDrawer: AICallRecord | null;
  openCallDrawer: (call: AICallRecord) => void;
  closeCallDrawer: () => void;

  // Module 2A: Conversational AI Agent (Messaging)
  agentConfig: AgentConfig;
  saveAgentConfig: (config: AgentConfig) => void;
  toggleConversationalAgentEnabled: (enabled: boolean) => void;
  updateAssistantName: (name: string) => void;
  resetAgentConfigToDefault: () => void;

  // Module 2B: Voice Calls AI Agent (Phone)
  voiceAgentConfig: VoiceAgentConfig;
  saveVoiceAgentConfig: (config: VoiceAgentConfig) => void;
  toggleVoiceAgentEnabled: (enabled: boolean) => void;
  resetVoiceAgentConfigToDefault: () => void;

  // Business Media Files / Photos / PDF Catalogs
  businessFiles: MediaAttachment[];
  addBusinessFile: (
    file: Omit<MediaAttachment, "id" | "uploadedAt">
  ) => MediaAttachment;
  removeBusinessFile: (fileId: string) => void;

  // Weekly Schedule & Monthly Visual Availability Calendar (Green / Red)
  businessSchedule: BusinessScheduleState;
  updateWeeklySchedule: (weekly: WeeklyScheduleDay[]) => void;
  toggleCalendarDate: (isoDate: string) => void;

  // Apple-Style Welcome & 3-Step Onboarding Wizard
  showOnboarding: boolean;
  openOnboarding: () => void;
  dismissOnboarding: () => void;
  completeOnboarding: (payload: {
    businessName: string;
    assistantName: string;
    specialty: string;
    address: string;
    whatsappPhone: string;
    notificationEmail: string;
    openHour: string;
    closeHour: string;
    businessDays: string[];
    tone: AgentConfig["tone"];
  }) => void;

  // Team, Multi-User ($10/mo) & Synced Specialists
  teamMembers: TeamMember[];
  addTeamMember: (member: {
    name: string;
    email: string;
    phone?: string;
    specialty?: string;
    role: Exclude<TeamMemberRole, "Owner">;
    channels: string[];
  }) => void;
  updateTeamMember: (
    memberId: string,
    updates: {
      name: string;
      email: string;
      phone: string;
      specialty: string;
      role: TeamMemberRole;
    }
  ) => void;
  toggleTeamMemberStatus: (memberId: string) => void;
  updateTeamMemberRole: (
    memberId: string,
    role: Exclude<TeamMemberRole, "Owner">
  ) => void;
  removeTeamMember: (memberId: string) => void;

  specialists: SpecialistWorker[];
  updateSpecialist: (
    specialistId: string,
    updates: {
      name: string;
      email: string;
      phone: string;
      specialty: string;
      role: Exclude<TeamMemberRole, "Owner">;
    }
  ) => void;

  // Superadmin Multi-Tenant Client Organizations
  superadminClients: SuperadminClientOrg[];
  toggleClientOrgStatus: (orgId: string) => void;
  updateClientOrgTechConfig: (
    orgId: string,
    updates: Partial<SuperadminClientOrg>
  ) => void;
  addClientOrg: (
    newOrg: Omit<
      SuperadminClientOrg,
      "id" | "ownerId" | "createdAt" | "lastWebhookPing"
    >
  ) => void;

  // White-label System Status Alerts & Error Codes
  systemAlert: SystemStatusAlert | null;
  isSystemAlertDismissed: boolean;
  triggerSystemAlert: (code: SystemAlertCode) => void;
  dismissSystemAlert: () => void;
  reopenSystemAlert: () => void;
  activateManualModeFromAlert: () => void;

  // UI Toasts
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SYSTEM_ALERT_CATALOG: Record<
  Exclude<SystemAlertCode, "OK">,
  Omit<SystemStatusAlert, "triggeredAt">
> = {
  "ERR-010A": {
    code: "ERR-010A",
    severity: "critical",
    title: "Asistente IA pausado temporalmente",
    message:
      "El asistente de IA se pausó temporalmente. Activa el modo manual para seguir respondiendo mensajes.",
  },
  "ERR-012C": {
    code: "ERR-012C",
    severity: "critical",
    title: "Problema de conexión detectado",
    message:
      "Tu sistema presenta un problema de conexión. Contacta a servicio al cliente con el código ERR-012C.",
  },
  "ERR-030D": {
    code: "ERR-030D",
    severity: "warning",
    title: "Retraso en sincronización de calendario",
    message:
      "La sincronización de tu calendario presenta un retraso. Revisa las próximas citas manualmente.",
  },
};

function buildInitialDatasets(): Record<IndustryKey, IndustryDataset> {
  const cloned = structuredClone(INDUSTRY_DATASETS);
  (Object.keys(cloned) as IndustryKey[]).forEach((key) => {
    const extra = structuredClone(
      EXTRA_MULTICHANNEL_CONVERSATIONS_BY_INDUSTRY[key] || []
    );
    cloned[key].conversations = [...cloned[key].conversations, ...extra];
    cloned[key].agentConfig = {
      ...cloned[key].agentConfig,
      enabled: cloned[key].agentConfig.enabled ?? true,
      enabledChannels:
        cloned[key].agentConfig.enabledChannels ?? [...ALL_CONVERSATION_CHANNELS],
    };
  });
  return cloned;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authHydrated, setAuthHydrated] = useState<boolean>(false);
  const [activeIndustry, setActiveIndustryState] =
    useState<IndustryKey>("clinica");

  const [datasetsByIndustry, setDatasetsByIndustry] = useState<
    Record<IndustryKey, IndustryDataset>
  >(() => buildInitialDatasets());

  const [brandName, setBrandName] = useState<string>("NexaAI Cloud");
  const [assistantActive, setAssistantActive] = useState<boolean>(true);
  const [prepaidBalanceUsd, setPrepaidBalanceUsd] = useState<number>(18.4);
  const [rechargeHistory, setRechargeHistory] = useState<RechargeRecord[]>(
    INITIAL_RECHARGE_HISTORY
  );

  // 1. Specialized Restaurant Tables State (Preserved intact)
  const [restaurantTables, setRestaurantTables] = useState<RestaurantTable[]>(
    () => structuredClone(INITIAL_RESTAURANT_TABLES)
  );
  const [allowAIBackupTables, setAllowAIBackupTablesState] =
    useState<boolean>(false);

  // 2. Clinic Rooms State
  const [clinicRooms, setClinicRooms] = useState<ClinicRoom[]>(() =>
    structuredClone(INITIAL_CLINIC_ROOMS)
  );

  // 3. Law Firm Lawyers State
  const [lawyers, setLawyers] = useState<LawyerProfile[]>(() =>
    structuredClone(INITIAL_LAWYERS)
  );

  // 4. Real Estate Properties & Synced Advisors State
  const [realEstateProperties, setRealEstateProperties] = useState<
    RealEstateProperty[]
  >(() => structuredClone(INITIAL_REAL_ESTATE_PROPERTIES));
  const [realEstateAdvisors, setRealEstateAdvisors] = useState<
    RealEstateAdvisor[]
  >(() => structuredClone(REAL_ESTATE_ADVISORS));

  // 5. Barbershop Barbers State
  const [barbers, setBarbers] = useState<BarberProfile[]>(() =>
    structuredClone(INITIAL_BARBERS)
  );

  // 6. Weekly Schedule & Monthly Visual Availability Calendar State
  const [schedulesByIndustry, setSchedulesByIndustry] = useState<
    Record<IndustryKey, BusinessScheduleState>
  >(() => structuredClone(INITIAL_SCHEDULES_BY_INDUSTRY));

  // 7. WhatsApp Templates per Industry
  const [templatesByIndustry, setTemplatesByIndustry] = useState<
    Record<IndustryKey, WhatsAppTemplate[]>
  >(() => structuredClone(INITIAL_WHATSAPP_TEMPLATES_BY_INDUSTRY));

  // 8. Independent Voice Calls AI Agent per Industry
  const [voiceAgentByIndustry, setVoiceAgentByIndustry] = useState<
    Record<IndustryKey, VoiceAgentConfig>
  >(() => structuredClone(INITIAL_VOICE_AGENT_BY_INDUSTRY));

  // 9. Business Media Files / Photos / PDFs per Industry
  const [filesByIndustry, setFilesByIndustry] = useState<
    Record<IndustryKey, MediaAttachment[]>
  >(() => structuredClone(INITIAL_BUSINESS_FILES_BY_INDUSTRY));

  // 10. Synced Specialists per Industry
  const [specialistsByIndustry, setSpecialistsByIndustry] = useState<
    Record<IndustryKey, SpecialistWorker[]>
  >(() => structuredClone(INITIAL_SPECIALISTS_BY_INDUSTRY));

  // Apple-style Welcome & 3-Step Onboarding Wizard state
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  // White-label Global System Status Alerts state
  const [systemAlert, setSystemAlert] = useState<SystemStatusAlert | null>(
    null
  );
  const [isSystemAlertDismissed, setIsSystemAlertDismissed] =
    useState<boolean>(false);

  // Typing indicator for 1-second fictitious AI chatbot simulator
  const [typingConversationId, setTypingConversationId] = useState<
    string | null
  >(null);

  // Keep latest tables & industry refs for async 1-sec bot responses
  const tablesRef = useRef<RestaurantTable[]>(restaurantTables);
  tablesRef.current = restaurantTables;
  const allowBackupRef = useRef<boolean>(allowAIBackupTables);
  allowBackupRef.current = allowAIBackupTables;

  // Hydrate persisted session from localStorage ("nexa_demo_session") on client mount
  useEffect(() => {
    const stored = readStoredDemoSession();
    if (stored) {
      setSession(stored);
      if (isValidIndustry(stored.defaultIndustry)) {
        setActiveIndustryState(stored.defaultIndustry);
      }
    }
    setAuthHydrated(true);
  }, []);

  const restoreSessionFromStorage = (): AuthSession | null => {
    const stored = readStoredDemoSession();
    if (stored) {
      setSession(stored);
      if (isValidIndustry(stored.defaultIndustry)) {
        setActiveIndustryState(stored.defaultIndustry);
      }
      setAuthHydrated(true);
    }
    return stored;
  };

  const persistSession = (next: AuthSession | null) => {
    if (next) {
      writeStoredDemoSession(next);
      setSession(next);
      setAuthHydrated(true);
    } else {
      clearStoredDemoSession();
      setSession(null);
    }
  };

  const persistIndustry = (industry: IndustryKey) => {
    setActiveIndustryState(industry);
    const current = readStoredDemoSession();
    if (current) {
      const updated: AuthSession = { ...current, defaultIndustry: industry };
      writeStoredDemoSession(updated);
      setSession(updated);
    }
  };

  // Per-industry business technical settings
  const [businessSettingsMap, setBusinessSettingsMap] = useState<
    Record<IndustryKey, BusinessProfileConfig>
  >(() => {
    const emailByKey: Record<IndustryKey, string> = {
      clinica: "notificaciones@clinicasonrisa.com",
      restaurante: "reservas@labrasa.mx",
      abogados: "contacto@salazarlegal.mx",
      inmobiliaria: "comercial@horizonte.mx",
      barberia: "agenda@estilourbano.mx",
    };
    const buildConfig = (key: IndustryKey): BusinessProfileConfig => {
      const ds = INDUSTRY_DATASETS[key];
      return {
        brandName: "NexaAI Cloud",
        brandSubtitle: "Plataforma Marca Blanca",
        businessName: ds.businessName,
        taxId: "B-84920115",
        address: ds.address,
        notificationEmail: emailByKey[key],
        timezone: "America/Santiago (GMT-3)",
        specialty: ds.specialty,
        whatsappConnected: true,
        whatsappPhone: ds.whatsappPhone,
        whatsappBusinessId: `WABA-${key.toUpperCase()}-9081`,
        voiceLineStatus: "Desvío activo",
        voiceVirtualNumber: "+56 2 2901 4400 (Línea Virtual)",
        voiceForwardFrom: ds.whatsappPhone,
        lowBalanceThresholdUsd: 10.0,
        lowBalanceWhatsappAlert: true,
        lowBalanceNotifyPhone: ds.whatsappPhone,
        n8nWebhookUrl: `https://n8n.plataforma-ia.com/webhook/org_${key}_demo`,
        chatwootInboxUrl: `https://crm.plataforma-ia.com/app/accounts/${key}/inbox`,
      };
    };
    return {
      clinica: buildConfig("clinica"),
      restaurante: buildConfig("restaurante"),
      barberia: buildConfig("barberia"),
      inmobiliaria: buildConfig("inmobiliaria"),
      abogados: buildConfig("abogados"),
    };
  });

  const [superadminClients, setSuperadminClients] = useState<
    SuperadminClientOrg[]
  >(INITIAL_SUPERADMIN_CLIENTS);

  const [isRechargeModalOpen, setIsRechargeModalOpen] =
    useState<boolean>(false);
  const [rechargePresetAmount, setRechargePresetAmount] = useState<number>(50);
  const [selectedCallForDrawer, setSelectedCallForDrawer] =
    useState<AICallRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4200);
  };

  // Auth actions
  const loginDemoSession = (industry: IndustryKey): AuthSession => {
    const profile = DEMO_SESSION_PROFILES[industry];
    persistSession(profile);
    persistIndustry(industry);
    setShowOnboarding(true);
    const ds = datasetsByIndustry[industry];
    showToast(`Bienvenido a ${ds.businessName}`);
    return profile;
  };

  const loginWithCredentials = (
    email: string,
    password: string
  ): { session: AuthSession; redirectPath: string } => {
    const normalized = email.trim().toLowerCase();

    // Discreet Superadmin activation ONLY when exact admin credentials are typed manually
    if (normalized === "admin@plataforma.com" && password === "admin123") {
      const adminSession: AuthSession = {
        userId: "usr_superadmin_00",
        organizationId: "org_platform_root",
        name: "Administrador Global",
        email: "admin@plataforma.com",
        role: "superadmin",
        avatarInitials: "AG",
        defaultIndustry: "clinica",
      };
      persistSession(adminSession);
      setShowOnboarding(false);
      showToast("Acceso administrativo global habilitado.");
      return { session: adminSession, redirectPath: "/dashboard?tab=superadmin" };
    }

    if (normalized === "restaurante@demo.com") {
      const s = loginDemoSession("restaurante");
      return { session: s, redirectPath: "/dashboard?demo=restaurante&tab=mesas" };
    }

    if (normalized === "abogados@demo.com") {
      const s = loginDemoSession("abogados");
      return {
        session: s,
        redirectPath: "/dashboard?demo=abogados&tab=abogados_consultas",
      };
    }

    if (normalized === "inmobiliaria@demo.com") {
      const s = loginDemoSession("inmobiliaria");
      return {
        session: s,
        redirectPath: "/dashboard?demo=inmobiliaria&tab=propiedades_visitas",
      };
    }

    if (normalized === "barberia@demo.com") {
      const s = loginDemoSession("barberia");
      return {
        session: s,
        redirectPath: "/dashboard?demo=barberia&tab=barberos_turnos",
      };
    }

    if (normalized === "clinica@demo.com") {
      const s = loginDemoSession("clinica");
      return {
        session: s,
        redirectPath: "/dashboard?demo=clinica&tab=reservas_clinica",
      };
    }

    // Any other email opens default client demo cleanly
    const customSession: AuthSession = {
      userId: "usr_owner_demo_01",
      organizationId: "org_clinica_sonrisa",
      name: normalized.split("@")[0] || "Cliente Demo",
      email: normalized || "clinica@demo.com",
      role: "client",
      avatarInitials: (normalized.slice(0, 2) || "CD").toUpperCase(),
      defaultIndustry: "clinica",
    };
    persistSession(customSession);
    persistIndustry("clinica");
    setShowOnboarding(true);
    showToast(`Sesión iniciada correctamente (${customSession.email}).`);
    return { session: customSession, redirectPath: "/dashboard" };
  };

  const logout = () => {
    persistSession(null);
    setShowOnboarding(false);
    setSystemAlert(null);
    setIsSystemAlertDismissed(false);
    setSelectedCallForDrawer(null);
    setIsRechargeModalOpen(false);
    setTypingConversationId(null);
    showToast("Has cerrado sesión correctamente.");
  };

  const setActiveIndustry = (industry: IndustryKey) => {
    persistIndustry(industry);
    setSelectedCallForDrawer(null);
    setTypingConversationId(null);
    const ds = datasetsByIndustry[industry];
    showToast(`Modo Demo cambiado a ${ds.label}: "${ds.businessName}"`);
  };

  const currentDataset = datasetsByIndustry[activeIndustry];
  const businessConfig = {
    ...businessSettingsMap[activeIndustry],
    brandName,
  };

  const updateBusinessConfig = (partial: Partial<BusinessProfileConfig>) => {
    if (partial.brandName) {
      setBrandName(partial.brandName);
    }
    setBusinessSettingsMap((prev) => ({
      ...prev,
      [activeIndustry]: {
        ...prev[activeIndustry],
        ...partial,
      },
    }));
    if (partial.businessName) {
      setDatasetsByIndustry((prev) => ({
        ...prev,
        [activeIndustry]: {
          ...prev[activeIndustry],
          businessName: partial.businessName!,
        },
      }));
    }
  };

  const updateIndustryDataset = (
    industryKey: IndustryKey,
    updater: (ds: IndustryDataset) => IndustryDataset
  ) => {
    setDatasetsByIndustry((prev) => ({
      ...prev,
      [industryKey]: updater(prev[industryKey]),
    }));
  };

  // Restaurant Tables Actions
  const setAllowAIBackupTables = (allow: boolean) => {
    setAllowAIBackupTablesState(allow);
    showToast(
      allow
        ? "Mesas de respaldo (Walk-in) habilitadas para que la IA pueda asignarlas si el salón se llena."
        : "Regla Walk-in protegida: Las 3 mesas de respaldo quedan bloqueadas solo para clientes sin reserva."
    );
  };

  const reserveRestaurantTable = (
    tableId: string,
    reservation: TableReservation,
    markAsOccupied = false
  ) => {
    setRestaurantTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status: markAsOccupied ? "Ocupada" : "Reservada",
              reservation,
            }
          : t
      )
    );
    const target = tablesRef.current.find((t) => t.id === tableId);
    showToast(
      `${target?.label || "Mesa"} bloqueada para ${reservation.guestName} (${reservation.partySize} pers. • ${reservation.timeSlot}).`
    );
  };

  const releaseRestaurantTable = (tableId: string) => {
    const target = tablesRef.current.find((t) => t.id === tableId);
    setRestaurantTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? { ...t, status: "Disponible", reservation: undefined }
          : t
      )
    );
    showToast(
      `${target?.label || "Mesa"} liberada y marcada como Disponible para nuevas reservas.`
    );
  };

  const markTableOccupied = (tableId: string) => {
    const target = tablesRef.current.find((t) => t.id === tableId);
    setRestaurantTables((prev) =>
      prev.map((t) =>
        t.id === tableId && t.reservation ? { ...t, status: "Ocupada" } : t
      )
    );
    showToast(
      `Check-in confirmado: ${target?.label || "Mesa"} marcada como Ocupada.`
    );
  };

  // 2. Clinic Rooms Actions
  const assignClinicAppointment = (
    roomId: string,
    appointment: ClinicAppointment,
    startImmediately = false
  ) => {
    setClinicRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              status: startImmediately ? "En Consulta" : "Reservada",
              appointment,
            }
          : r
      )
    );
    showToast(
      `Cita asignada para ${appointment.patientName} (${appointment.timeSlot}).`
    );
  };

  const startClinicConsultation = (roomId: string) => {
    setClinicRooms((prev) =>
      prev.map((r) =>
        r.id === roomId && r.appointment ? { ...r, status: "En Consulta" } : r
      )
    );
    showToast("Consulta iniciada en consultorio.");
  };

  const releaseClinicRoom = (roomId: string) => {
    setClinicRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? { ...r, status: "Disponible", appointment: undefined }
          : r
      )
    );
    showToast("Consultorio liberado y disponible para nueva cita.");
  };

  // 3. Law Firm Lawyers Actions
  const scheduleLegalConsultation = (
    lawyerId: string,
    consultation: Omit<LegalConsultation, "id">,
    startNow = false
  ) => {
    const created: LegalConsultation = {
      ...consultation,
      id: `leg-${Date.now()}`,
    };
    setLawyers((prev) =>
      prev.map((l) =>
        l.id === lawyerId
          ? {
              ...l,
              status: startNow
                ? "En Consulta"
                : l.status === "En Consulta"
                ? "En Consulta"
                : "Próxima cita hoy",
              consultationsToday: [...l.consultationsToday, created],
            }
          : l
      )
    );
    showToast(
      `Consulta agendada: ${created.clientName} (${created.caseType} · ${created.time}).`
    );
  };

  const releaseLawyerSlot = (lawyerId: string) => {
    setLawyers((prev) =>
      prev.map((l) => {
        if (l.id !== lawyerId) return l;
        const remaining = l.consultationsToday.slice(1);
        return {
          ...l,
          status: remaining.length > 0 ? "Próxima cita hoy" : "Disponible",
          consultationsToday: remaining,
        };
      })
    );
    showToast("Consulta finalizada y agenda del abogado actualizada.");
  };

  // 4. Real Estate Properties Actions
  const schedulePropertyVisit = (
    propertyId: string,
    visit: PropertyVisit,
    markNegotiation = false
  ) => {
    setRealEstateProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              interestedCount: p.interestedCount + 1,
              visitsTodayCount: p.visitsTodayCount + 1,
              status: markNegotiation
                ? "En Negociación / Apartada"
                : "Visita Agendada",
              visit,
            }
          : p
      )
    );
    showToast(
      `Visita agendada para ${visit.visitorName} (${visit.timeSlot})${
        visit.advisorName ? ` · Asesor: ${visit.advisorName}` : ""
      }.`
    );
  };

  const releasePropertyVisit = (propertyId: string) => {
    setRealEstateProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              status: "Disponible para Visita",
              visit: undefined,
            }
          : p
      )
    );
    showToast("Visita finalizada. Propiedad marcada como Disponible para Visita.");
  };

  // 5. Barbershop Barbers Actions
  const scheduleBarberAppointment = (
    barberId: string,
    appointment: Omit<BarberAppointment, "id">,
    startNow = false
  ) => {
    const created: BarberAppointment = {
      ...appointment,
      id: `ba-${Date.now()}`,
    };
    setBarbers((prev) =>
      prev.map((b) =>
        b.id === barberId
          ? {
              ...b,
              status: startNow
                ? "Atendiendo ahora"
                : b.status === "Atendiendo ahora"
                ? "Atendiendo ahora"
                : "Próxima cita hoy",
              appointmentsToday: [...b.appointmentsToday, created],
            }
          : b
      )
    );
    showToast(
      `Turno agendado: ${created.clientName} — ${created.service} (${created.time}).`
    );
  };

  const releaseBarberChair = (barberId: string) => {
    setBarbers((prev) =>
      prev.map((b) => {
        if (b.id !== barberId) return b;
        const remaining = b.appointmentsToday.slice(1);
        return {
          ...b,
          status: remaining.length > 0 ? "Próxima cita hoy" : "Disponible",
          appointmentsToday: remaining,
        };
      })
    );
    showToast("Silla liberada y estado del barbero actualizado.");
  };

  // Recharge modal & Stripe flow
  const openRechargeModal = (presetAmount = 50) => {
    setRechargePresetAmount(presetAmount);
    setIsRechargeModalOpen(true);
  };

  const closeRechargeModal = () => setIsRechargeModalOpen(false);

  const rechargeBalance = (amountUsd: number, cardLast4 = "4242") => {
    setPrepaidBalanceUsd((prev) => Number((prev + amountUsd).toFixed(2)));
    const newRecord: RechargeRecord = {
      id: `rec-${Date.now()}`,
      date: "Ahora mismo",
      amountUsd,
      method: `Visa •••• ${cardLast4} (Stripe Checkout)`,
      invoiceId: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Pagado",
    };
    setRechargeHistory((prev) => [newRecord, ...prev]);

    setSuperadminClients((prev) =>
      prev.map((org) =>
        org.industry === activeIndustry
          ? {
              ...org,
              prepaidBalanceUsd: Number(
                (org.prepaidBalanceUsd + amountUsd).toFixed(2)
              ),
            }
          : org
      )
    );

    showToast(
      `Recarga exitosa: +$${amountUsd.toFixed(2)} USD acreditados en tu billetera prepago.`
    );
  };

  // Build smart fictitious bot response based on industry & user message
  const generateSmartBotReply = (
    industry: IndustryKey,
    contactName: string,
    userMessage: string,
    ds: IndustryDataset
  ): string => {
    const lower = userMessage.toLowerCase();
    const firstName = contactName.split(" ")[0];

    if (industry === "restaurante") {
      // Check requested party size if mentioned
      const partyMatch = lower.match(/(\d+)\s*(personas|pers|pax|sillas|lugares)?/);
      const requestedSeats = partyMatch ? Math.min(12, Math.max(1, Number(partyMatch[1]))) : 4;

      if (lower.includes("menu") || lower.includes("menú") || lower.includes("carta") || lower.includes("gluten") || lower.includes("vege")) {
        return `¡Con mucho gusto, ${firstName}! 🔥 En ${ds.businessName} todos nuestros cortes a la parrilla son 100% libres de gluten y también contamos con provoleta, vegetales al grill y pastas artesanales. ¿Deseas que te aparte una mesa para hoy o mañana?`;
      }

      const eligibleTables = tablesRef.current.filter(
        (t) =>
          t.status === "Disponible" &&
          t.seats >= requestedSeats &&
          (!t.isBackupWalkIn || allowBackupRef.current)
      );

      if (eligibleTables.length > 0) {
        const picked = eligibleTables[0];
        const slotObj =
          lower.includes("20") || lower.includes("8") || lower.includes("noche") || lower.includes("cena")
            ? RESERVATION_TIME_SLOTS[4] // 20:00 - 22:00
            : RESERVATION_TIME_SLOTS[1]; // 14:00 - 16:00

        return `¡Excelente, ${firstName}! 🥩 Revisé nuestro mapa de mesas en tiempo real y tengo disponible la **${picked.label}** (${picked.seats} sillas en ${picked.zone}) para el bloque **${slotObj.slot}**. Si confirmas, la bloqueo a tu nombre de inmediato y te envío el pase de valet parking.`;
      }

      return `Gracias por escribir, ${firstName}. En este momento las mesas regulares para ${requestedSeats} personas están completas en ese bloque (mantenemos 3 mesas de respaldo Walk-in). Tengo disponibilidad a partir de las 21:30 hrs o puedo avisar al encargado para liberar una mesa VIP. ¿Qué prefieres?`;
    }

    if (industry === "clinica") {
      if (lower.includes("dolor") || lower.includes("sangrado") || lower.includes("urgencia") || lower.includes("inflama")) {
        return `${firstName}, entiendo que presentas molestias importantes. He marcado tu mensaje como prioritario para la Dra. Valeria Soto y nuestro equipo clínico te atenderá en los próximos minutos para valorar un espacio de urgencia hoy mismo.`;
      }
      if (lower.includes("precio") || lower.includes("costo") || lower.includes("cuanto") || lower.includes("cuánto")) {
        return `¡Hola ${firstName}! 🦷 En ${ds.businessName} la Limpieza Dental Ultrasónica cuesta $55 USD, el Blanqueamiento LED $180 USD y la Valoración de Ortodoncia $35 USD. Tengo espacio con la Dra. Soto mañana a las 11:00 AM o a las 16:30 hrs. ¿Cuál horario te acomoda mejor?`;
      }
      return `¡Claro que sí, ${firstName}! Revisé la agenda en vivo de ${ds.businessName} y tengo disponibilidad con la Dra. Valeria Soto mañana a las 11:30 AM o el Jueves a las 16:00 hrs. ¿Te confirmo alguno de estos turnos con recordatorio automático 24h antes?`;
    }

    if (industry === "inmobiliaria") {
      if (lower.includes("precio") || lower.includes("ficha") || lower.includes("brochure") || lower.includes("plano") || lower.includes("pdf")) {
        return `¡Con gusto, ${firstName}! 🏢 Acabo de adjuntar la ficha técnica PDF de Torre Mirador y Edificio Central (unidades desde $195,000 USD). ¿Buscas la propiedad con crédito hipotecario o pago de contado para preparar tu cotización exacta?`;
      }
      return `¡Excelente, ${firstName}! En ${ds.businessName} tenemos visitas privadas disponibles este Viernes a las 16:00 hrs y Sábado a las 11:00 AM. ¿Cuál día prefieres para reservar tu recorrido con un asesor?`;
    }

    if (industry === "abogados") {
      if (lower.includes("despido") || lower.includes("laboral") || lower.includes("finiquito") || lower.includes("trabajo") || lower.includes("renuncia")) {
        return `${firstName}, en materia Laboral te recomiendo no firmar ningún documento antes de revisarlo. Nuestro titular en Derecho Laboral, el Lic. Ricardo Salazar, tiene espacio hoy a las 16:30 hrs o mañana 11:00 AM (Consulta pagada $95 USD, presencial o videollamada). ¿Te reservo ese espacio?`;
      }
      if (lower.includes("divorcio") || lower.includes("custodia") || lower.includes("pension") || lower.includes("pensión") || lower.includes("familiar")) {
        return `Entiendo ${firstName}. Nuestra especialista en Derecho Familiar, la Lic. Sofía Mendoza, maneja convenios y juicios familiares con total confidencialidad. Tiene espacio hoy a las 17:30 hrs o mañana 10:00 AM. ¿Prefieres consulta presencial o por videollamada?`;
      }
      if (lower.includes("contrato") || lower.includes("mercantil") || lower.includes("empresa") || lower.includes("arrendamiento") || lower.includes("civil")) {
        return `¡Con gusto, ${firstName}! ⚖️ Nuestros especialistas en Civil y Mercantil (Lic. Camila Vega y Lic. Fernando Ríos) realizan revisión y redacción de contratos comerciales y de arrendamiento. El Lic. Fernando Ríos tiene disponibilidad inmediata hoy mismo. ¿Deseas agendar tu consulta?`;
      }
      if (lower.includes("penal") || lower.includes("citatorio") || lower.includes("denuncia") || lower.includes("urgente")) {
        return `${firstName}, por tratarse de un asunto Penal prioritario, nuestro titular el Lic. Andrés Morales está disponible para atención inmediata. ¿Me confirmas si deseas videollamada urgente o acudir al despacho hoy?`;
      }
      return `Bienvenido a ${ds.businessName} ⚖️, ${firstName}. Para asignarte al abogado especialista correcto (Laboral, Familiar, Penal, Civil o Mercantil), cuéntame brevemente tu caso y si prefieres consulta presencial o por videollamada.`;
    }

    // Barbería
    return `¡Qué tal, ${firstName}! 💈 En ${ds.businessName} tengo espacio libre hoy con Mateo Rojas a las 17:30 hrs y con Diego Vargas ahora mismo (Combo Corte Fade + Barba $32 USD). ¿Te aparto alguno de esos horarios?`;
  };

  // Conversations actions
  const toggleConversationAI = (conversationId: string) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      conversations: ds.conversations.map((c) => {
        if (c.id !== conversationId) return c;
        const nextAi = !c.aiEnabled;
        showToast(
          nextAi
            ? `Modo IA Activa (Simulador Bot) activado para ${c.contactName}: lo que escribas abajo simulará al cliente y el bot responderá en 1s.`
            : `Control Humano activado para ${c.contactName}: lo que escribas abajo se enviará como respuesta manual del operador.`
        );
        return {
          ...c,
          aiEnabled: nextAi,
          requiresHumanAlert: nextAi ? false : c.requiresHumanAlert,
        };
      }),
    }));
  };

  const sendChatMessage = (conversationId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const targetIndustry = activeIndustry;
    const ds = datasetsByIndustry[targetIndustry];
    const conv = ds.conversations.find((c) => c.id === conversationId);
    if (!conv) return;

    if (conv.aiEnabled) {
      // MODE: IA Activa (Simulador Bot) -> Message appears as sent by the CLIENT, and 1 second later the AI Bot replies automatically!
      const clientMsg = {
        id: `msg-cli-${Date.now()}`,
        sender: "contact" as const,
        senderName: conv.contactName,
        text: trimmed,
        time: "Ahora",
      };

      updateIndustryDataset(targetIndustry, (curr) => ({
        ...curr,
        conversations: curr.conversations.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                unreadCount: 0,
                lastMessage: trimmed,
                lastTime: "Ahora",
                messages: [...c.messages, clientMsg],
              }
            : c
        ),
      }));

      setTypingConversationId(conversationId);

      setTimeout(() => {
        const botReplyText = generateSmartBotReply(
          targetIndustry,
          conv.contactName,
          trimmed,
          ds
        );
        const botMsg = {
          id: `msg-ai-${Date.now()}`,
          sender: "ai" as const,
          senderName: ds.agentConfig.assistantName,
          text: botReplyText,
          time: "Ahora",
        };

        updateIndustryDataset(targetIndustry, (curr) => ({
          ...curr,
          conversations: curr.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  lastMessage: botReplyText,
                  lastTime: "Ahora",
                  messages: [...c.messages, botMsg],
                }
              : c
          ),
        }));
        setTypingConversationId((currId) =>
          currId === conversationId ? null : currId
        );
      }, 1000);
    } else {
      // MODE: Control Humano -> Message appears as manual response from the business operator
      const operatorLabel = session?.name || "Operador Humano";
      const staffMsg = {
        id: `msg-staff-${Date.now()}`,
        sender: "staff" as const,
        senderName: `${operatorLabel} (Control Humano)`,
        text: trimmed,
        time: "Ahora",
      };

      updateIndustryDataset(targetIndustry, (curr) => ({
        ...curr,
        conversations: curr.conversations.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                requiresHumanAlert: false,
                unreadCount: 0,
                lastMessage: trimmed,
                lastTime: "Ahora",
                messages: [...c.messages, staffMsg],
              }
            : c
        ),
      }));
      showToast("Respuesta manual enviada al cliente vía WhatsApp.");
    }
  };

  const updateConversationNotes = (conversationId: string, notes: string) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      conversations: ds.conversations.map((c) =>
        c.id === conversationId ? { ...c, internalNotes: notes } : c
      ),
    }));
    showToast("Notas internas del contacto guardadas correctamente.");
  };

  // Call Drawer
  const openCallDrawer = (call: AICallRecord) => setSelectedCallForDrawer(call);
  const closeCallDrawer = () => setSelectedCallForDrawer(null);

  // Agent Config (Structured form — reflects custom assistant name across header & chat)
  const syncAssistantNameInDataset = (
    ds: IndustryDataset,
    newName: string
  ): IndustryDataset => ({
    ...ds,
    agentConfig: {
      ...ds.agentConfig,
      assistantName: newName,
    },
    conversations: ds.conversations.map((conv) => ({
      ...conv,
      messages: conv.messages.map((m) =>
        m.sender === "ai" ? { ...m, senderName: newName } : m
      ),
    })),
  });

  const saveAgentConfig = (config: AgentConfig) => {
    const cleanName = config.assistantName.trim() || currentDataset.agentConfig.assistantName;
    updateIndustryDataset(activeIndustry, (ds) => {
      const withConfig = {
        ...ds,
        agentConfig: { ...config, assistantName: cleanName },
      };
      return syncAssistantNameInDataset(withConfig, cleanName);
    });
    showToast(
      `Configuración de "${cleanName}" guardada correctamente y activa en tu negocio.`
    );
  };

  const updateAssistantName = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    updateIndustryDataset(activeIndustry, (ds) =>
      syncAssistantNameInDataset(ds, clean)
    );
  };

  const resetAgentConfigToDefault = () => {
    const def = INDUSTRY_DATASETS[activeIndustry].agentConfig;
    updateIndustryDataset(activeIndustry, (ds) =>
      syncAssistantNameInDataset(
        { ...ds, agentConfig: structuredClone(def) },
        def.assistantName
      )
    );
    showToast("Configuración restaurada a la plantilla recomendada del rubro.");
  };

  // Weekly Schedule & Monthly Visual Calendar (Green / Red)
  const businessSchedule = schedulesByIndustry[activeIndustry];

  const updateWeeklySchedule = (weekly: WeeklyScheduleDay[]) => {
    setSchedulesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: {
        ...prev[activeIndustry],
        weekly,
      },
    }));
    const activeDayKeys = weekly.filter((d) => d.enabled).map((d) => d.dayKey);
    const firstActive = weekly.find((d) => d.enabled);
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      agentConfig: {
        ...ds.agentConfig,
        businessDays: activeDayKeys,
        openHour: firstActive?.openHour || ds.agentConfig.openHour,
        closeHour: firstActive?.closeHour || ds.agentConfig.closeHour,
      },
    }));
    showToast("Horario semanal actualizado y sincronizado con tu asistente IA.");
  };

  const toggleCalendarDate = (isoDate: string) => {
    setSchedulesByIndustry((prev) => {
      const curr = prev[activeIndustry];
      const [year, month, day] = isoDate.split("-").map(Number);
      const jsDow = new Date(year, month - 1, day).getDay();
      const weeklyEntry = curr.weekly.find((d) => d.dayOfWeekIndex === jsDow);
      const baseAvailable = weeklyEntry ? weeklyEntry.enabled : true;

      const existingOverride = curr.dateOverrides[isoDate];
      const currentlyAvailable = existingOverride
        ? existingOverride === "available"
        : baseAvailable;

      const nextStatus: "available" | "blocked" = currentlyAvailable
        ? "blocked"
        : "available";

      showToast(
        nextStatus === "blocked"
          ? `Día ${isoDate} marcado como Bloqueado / Vacaciones (rojo).`
          : `Día ${isoDate} habilitado como Disponible (verde).`
      );

      return {
        ...prev,
        [activeIndustry]: {
          ...curr,
          dateOverrides: {
            ...curr.dateOverrides,
            [isoDate]: nextStatus,
          },
        },
      };
    });
  };

  // Apple-Style Welcome & 3-Step Onboarding Actions
  const openOnboarding = () => setShowOnboarding(true);
  const dismissOnboarding = () => setShowOnboarding(false);

  const completeOnboarding = (payload: {
    businessName: string;
    assistantName: string;
    specialty: string;
    address: string;
    whatsappPhone: string;
    notificationEmail: string;
    openHour: string;
    closeHour: string;
    businessDays: string[];
    tone: AgentConfig["tone"];
  }) => {
    const cleanBiz = payload.businessName.trim() || currentDataset.businessName;
    const cleanAssistant =
      payload.assistantName.trim() || currentDataset.agentConfig.assistantName;

    // 1. Update business profile
    setBusinessSettingsMap((prev) => ({
      ...prev,
      [activeIndustry]: {
        ...prev[activeIndustry],
        businessName: cleanBiz,
        specialty: payload.specialty.trim() || prev[activeIndustry].specialty,
        address: payload.address.trim() || prev[activeIndustry].address,
        whatsappPhone:
          payload.whatsappPhone.trim() || prev[activeIndustry].whatsappPhone,
        notificationEmail:
          payload.notificationEmail.trim() ||
          prev[activeIndustry].notificationEmail,
      },
    }));

    // 2. Update dataset business info, agent config & chat bubbles
    updateIndustryDataset(activeIndustry, (ds) => {
      const updatedDs: IndustryDataset = {
        ...ds,
        businessName: cleanBiz,
        specialty: payload.specialty.trim() || ds.specialty,
        address: payload.address.trim() || ds.address,
        whatsappPhone: payload.whatsappPhone.trim() || ds.whatsappPhone,
        agentConfig: {
          ...ds.agentConfig,
          assistantName: cleanAssistant,
          openHour: payload.openHour,
          closeHour: payload.closeHour,
          businessDays: payload.businessDays,
          tone: payload.tone,
        },
      };
      return syncAssistantNameInDataset(updatedDs, cleanAssistant);
    });

    // 3. Sync weekly schedule
    setSchedulesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: {
        ...prev[activeIndustry],
        weekly: prev[activeIndustry].weekly.map((day) => ({
          ...day,
          enabled: payload.businessDays.includes(day.dayKey),
          openHour: payload.openHour,
          closeHour: payload.closeHour,
        })),
      },
    }));

    setShowOnboarding(false);
    showToast(
      `¡Listo! ${cleanBiz} configurado con tu asistente "${cleanAssistant}".`
    );
  };

  // Team & Multi-user management
  const addTeamMember = (member: {
    name: string;
    email: string;
    phone?: string;
    specialty?: string;
    role: Exclude<TeamMemberRole, "Owner">;
    channels: string[];
  }) => {
    const created: TeamMember = {
      id: `usr_sub_${Math.random().toString(36).slice(2, 8)}`,
      organizationId: `org_${activeIndustry}_demo`,
      name: member.name.trim(),
      email: member.email.trim().toLowerCase(),
      phone: member.phone?.trim() || "+56 9 8000 0000",
      specialty: member.specialty?.trim() || "Atención General",
      role: member.role,
      status: "Activo",
      channels: member.channels.length ? member.channels : ["WhatsApp"],
      createdAt: "Hoy",
      lastActive: "Invitación enviada",
      monthlyCostUsd: 10,
    };
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      teamMembers: [...ds.teamMembers, created],
    }));
    showToast(
      `Sub-usuario "${created.name}" (${created.role}) agregado al equipo (+$10 USD/mes).`
    );
  };

  const updateTeamMember = (
    memberId: string,
    updates: {
      name: string;
      email: string;
      phone: string;
      specialty: string;
      role: TeamMemberRole;
    }
  ) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      teamMembers: ds.teamMembers.map((m) => {
        if (m.id !== memberId) return m;
        return {
          ...m,
          name: updates.name.trim() || m.name,
          email: updates.email.trim().toLowerCase() || m.email,
          phone: updates.phone.trim(),
          specialty: updates.specialty.trim(),
          role: m.role === "Owner" ? "Owner" : updates.role,
        };
      }),
    }));
    showToast(`Datos de "${updates.name.trim()}" actualizados correctamente.`);
  };

  const toggleTeamMemberStatus = (memberId: string) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      teamMembers: ds.teamMembers.map((m) => {
        if (m.id !== memberId || m.role === "Owner") return m;
        const nextStatus = m.status === "Activo" ? "Pausado" : "Activo";
        showToast(`Acceso de ${m.name} cambiado a ${nextStatus}.`);
        return { ...m, status: nextStatus };
      }),
    }));
  };

  const updateTeamMemberRole = (
    memberId: string,
    role: Exclude<TeamMemberRole, "Owner">
  ) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      teamMembers: ds.teamMembers.map((m) =>
        m.id === memberId && m.role !== "Owner" ? { ...m, role } : m
      ),
    }));
    showToast(`Rol actualizado a ${role}.`);
  };

  const removeTeamMember = (memberId: string) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      teamMembers: ds.teamMembers.filter(
        (m) => m.id !== memberId || m.role === "Owner"
      ),
    }));
    showToast("Sub-usuario eliminado de la organización.");
  };

  // Simulate live incoming WhatsApp or AI Voice Call event
  const simulateIncomingInteraction = (type: "whatsapp" | "call") => {
    if (!assistantActive) {
      showToast(
        "El Asistente IA está Pausado. Actívalo en la barra superior para procesar eventos."
      );
      return;
    }

    const demoEventByIndustry: Record<
      IndustryKey,
      {
        contact: string;
        waDetail: string;
        callDetail: string;
        outcome: string;
        booking: string;
      }
    > = {
      clinica: {
        contact: "Andrés Silva",
        waDetail: "Cita agendada - Andrés Silva (Valoración Ortodoncia)",
        callDetail: "Cita agendada por Voz - Andrés Silva (Diagnóstico 3D)",
        outcome: "Cita Agendada",
        booking: "Viernes 11 Dic, 13:00 hrs - Diagnóstico Digital 3D",
      },
      restaurante: {
        contact: "Valeria Montes",
        waDetail: "Reserva confirmada - Valeria Montes (4 pax Terraza 21:00)",
        callDetail: "Reserva telefónica IA - Valeria Montes (Aniversario)",
        outcome: "Reserva Confirmada",
        booking: "Sábado 12 Dic, 21:00 hrs • 4 pax Terraza",
      },
      barberia: {
        contact: "Bruno Salazar",
        waDetail: "Turno agendado - Bruno Salazar (Corte Fade + Barba)",
        callDetail: "Turno por Voz - Bruno Salazar (Barbero Alex 19:00)",
        outcome: "Turno Agendado",
        booking: "Hoy 19:00 hrs - Barbero Alex (Combo Fade)",
      },
      inmobiliaria: {
        contact: "Arq. Luis Benítez",
        waDetail: "Lead Calificado + Visita - Arq. Luis Benítez (Torre Mirador)",
        callDetail: "Pre-calificación Voz IA - Arq. Luis Benítez ($350k USD)",
        outcome: "Visita Agendada",
        booking: "Sábado 12 Dic, 12:30 hrs - Recorrido Showroom",
      },
      abogados: {
        contact: "Lic. Mariana Fuentes",
        waDetail: "Consulta Pagada - Mariana Fuentes (Mercantil · Lic. Ríos)",
        callDetail: "Consulta Legal por Voz - Mariana Fuentes (Contrato Socios)",
        outcome: "Consulta Agendada",
        booking: "Hoy 18:00 hrs · Lic. Fernando Ríos (Videollamada Mercantil)",
      },
    };

    const meta = demoEventByIndustry[activeIndustry];

    if (type === "whatsapp") {
      const cost = 0.02;
      setPrepaidBalanceUsd((prev) =>
        Math.max(0, Number((prev - cost).toFixed(2)))
      );
      updateIndustryDataset(activeIndustry, (ds) => ({
        ...ds,
        kpis: {
          ...ds.kpis,
          whatsappFreeUsed: ds.kpis.whatsappFreeUsed + 1,
          conversionsCountMonth: ds.kpis.conversionsCountMonth + 1,
        },
        movements: [
          {
            id: `mov-${Date.now()}`,
            timestamp: "Justo ahora",
            channel: "WhatsApp",
            detail: meta.waDetail,
            contactName: meta.contact,
            durationOrConv: "1 sesión (Gratis Meta)",
            costUsd: cost,
            status: "Agendado",
          },
          ...ds.movements,
        ],
      }));
      showToast(`Evento WhatsApp registrado: ${meta.waDetail} (-$0.02 USD).`);
    } else {
      const cost = 0.18;
      setPrepaidBalanceUsd((prev) =>
        Math.max(0, Number((prev - cost).toFixed(2)))
      );
      const newCall: AICallRecord = {
        id: `call-${Date.now()}`,
        contactPhone: "+52 55 7418 2910",
        contactName: meta.contact,
        date: "Justo ahora",
        duration: "2m 42s",
        durationMinutes: 2.7,
        outcome: meta.outcome,
        outcomeType: "success",
        costUsd: cost,
        provider: "Voz IA Telefónica",
        aiModel: "Voz Natural HD",
        summary: `Simulación en tiempo real para ${currentDataset.businessName}: ${meta.callDetail}. Confirmación enviada automáticamente por WhatsApp.`,
        bookingDetails: meta.booking,
        sentiment: "Positivo",
        transcript: [
          {
            speaker: "Asistente IA",
            timeOffset: "00:01",
            text: `Hola, bienvenido a ${currentDataset.businessName}. Soy ${currentDataset.agentConfig.assistantName}. ¿En qué puedo ayudarte hoy?`,
          },
          {
            speaker: "Cliente",
            timeOffset: "00:08",
            text: `Hola, soy ${meta.contact} y me gustaría confirmar disponibilidad para agendar esta semana.`,
          },
          {
            speaker: "Asistente IA",
            timeOffset: "00:16",
            text: `¡Con mucho gusto! Quedó confirmado: ${meta.booking}. Te acabo de enviar los detalles por WhatsApp.`,
          },
        ],
      };

      updateIndustryDataset(activeIndustry, (ds) => ({
        ...ds,
        kpis: {
          ...ds.kpis,
          voiceMinutesMonth: ds.kpis.voiceMinutesMonth + 3,
          voiceCallsCountMonth: ds.kpis.voiceCallsCountMonth + 1,
          conversionsCountMonth: ds.kpis.conversionsCountMonth + 1,
        },
        calls: [newCall, ...ds.calls],
        movements: [
          {
            id: `mov-${Date.now()}`,
            timestamp: "Justo ahora",
            channel: "Llamada IA",
            detail: meta.callDetail,
            contactName: meta.contact,
            durationOrConv: "2m 42s (Voz IA)",
            costUsd: cost,
            status: "Agendado",
          },
          ...ds.movements,
        ],
      }));
      showToast(
        `Llamada IA finalizada: ${meta.outcome} en 2m 42s (-$0.18 USD).`
      );
    }
  };

  // Superadmin actions
  const toggleClientOrgStatus = (orgId: string) => {
    setSuperadminClients((prev) =>
      prev.map((org) => {
        if (org.id !== orgId) return org;
        const nextStatus = org.status === "Activo" ? "Pausado" : "Activo";
        showToast(
          `Organización "${org.organizationName}" marcada como ${nextStatus}.`
        );
        return { ...org, status: nextStatus };
      })
    );
  };

  const updateClientOrgTechConfig = (
    orgId: string,
    updates: Partial<SuperadminClientOrg>
  ) => {
    setSuperadminClients((prev) =>
      prev.map((org) =>
        org.id === orgId
          ? {
              ...org,
              ...updates,
              lastWebhookPing: "Actualizado ahora (200 OK)",
            }
          : org
      )
    );
    showToast(
      "Credenciales API Key y Webhook actualizados para la organización."
    );
  };

  const addClientOrg = (
    newOrg: Omit<
      SuperadminClientOrg,
      "id" | "ownerId" | "createdAt" | "lastWebhookPing"
    >
  ) => {
    const suffix = Math.random().toString(36).slice(2, 8);
    const created: SuperadminClientOrg = {
      ...newOrg,
      id: `org_${suffix}`,
      ownerId: `usr_own_${suffix}`,
      createdAt: "Hoy",
      lastWebhookPing: "Pendiente primer evento",
    };
    setSuperadminClients((prev) => [created, ...prev]);
    showToast(
      `Organización "${created.organizationName}" (${created.id}) dada de alta.`
    );
  };

  // White-label Global System Status Alerts actions
  const triggerSystemAlert = (code: SystemAlertCode) => {
    if (code === "OK") {
      setSystemAlert(null);
      setIsSystemAlertDismissed(false);
      showToast("Estado del sistema restablecido: Todo funciona con normalidad.");
      return;
    }

    const template = SYSTEM_ALERT_CATALOG[code];
    const nowTime = new Date().toLocaleTimeString("es-MX", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setSystemAlert({
      ...template,
      triggeredAt: nowTime,
    });
    setIsSystemAlertDismissed(false);
    showToast(`Alerta de estado activada (${code}).`);
  };

  const dismissSystemAlert = () => {
    setIsSystemAlertDismissed(true);
    showToast(
      "Alerta ocultada temporalmente. Puedes volver a mostrarla desde Configuración."
    );
  };

  const reopenSystemAlert = () => {
    if (!systemAlert) return;
    setIsSystemAlertDismissed(false);
  };

  const activateManualModeFromAlert = () => {
    setAssistantActive(false);
    // Switch active industry conversations to human attention so the manual takeover is immediate across the app
    setDatasetsByIndustry((prev) => {
      const ds = prev[activeIndustry];
      return {
        ...prev,
        [activeIndustry]: {
          ...ds,
          conversations: ds.conversations.map((conv) => ({
            ...conv,
            aiEnabled: false,
          })),
        },
      };
    });
    showToast(
      "Modo Manual activado: el asistente IA fue pausado y todos los mensajes quedan en atención humana."
    );
  };

  // ============================================================================
  // NEW MODULES: WHATSAPP TEMPLATES, VOICE AI AGENT, FILES & SYNCED SPECIALISTS
  // ============================================================================
  const whatsappTemplates = templatesByIndustry[activeIndustry];
  const voiceAgentConfig = voiceAgentByIndustry[activeIndustry];
  const businessFiles = filesByIndustry[activeIndustry];
  const specialists = specialistsByIndustry[activeIndustry];

  const createWhatsAppTemplate = (
    tpl: Omit<WhatsAppTemplate, "id" | "status" | "updatedAt">
  ) => {
    const cleanName = tpl.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "_");
    const created: WhatsAppTemplate = {
      ...tpl,
      name: cleanName || `plantilla_${Date.now().toString().slice(-4)}`,
      id: `tpl-${Date.now()}`,
      status: "Pendiente",
      updatedAt: "Enviada justo ahora",
    };
    setTemplatesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: [created, ...prev[activeIndustry]],
    }));
    showToast(
      `Plantilla "${created.name}" enviada a revisión (estado: Pendiente).`
    );
  };

  const updateWhatsAppTemplateStatus = (
    templateId: string,
    status: TemplateStatus,
    rejectionReason?: string
  ) => {
    setTemplatesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: prev[activeIndustry].map((t) =>
        t.id === templateId
          ? {
              ...t,
              status,
              rejectionReason:
                status === "Rechazada"
                  ? rejectionReason ||
                    "Ajusta el texto para evitar promesas promocionales absolutas y vuelve a enviar."
                  : undefined,
              updatedAt: "Actualizada justo ahora",
            }
          : t
      ),
    }));
    showToast(`Estado de plantilla actualizado a "${status}".`);
  };

  const deleteWhatsAppTemplate = (templateId: string) => {
    setTemplatesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: prev[activeIndustry].filter((t) => t.id !== templateId),
    }));
    showToast("Plantilla eliminada.");
  };

  const sendTemplateToConversation = (
    conversationId: string,
    template: WhatsAppTemplate,
    resolvedText: string
  ) => {
    const nowTime = new Date().toLocaleTimeString("es-MX", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const senderLabel = currentDataset.agentConfig.assistantName;
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      conversations: ds.conversations.map((conv) => {
        if (conv.id !== conversationId) return conv;
        return {
          ...conv,
          lastMessage: `[Plantilla: ${template.name}] ${resolvedText}`,
          lastTime: "Ahora",
          unreadCount: 0,
          messages: [
            ...conv.messages,
            {
              id: `msg-tpl-${Date.now()}`,
              sender: "staff",
              senderName: `${senderLabel} · Plantilla`,
              text: resolvedText,
              time: nowTime,
              templateName: template.name,
            },
          ],
        };
      }),
    }));
    showToast(`Plantilla "${template.name}" enviada al contacto.`);
  };

  const toggleConversationalAgentEnabled = (enabled: boolean) => {
    updateIndustryDataset(activeIndustry, (ds) => ({
      ...ds,
      agentConfig: {
        ...ds.agentConfig,
        enabled,
      },
    }));
    showToast(
      enabled
        ? "Agente IA Conversacional activado para mensajería."
        : "Agente IA Conversacional pausado."
    );
  };

  const saveVoiceAgentConfig = (config: VoiceAgentConfig) => {
    setVoiceAgentByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: structuredClone(config),
    }));
    showToast(
      `Agente IA de Llamadas "${config.assistantName}" guardado correctamente.`
    );
  };

  const toggleVoiceAgentEnabled = (enabled: boolean) => {
    setVoiceAgentByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: {
        ...prev[activeIndustry],
        enabled,
      },
    }));
    showToast(
      enabled
        ? "Agente IA de Llamadas activado para atención telefónica."
        : "Agente IA de Llamadas pausado."
    );
  };

  const resetVoiceAgentConfigToDefault = () => {
    setVoiceAgentByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: structuredClone(
        INITIAL_VOICE_AGENT_BY_INDUSTRY[activeIndustry]
      ),
    }));
    showToast("Agente IA de Llamadas restaurado a valores predeterminados.");
  };

  const addBusinessFile = (
    file: Omit<MediaAttachment, "id" | "uploadedAt">
  ): MediaAttachment => {
    const created: MediaAttachment = {
      ...file,
      id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      uploadedAt: "Subido justo ahora",
    };
    setFilesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: [created, ...prev[activeIndustry]],
    }));
    showToast(`Archivo "${created.name}" guardado en la biblioteca del negocio.`);
    return created;
  };

  const removeBusinessFile = (fileId: string) => {
    setFilesByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: prev[activeIndustry].filter((f) => f.id !== fileId),
    }));
    showToast("Archivo eliminado de la biblioteca.");
  };

  const updateSpecialist = (
    specialistId: string,
    updates: {
      name: string;
      email: string;
      phone: string;
      specialty: string;
      role: Exclude<TeamMemberRole, "Owner">;
    }
  ) => {
    const cleanName = updates.name.trim();
    const cleanSpecialty = updates.specialty.trim();
    const existing = specialistsByIndustry[activeIndustry].find(
      (s) => s.id === specialistId
    );
    if (!existing || !cleanName) return;

    setSpecialistsByIndustry((prev) => ({
      ...prev,
      [activeIndustry]: prev[activeIndustry].map((s) =>
        s.id === specialistId
          ? {
              ...s,
              name: cleanName,
              email: updates.email.trim().toLowerCase() || s.email,
              phone: updates.phone.trim() || s.phone,
              specialty: cleanSpecialty || s.specialty,
              role: updates.role,
            }
          : s
      ),
    }));

    // Live sync with the active industry's operational agenda / consultas board
    const boardId = existing.linkedBoardId;
    if (boardId) {
      if (activeIndustry === "clinica") {
        setClinicRooms((prev) =>
          prev.map((room) => {
            if (room.id !== boardId) return room;
            const validSpec = MEDICAL_SPECIALTIES.find(
              (ms) => ms.toLowerCase() === cleanSpecialty.toLowerCase()
            );
            return {
              ...room,
              doctorName: cleanName,
              specialty: (validSpec as MedicalSpecialty) || room.specialty,
            };
          })
        );
      } else if (activeIndustry === "abogados") {
        setLawyers((prev) =>
          prev.map((lawyer) => {
            if (lawyer.id !== boardId) return lawyer;
            const validSpec = LEGAL_SPECIALTIES.find(
              (ls) => ls.toLowerCase() === cleanSpecialty.toLowerCase()
            );
            return {
              ...lawyer,
              name: cleanName,
              specialty: (validSpec as LegalSpecialty) || lawyer.specialty,
            };
          })
        );
      } else if (activeIndustry === "barberia") {
        setBarbers((prev) =>
          prev.map((barber) =>
            barber.id === boardId
              ? {
                  ...barber,
                  name: cleanName,
                  specialty: cleanSpecialty || barber.specialty,
                }
              : barber
          )
        );
      } else if (activeIndustry === "inmobiliaria") {
        setRealEstateAdvisors((prev) =>
          prev.map((adv) =>
            adv.id === boardId ? { ...adv, name: cleanName } : adv
          )
        );
        setRealEstateProperties((prev) =>
          prev.map((prop) =>
            prop.visit && prop.visit.advisorId === boardId
              ? {
                  ...prop,
                  visit: {
                    ...prop.visit,
                    advisorName: cleanName,
                  },
                }
              : prop
          )
        );
      }
    }

    showToast(
      `Especialista "${cleanName}" actualizado y sincronizado con la vista de agenda/consultas.`
    );
  };

  return (
    <AppContext.Provider
      value={{
        session,
        authHydrated,
        restoreSessionFromStorage,
        loginDemoSession,
        loginWithCredentials,
        logout,
        activeIndustry,
        setActiveIndustry,
        currentDataset,
        brandName,
        setBrandName,
        businessConfig,
        updateBusinessConfig,
        assistantActive,
        setAssistantActive,
        prepaidBalanceUsd,
        setPrepaidBalanceUsd,
        rechargeBalance,
        rechargeHistory,
        isRechargeModalOpen,
        rechargePresetAmount,
        openRechargeModal,
        closeRechargeModal,
        dailyUsage: currentDataset.dailyUsage,
        movements: currentDataset.movements,
        consumptionBreakdown: currentDataset.consumptionBreakdown,
        simulateIncomingInteraction,
        restaurantTables,
        allowAIBackupTables,
        setAllowAIBackupTables,
        reserveRestaurantTable,
        releaseRestaurantTable,
        markTableOccupied,
        clinicRooms,
        assignClinicAppointment,
        startClinicConsultation,
        releaseClinicRoom,
        lawyers,
        scheduleLegalConsultation,
        releaseLawyerSlot,
        realEstateProperties,
        realEstateAdvisors,
        schedulePropertyVisit,
        releasePropertyVisit,
        barbers,
        scheduleBarberAppointment,
        releaseBarberChair,
        conversations: currentDataset.conversations,
        typingConversationId,
        toggleConversationAI,
        sendChatMessage,
        sendTemplateToConversation,
        updateConversationNotes,
        whatsappTemplates,
        createWhatsAppTemplate,
        updateWhatsAppTemplateStatus,
        deleteWhatsAppTemplate,
        calls: currentDataset.calls,
        selectedCallForDrawer,
        openCallDrawer,
        closeCallDrawer,
        agentConfig: currentDataset.agentConfig,
        saveAgentConfig,
        toggleConversationalAgentEnabled,
        updateAssistantName,
        resetAgentConfigToDefault,
        voiceAgentConfig,
        saveVoiceAgentConfig,
        toggleVoiceAgentEnabled,
        resetVoiceAgentConfigToDefault,
        businessFiles,
        addBusinessFile,
        removeBusinessFile,
        businessSchedule,
        updateWeeklySchedule,
        toggleCalendarDate,
        showOnboarding,
        openOnboarding,
        dismissOnboarding,
        completeOnboarding,
        teamMembers: currentDataset.teamMembers,
        addTeamMember,
        updateTeamMember,
        toggleTeamMemberStatus,
        updateTeamMemberRole,
        removeTeamMember,
        specialists,
        updateSpecialist,
        superadminClients,
        toggleClientOrgStatus,
        updateClientOrgTechConfig,
        addClientOrg,
        systemAlert,
        isSystemAlertDismissed,
        triggerSystemAlert,
        dismissSystemAlert,
        reopenSystemAlert,
        activateManualModeFromAlert,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp debe usarse dentro de un AppProvider");
  }
  return context;
}
