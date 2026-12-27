export type IndustryKey =
  | "clinica"
  | "restaurante"
  | "barberia"
  | "inmobiliaria"
  | "abogados";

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
  whatsapp: number;
  llamadas: number;
  tokens: number;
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

export type ConversationChannel =
  | "WhatsApp"
  | "Instagram"
  | "Facebook"
  | "Sitio Web"
  | "Correo electrónico";

export interface MediaAttachment {
  id: string;
  name: string;
  fileType: "image" | "pdf";
  sizeLabel: string;
  uploadedAt: string;
  category?: string;
  previewUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: "contact" | "ai" | "staff";
  senderName: string;
  text: string;
  time: string;
  templateName?: string;
  attachment?: MediaAttachment;
}

export interface OmnichannelConversation {
  id: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  avatarInitials: string;
  channel: ConversationChannel;
  aiEnabled: boolean;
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

export interface AgentServiceItem {
  id: string;
  name: string;
  priceLabel: string;
  durationLabel: string;
}

export interface AgentFaqItem {
  id: string;
  question: string;
  answer: string;
  attachment?: MediaAttachment | null;
}

export interface AgentConfig {
  enabled?: boolean;
  enabledChannels?: ConversationChannel[];
  assistantName: string;
  voiceProfile: string;
  systemPrompt: string;
  tone:
    | "Profesional y Empático"
    | "Cercano y Dinámico"
    | "Ejecutivo y Formal"
    | "Comercial y Persuasivo";
  businessDays: string[];
  openHour: string;
  closeHour: string;
  afterHoursBehavior:
    | "Responder y agendar 24/7"
    | "Tomar recado y avisar al equipo"
    | "Solo responder FAQs";
  handoffKeywords: string;
  handoffRules: string[];
  welcomeMessage: string;
  services: AgentServiceItem[];
  faqs: AgentFaqItem[];
}

export interface VoiceAgentConfig {
  enabled: boolean;
  assistantName: string;
  voiceStyle:
    | "Voz Femenina Cálida"
    | "Voz Masculina Ejecutiva"
    | "Voz Neutra Profesional";
  tone:
    | "Profesional y Empático"
    | "Cercano y Dinámico"
    | "Ejecutivo y Formal"
    | "Comercial y Persuasivo";
  greetingScript: string;
  transferNumber: string;
  handoffRules: string[];
  handoffKeywords: string;
  faqs: AgentFaqItem[];
  recordCalls: boolean;
}

export type TemplateCategory = "Utilidad" | "Marketing" | "Autenticación";
export type TemplateStatus = "Aprobada" | "Pendiente" | "Rechazada";

export interface WhatsAppTemplateButton {
  id: string;
  type: "Respuesta rápida" | "Enlace web" | "Llamar";
  label: string;
  value?: string;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  language: string;
  body: string;
  buttons: WhatsAppTemplateButton[];
  status: TemplateStatus;
  rejectionReason?: string;
  updatedAt: string;
}

export interface WeeklyScheduleDay {
  dayKey: "Lun" | "Mar" | "Mié" | "Jue" | "Vie" | "Sáb" | "Dom";
  dayLabel: string;
  dayOfWeekIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  enabled: boolean;
  openHour: string;
  closeHour: string;
}

export interface BusinessScheduleState {
  weekly: WeeklyScheduleDay[];
  // Explicit per-date overrides in YYYY-MM-DD -> "available" | "blocked"
  dateOverrides: Record<string, "available" | "blocked">;
}

export interface TeamMember {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone?: string;
  specialty?: string;
  role: TeamMemberRole;
  status: "Activo" | "Pausado";
  channels: string[];
  createdAt: string;
  lastActive: string;
  monthlyCostUsd: number;
}

export interface SpecialistWorker {
  id: string;
  linkedBoardId?: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  role: Exclude<TeamMemberRole, "Owner">;
  status: "Activo" | "Pausado";
  areaLabel: string;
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
  notificationEmail: string;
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

// 1. Restaurant Operational Board (Preserved intact)
export type TableStatus = "Disponible" | "Reservada" | "Ocupada";

export interface TableReservation {
  guestName: string;
  partySize: number;
  timeSlot: string;
  releaseTime: string;
  source: "Asistente IA" | "Reserva Manual" | "Walk-in";
  notes?: string;
}

export interface RestaurantTable {
  id: string;
  number: number;
  label: string;
  seats: number;
  zone: "Salón Principal" | "Terraza" | "Salón VIP";
  isBackupWalkIn: boolean;
  status: TableStatus;
  reservation?: TableReservation;
}

// 2. Clinic / Hospital Operational Board ("Reservas de Clínica")
export type MedicalSpecialty =
  | "Medicina General"
  | "Odontología"
  | "Pediatría"
  | "Cardiología"
  | "Dermatología"
  | "Urgencias";

export type ClinicRoomStatus = "Disponible" | "Reservada" | "En Consulta";

export interface ClinicAppointment {
  patientName: string;
  reason: string;
  timeSlot: string;
  endTime: string;
  source: "Asistente IA" | "Agenda Manual";
}

export interface ClinicRoom {
  id: string;
  name: string;
  specialty: MedicalSpecialty;
  doctorName: string;
  floor: string;
  status: ClinicRoomStatus;
  appointment?: ClinicAppointment;
}

// 3. Law Firm Operational Board ("Abogados y Consultas")
export type LegalSpecialty =
  | "Laboral"
  | "Familiar"
  | "Penal"
  | "Civil"
  | "Mercantil / Contratos";

export type LawyerStatus = "Disponible" | "En Consulta" | "Próxima cita hoy";

export interface LegalConsultation {
  id: string;
  time: string;
  clientName: string;
  caseTitle: string;
  caseType: LegalSpecialty;
  modality: "Presencial" | "Videollamada";
  isPaid: boolean;
}

export interface LawyerProfile {
  id: string;
  number: number;
  name: string;
  specialty: LegalSpecialty;
  avatarId: string;
  status: LawyerStatus;
  consultationsToday: LegalConsultation[];
}

// 4. Real Estate Operational Board ("Propiedades y Visitas")
export type PropertyCategory =
  | "Torre Mirador"
  | "Edificio Central"
  | "Residencial Bosque"
  | "Casas";

export type PropertyStatus =
  | "Disponible para Visita"
  | "Visita Agendada"
  | "En Negociación / Apartada";

export interface RealEstateAdvisor {
  id: string;
  name: string;
  avatarId: string;
}

export interface PropertyVisit {
  visitorName: string;
  timeSlot: string;
  advisorId?: string;
  advisorName?: string;
  advisorAvatarId?: string;
  notes?: string;
}

export interface RealEstateProperty {
  id: string;
  building: PropertyCategory;
  unitLabel: string;
  priceLabel: string;
  specs: string;
  interestedCount: number;
  visitsTodayCount: number;
  status: PropertyStatus;
  visit?: PropertyVisit;
}

// 5. Barbershop Operational Board ("Barberos y Turnos")
export type BarberStatus = "Disponible" | "Atendiendo ahora" | "Próxima cita hoy";

export interface BarberAppointment {
  id: string;
  time: string;
  clientName: string;
  service: string;
  priceUsd: number;
}

export interface BarberProfile {
  id: string;
  number: number;
  name: string;
  specialty: string;
  avatarId: string;
  status: BarberStatus;
  appointmentsToday: BarberAppointment[];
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

// White-label System Status Alerts & Error Codes (zero internal tech jargon)
export type SystemAlertCode = "OK" | "ERR-010A" | "ERR-012C" | "ERR-030D";

export interface SystemStatusAlert {
  code: Exclude<SystemAlertCode, "OK">;
  severity: "critical" | "warning";
  title: string;
  message: string;
  triggeredAt: string;
}

