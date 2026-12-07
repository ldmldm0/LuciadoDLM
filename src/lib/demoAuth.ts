import { AuthSession, IndustryKey } from "@/types/schema";

export const DEMO_SESSION_KEY = "nexa_demo_session";

// In-memory mirror as a safety net in case a sandboxed iframe restricts localStorage
let memorySession: AuthSession | null = null;

export const DEMO_SESSION_PROFILES: Record<IndustryKey, AuthSession> = {
  clinica: {
    userId: "usr_owner_clinica_01",
    organizationId: "org_clinica_sonrisa",
    name: "Dra. Valeria Soto",
    email: "clinica@demo.com",
    role: "client",
    avatarInitials: "VS",
    defaultIndustry: "clinica",
  },
  restaurante: {
    userId: "usr_owner_rest_01",
    organizationId: "org_la_brasa",
    name: "Martín Echeverría",
    email: "restaurante@demo.com",
    role: "client",
    avatarInitials: "ME",
    defaultIndustry: "restaurante",
  },
  inmobiliaria: {
    userId: "usr_owner_inmo_01",
    organizationId: "org_inmo_horizonte",
    name: "Lic. Gabriela Serrano",
    email: "inmobiliaria@demo.com",
    role: "client",
    avatarInitials: "GS",
    defaultIndustry: "inmobiliaria",
  },
  barberia: {
    userId: "usr_owner_barb_01",
    organizationId: "org_estilo_urbano",
    name: "Santiago Morales",
    email: "barberia@demo.com",
    role: "client",
    avatarInitials: "SM",
    defaultIndustry: "barberia",
  },
  abogados: {
    userId: "usr_owner_law_01",
    organizationId: "org_salazar_legal",
    name: "Lic. Ricardo Salazar",
    email: "abogados@demo.com",
    role: "client",
    avatarInitials: "RS",
    defaultIndustry: "abogados",
  },
};

export function readStoredDemoSession(): AuthSession | null {
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthSession;
        if (parsed && parsed.email && parsed.role) {
          memorySession = parsed;
          return parsed;
        }
      }
    } catch {
      // Fall back to memorySession if localStorage is blocked by sandboxed iframe
    }
  }
  return memorySession;
}

export function writeStoredDemoSession(session: AuthSession): void {
  memorySession = session;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    } catch {
      // Memory mirror already holds the session
    }
  }
}

export function clearStoredDemoSession(): void {
  memorySession = null;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}

export function isValidIndustry(val: string | null | undefined): val is IndustryKey {
  return (
    val === "clinica" ||
    val === "restaurante" ||
    val === "inmobiliaria" ||
    val === "barberia" ||
    val === "abogados"
  );
}
