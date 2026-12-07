export type IndustryKey = "clinica" | "restaurante" | "barberia" | "inmobiliaria";

export type UserRole = "client" | "superadmin";

export type TeamMemberRole = "Owner" | "Administrador" | "Operador";

export type AIProvider = "OpenAI" | "OpenRouter" | "Anthropic" | "Google Gemini";

export interface AuthSession {
  userId: string;
  organizationId: string;
  name: string;
  email: string;
  role: UserRole;
  avatarInitials: string;
  defaultIndustry: IndustryKey;
}

export interface DailyUsagePoint {
  date: string;
  label: string;
  whatsapp: number; // conversaciones
  llamadas: number; // minutos de voz IA
  tokens: number;   // kTokens
  costoUsd: number;
}

export interface ActivityMovement {
  id: string;
  timestamp: string;
  channel: "WhatsApp" | "Llamada IA";
  detail: string;
  contactName: string;
  durationOrConv: string;
  costUsd: number;
  status: "Completado" | "Agendado" | "Derivado a humano" | "Confirmado";
}

export interface ChatMessage {
  id: string;
  sender: "contact" | "ai" | "staff";
  senderName: string;
  text: string;
  time: string;
}

export interface OmnichannelConversation {
  id: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  avatarInitials: string;
  channel: "WhatsApp";
  aiEnabled: boolean; // Interruptor: IA Activa (Simulador Bot) / Control Humano
  requiresHumanAlert: boolean;
  lastMessage: string;
  lastTime: string;
  unreadCount: number;
  tag: string;
  crmStage: string;
  aiSummary: string;
  customAttributeLabel: string;
  customAttributeValue: string;
  estimatedValueUsd: number;
  internalNotes: string;
  messages: ChatMessage[];
}

export interface TranscriptTurn {
  speaker: "Asistente IA" | "Cliente";
  timeOffset: string;
  text: string;
}

export interface AICallRecord {
  id: string;
  contactPhone: string;
  contactName: string;
  date: string;
  duration: string;
  durationMinutes: number;
  outcome: string;
  outcomeType: "success" | "info" | "callback";
  costUsd: number;
  provider: string;
  aiModel: string;
  summary: string;
  bookingDetails?: string;
  sentiment: "Positivo" | "Neutral" | "Urgente";
  transcript: TranscriptTurn[];
}

export interface AgentConfig {
  assistantName: string;
  voiceProfile: string;
  systemPrompt: string;
  tone: "Profesional y Empático" | "Cercano y Dinámico" | "Ejecutivo y Formal" | "Comercial y Persuasivo";
  businessDays: string[];
  openHour: string;
  closeHour: string;
  afterHoursBehavior: "Responder y agendar 24/7" | "Tomar recado y avisar al equipo" | "Solo responder FAQs";
  handoffKeywords: string;
  welcomeMessage: string;
}

export interface TeamMember {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  role: TeamMemberRole;
  status: "Activo" | "Pausado";
  channels: string[];
  createdAt: string;
  lastActive: string;
  monthlyCostUsd: number;
}

export interface RechargeRecord {
  id: string;
  date: string;
  amountUsd: number;
  method: string;
  invoiceId: string;
  status: "Pagado" | "Procesando";
}

export interface ProviderConsumptionBreakdown {
  id: string;
  serviceName: string;
  provider: string;
  unitMeasure: string;
  consumedUnits: string;
  unitRate: string;
  totalUsd: number;
  percentage: number;
  description: string;
}

export interface BusinessProfileConfig {
  brandName: string;
  brandSubtitle: string;
  businessName: string;
  taxId: string;
  address: string;
  timezone: string;
  specialty: string;
  whatsappConnected: boolean;
  whatsappPhone: string;
  whatsappBusinessId: string;
  voiceLineStatus: "Desvío activo" | "Número virtual";
  voiceVirtualNumber: string;
  voiceForwardFrom: string;
  lowBalanceThresholdUsd: number;
  lowBalanceWhatsappAlert: boolean;
  lowBalanceNotifyPhone: string;
  n8nWebhookUrl: string;
  chatwootInboxUrl: string;
}

export interface IndustryKPIs {
  whatsappFreeUsed: number;
  whatsappFreeLimit: number;
  voiceMinutesMonth: number;
  voiceCallsCountMonth: number;
  conversionsCountMonth: number;
  conversionsLabel: string;
  conversionsSubtitle: string;
  conversionRate: string;
}

export interface IndustryDataset {
  key: IndustryKey;
  label: string;
  businessName: string;
  specialty: string;
  address: string;
  whatsappPhone: string;
  kpis: IndustryKPIs;
  dailyUsage: DailyUsagePoint[];
  movements: ActivityMovement[];
  conversations: OmnichannelConversation[];
  calls: AICallRecord[];
  agentConfig: AgentConfig;
  teamMembers: TeamMember[];
  consumptionBreakdown: ProviderConsumptionBreakdown[];
}

// Specialized Restaurant Tables, Chairs & Strict Time-Block Reservations
export type TableStatus = "Disponible" | "Reservada" | "Ocupada";

export interface TableReservation {
  guestName: string;
  partySize: number;
  timeSlot: string;     // e.g. "14:00 - 16:00"
  releaseTime: string;  // e.g. "16:00 hrs"
  source: "Asistente IA" | "Reserva Manual" | "Walk-in";
  notes?: string;
}

export interface RestaurantTable {
  id: string;
  number: number;
  label: string;
  seats: number;
  zone: "Salón Principal" | "Terraza" | "Salón VIP";
  isBackupWalkIn: boolean; // 3 mesas marcadas como Reserva de Respaldo (Walk-in)
  status: TableStatus;
  reservation?: TableReservation;
}

// Multi-Tenant Organization model for Superadmin panel
export interface SuperadminClientOrg {
  id: string;
  organizationName: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  industry: IndustryKey | "b2b";
  industryLabel: string;
  planName: "Plan Emprendedor" | "Plan Negocio Pro" | "Plan Empresarial";
  planPriceUsd: number;
  extraUsersCount: number;
  status: "Activo" | "Pausado";
  aiProvider: AIProvider;
  aiModel: string;
  aiApiKey: string;
  n8nWebhookUrl: string;
  prepaidBalanceUsd: number;
  accumulatedSpendUsd: number;
  monthlyExecutions: number;
  voiceMinutesTotal: number;
  whatsappConversationsTotal: number;
  createdAt: string;
  lastWebhookPing: string;
}
