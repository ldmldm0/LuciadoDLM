"use client";

import React, { useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  ConversationChannel,
  IndustryKey,
  WhatsAppTemplate,
} from "@/types/schema";
import { ALL_CONVERSATION_CHANNELS } from "@/data/extensionsData";
import {
  AlertCircle,
  Bot,
  CalendarPlus,
  Camera,
  CheckCircle2,
  DollarSign,
  FileText,
  Globe,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Save,
  Search,
  Send,
  Sparkles,
  Tag,
  UserCheck,
  X,
} from "lucide-react";

const QUICK_SIMULATOR_PROMPTS: Record<IndustryKey, string[]> = {
  clinica: [
    "¿Cuánto cuesta la limpieza y qué horarios tienen?",
    "Quiero agendar cita con la Dra. Soto",
  ],
  restaurante: [
    "¿Tienen mesa para 4 personas hoy a las 8 pm?",
    "¿Manejan opciones sin gluten en el menú?",
  ],
  barberia: [
    "¿Tiene espacio Santi hoy en la tarde para corte y barba?",
    "¿Cuál es el precio del combo fade + barba?",
  ],
  inmobiliaria: [
    "¿Me envías la ficha PDF y horarios para visitar el showroom?",
    "Tengo crédito pre-aprobado, quiero conocer precios",
  ],
  abogados: [
    "Me despidieron ayer y quieren que firme renuncia, ¿me ayudan?",
    "Necesito revisar un contrato de arrendamiento comercial",
  ],
};

const CHANNEL_META: Record<
  ConversationChannel,
  {
    shortLabel: string;
    badgeClass: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  WhatsApp: {
    shortLabel: "WhatsApp",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: MessageCircle,
  },
  Instagram: {
    shortLabel: "Instagram",
    badgeClass: "bg-pink-50 text-pink-700 border-pink-200",
    icon: Camera,
  },
  Facebook: {
    shortLabel: "Facebook",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    icon: MessageSquare,
  },
  "Sitio Web": {
    shortLabel: "Sitio Web",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    icon: Globe,
  },
  "Correo electrónico": {
    shortLabel: "Correo",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
    icon: Mail,
  },
};

export default function ConversationsView() {
  const {
    conversations,
    whatsappTemplates,
    activeIndustry,
    currentDataset,
    typingConversationId,
    toggleConversationAI,
    sendChatMessage,
    sendTemplateToConversation,
    updateConversationNotes,
    showToast,
  } = useApp();

  const [selectedConvId, setSelectedConvId] = useState<string>(
    conversations[0]?.id || ""
  );
  const [channelFilter, setChannelFilter] = useState<
    "Todos" | ConversationChannel
  >("Todos");
  const [filterMode, setFilterMode] = useState<
    "Todas" | "Control Humano" | "IA Activa"
  >("Todas");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [inputText, setInputText] = useState<string>("");
  const [draftNotes, setDraftNotes] = useState<string>("");

  // Send Approved WhatsApp Template Modal state
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
  const [var1, setVar1] = useState<string>("");
  const [var2, setVar2] = useState<string>("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const approvedTemplates = whatsappTemplates.filter(
    (t) => t.status === "Aprobada"
  );

  const filteredConversations = conversations.filter((c) => {
    const matchesChannel =
      channelFilter === "Todos" ? true : c.channel === channelFilter;
    const matchesMode =
      filterMode === "Control Humano"
        ? !c.aiEnabled
        : filterMode === "IA Activa"
        ? c.aiEnabled
        : true;
    const matchesSearch =
      c.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.contactPhone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.channel.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesChannel && matchesMode && matchesSearch;
  });

  // Keep selectedConvId synced whenever industry or channel filter changes
  useEffect(() => {
    const existsInFiltered = filteredConversations.some(
      (c) => c.id === selectedConvId
    );
    if (!existsInFiltered && filteredConversations.length > 0) {
      setSelectedConvId(filteredConversations[0].id);
    } else if (
      filteredConversations.length === 0 &&
      conversations.length > 0 &&
      !conversations.some((c) => c.id === selectedConvId)
    ) {
      setSelectedConvId(conversations[0].id);
    }
  }, [conversations, filteredConversations, selectedConvId]);

  const activeConv =
    filteredConversations.find((c) => c.id === selectedConvId) ||
    filteredConversations[0] ||
    conversations[0];

  useEffect(() => {
    if (activeConv) {
      setDraftNotes(activeConv.internalNotes);
    }
  }, [activeConv?.id]);

  // Smooth auto-scroll on new message or typing indicator
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages.length, typingConversationId]);

  const humanControlCount = conversations.filter((c) => !c.aiEnabled).length;
  const aiActiveCount = conversations.filter((c) => c.aiEnabled).length;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConv) return;
    sendChatMessage(activeConv.id, inputText);
    setInputText("");
  };

  const handleQuickPrompt = (promptText: string) => {
    if (!activeConv) return;
    if (!activeConv.aiEnabled) {
      toggleConversationAI(activeConv.id);
    }
    sendChatMessage(activeConv.id, promptText);
  };

  const openTemplatePicker = () => {
    if (!activeConv) return;
    const first = approvedTemplates[0];
    setSelectedTemplateId(first?.id || "");
    setVar1(activeConv.contactName.split(" ")[0] || activeConv.contactName);
    setVar2("Mañana 16:00 hrs");
    setTemplateModalOpen(true);
  };

  const selectedTemplate: WhatsAppTemplate | undefined =
    approvedTemplates.find((t) => t.id === selectedTemplateId) ||
    approvedTemplates[0];

  const resolveTemplateBody = (tpl: WhatsAppTemplate) =>
    tpl.body
      .replace(/\{\{1\}\}/g, var1.trim() || activeConv?.contactName || "Cliente")
      .replace(/\{\{2\}\}/g, var2.trim() || currentDataset.businessName)
      .replace(/\{\{3\}\}/g, "16:00 hrs");

  const handleConfirmSendTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || !selectedTemplate) return;
    sendTemplateToConversation(
      activeConv.id,
      selectedTemplate,
      resolveTemplateBody(selectedTemplate)
    );
    setTemplateModalOpen(false);
  };

  const isBotTyping =
    activeConv && typingConversationId === activeConv.id;

  const activeChannelMeta = activeConv
    ? CHANNEL_META[activeConv.channel]
    : CHANNEL_META.WhatsApp;
  const ActiveChannelIcon = activeChannelMeta.icon;

  return (
    <div className="space-y-4">
      {/* Compact Top Summary Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Bandeja Omnicanal Interactiva
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              {currentDataset.businessName} • {currentDataset.agentConfig.assistantName}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Filtra chats por canal, envía plantillas aprobadas o prueba en vivo el simulador de{" "}
            <strong>{currentDataset.agentConfig.assistantName}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-700">
            <Bot className="h-3.5 w-3.5 text-[#0D9488]" />
            IA Activa:{" "}
            <strong className="text-[#0D9488]">{aiActiveCount}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 font-semibold text-amber-800">
            <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
            Control Humano: <strong>{humanControlCount}</strong>
          </span>
        </div>
      </div>

      {/* MULTICHANNEL FILTER TABS (WhatsApp, Instagram, Facebook, Sitio Web, Correo) */}
      <div
        className="flex flex-wrap items-center gap-2 bg-white border border-slate-200/90 rounded-2xl p-2 shadow-2xs"
        role="tablist"
        aria-label="Filtros de canal de conversaciones"
      >
        <button
          type="button"
          role="tab"
          aria-selected={channelFilter === "Todos"}
          onClick={() => setChannelFilter("Todos")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            channelFilter === "Todos"
              ? "bg-[#0F172A] text-white shadow-2xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <span>Todos los canales</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              channelFilter === "Todos"
                ? "bg-white/20 text-white"
                : "bg-slate-200 text-slate-700"
            }`}
          >
            {conversations.length}
          </span>
        </button>

        {ALL_CONVERSATION_CHANNELS.map((ch) => {
          const meta = CHANNEL_META[ch];
          const Icon = meta.icon;
          const count = conversations.filter((c) => c.channel === ch).length;
          const isSelected = channelFilter === ch;
          return (
            <button
              key={ch}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setChannelFilter(ch)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#0D9488] text-white border-[#0D9488] shadow-2xs"
                  : "bg-slate-50/80 text-slate-700 border-slate-200/80 hover:border-teal-300 hover:bg-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{ch}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected
                    ? "bg-white/25 text-white"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-COLUMN INTEGRATED INBOX */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* COLUMN 1 (LEFT - 3 cols): Contact List */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col bg-white">
          <div className="p-3.5 border-b border-slate-100 space-y-2.5 bg-slate-50/70">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar contacto o canal..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-3 gap-1 bg-slate-200/70 p-1 rounded-xl text-[11px] font-semibold">
              {(["Todas", "Control Humano", "IA Activa"] as const).map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFilterMode(mode)}
                    className={`py-1.5 px-1 rounded-lg truncate transition-all cursor-pointer ${
                      filterMode === mode
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {mode === "Control Humano" ? "Humano" : mode}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="divide-y divide-slate-100 overflow-y-auto flex-1 max-h-[540px]">
            {filteredConversations.map((conv) => {
              const isSelected = activeConv?.id === conv.id;
              const chMeta = CHANNEL_META[conv.channel];
              const ChIcon = chMeta.icon;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedConvId(conv.id)}
                  className={`w-full text-left p-3.5 transition-colors flex items-start gap-2.5 cursor-pointer ${
                    isSelected
                      ? "bg-teal-50/70 border-l-4 border-l-[#0D9488]"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                      !conv.aiEnabled
                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                        : "bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    {conv.avatarInitials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {conv.contactName}
                      </p>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {conv.lastTime}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1 mt-1">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${chMeta.badgeClass}`}
                      >
                        <ChIcon className="h-2.5 w-2.5" />
                        <span>{chMeta.shortLabel}</span>
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                          conv.aiEnabled
                            ? "bg-teal-50 text-[#0D9488] border-teal-200"
                            : "bg-amber-100 text-amber-800 border-amber-300"
                        }`}
                      >
                        {conv.aiEnabled ? "IA" : "Humano"}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-snug">
                      {conv.lastMessage}
                    </p>
                  </div>
                </button>
              );
            })}

            {filteredConversations.length === 0 && (
              <div className="p-6 text-center text-xs text-slate-400">
                No hay conversaciones en este canal o filtro.
              </div>
            )}
          </div>
        </div>

        {/* COLUMN 2 (CENTER - 6 cols): Active Chat & Fictitious AI Chatbot */}
        {activeConv ? (
          <div className="lg:col-span-6 flex flex-col justify-between bg-slate-50/50 border-b lg:border-b-0 lg:border-r border-slate-200">
            {/* Chat Header */}
            <div className="px-5 py-3.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-9 w-9 rounded-xl bg-[#0F172A] text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">
                  {activeConv.avatarInitials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-slate-900 truncate">
                      {activeConv.contactName}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${activeChannelMeta.badgeClass}`}
                    >
                      <ActiveChannelIcon className="h-3 w-3" />
                      <span>{activeConv.channel}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">
                    {activeConv.contactPhone} • {activeConv.tag}
                  </p>
                </div>
              </div>

              <button
                type="button"
                id="inbox-toggle-ai-human"
                onClick={() => toggleConversationAI(activeConv.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeConv.aiEnabled
                    ? "bg-teal-50 text-[#0F766E] border-teal-300 hover:bg-teal-100"
                    : "bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100"
                }`}
              >
                {activeConv.aiEnabled ? (
                  <Bot className="h-3.5 w-3.5 text-[#0D9488]" />
                ) : (
                  <UserCheck className="h-3.5 w-3.5 text-amber-600" />
                )}
                <span>
                  {activeConv.aiEnabled
                    ? "IA Activa (Simulador Bot)"
                    : "Control Humano"}
                </span>
                <span
                  className={`w-7 h-4 flex items-center rounded-full p-0.5 transition-colors ${
                    activeConv.aiEnabled ? "bg-[#0D9488]" : "bg-amber-500"
                  }`}
                >
                  <span
                    className={`bg-white w-3 h-3 rounded-full shadow-xs transform transition-transform ${
                      activeConv.aiEnabled ? "translate-x-3" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Message Bubbles Stream */}
            <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[410px]">
              {activeConv.messages.map((msg) => {
                const isContact = msg.sender === "contact";
                const isAI = msg.sender === "ai";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isContact ? "items-start" : "items-end"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 px-1 flex-wrap">
                      <span className="text-[11px] font-bold text-slate-500">
                        {msg.senderName}
                      </span>
                      {isAI && (
                        <span className="text-[10px] font-semibold bg-teal-50 text-[#0D9488] px-1.5 py-0.2 rounded-md border border-teal-200">
                          Bot IA
                        </span>
                      )}
                      {msg.templateName && (
                        <span className="text-[10px] font-bold font-mono bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded-md border border-emerald-200">
                          Plantilla: {msg.templateName}
                        </span>
                      )}
                      {msg.sender === "staff" && !msg.templateName && (
                        <span className="text-[10px] font-semibold bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded-md">
                          Operador
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400">
                        {msg.time}
                      </span>
                    </div>

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-2xs ${
                        isContact
                          ? "bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs"
                          : isAI
                          ? "bg-[#0D9488] text-white rounded-tr-xs"
                          : "bg-[#0F172A] text-white rounded-tr-xs"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* 1-second Typing Indicator when AI Bot is replying */}
              {isBotTyping && (
                <div className="flex flex-col items-end">
                  <span className="text-[11px] font-bold text-[#0D9488] mb-1 px-1">
                    {currentDataset.agentConfig.assistantName} escribiendo...
                  </span>
                  <div className="rounded-2xl rounded-tr-xs bg-teal-50 border border-teal-200 px-4 py-2.5 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#0D9488] animate-bounce" />
                    <span
                      className="h-2 w-2 rounded-full bg-[#0D9488] animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="h-2 w-2 rounded-full bg-[#0D9488] animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Interactive Message Composer + Send Approved WhatsApp Template */}
            <div className="p-3.5 bg-white border-t border-slate-200 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* Quick Test Prompts when in IA Simulator Mode */}
                {activeConv.aiEnabled ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-0.5">
                      Probar Bot:
                    </span>
                    {QUICK_SIMULATOR_PROMPTS[activeIndustry].map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleQuickPrompt(prompt)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200/80 transition-colors cursor-pointer"
                      >
                        &ldquo;{prompt}&rdquo;
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-700">
                    Respondiendo en modo operador humano
                  </span>
                )}

                <button
                  type="button"
                  id="inbox-send-template-btn"
                  onClick={openTemplatePicker}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  <FileText className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Enviar Plantilla ({approvedTemplates.length})</span>
                </button>
              </div>

              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                  type="text"
                  id="inbox-message-input"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    activeConv.aiEnabled
                      ? `Escribe como ${activeConv.contactName} para probar la respuesta automática de ${currentDataset.agentConfig.assistantName}...`
                      : `Responder manualmente como operador a ${activeConv.contactName}...`
                  }
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                />
                <button
                  type="submit"
                  id="inbox-send-btn"
                  className={`inline-flex items-center gap-1.5 rounded-xl text-white font-semibold text-xs px-4 py-2.5 shadow-xs transition-colors cursor-pointer shrink-0 ${
                    activeConv.aiEnabled
                      ? "bg-[#0D9488] hover:bg-[#0F766E]"
                      : "bg-[#0F172A] hover:bg-slate-800"
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Enviar</span>
                </button>
              </form>

              <p className="text-[11px] text-slate-500 px-1">
                {activeConv.aiEnabled ? (
                  <>
                    <strong className="text-[#0D9488]">
                      Simulador Bot activo:
                    </strong>{" "}
                    tu mensaje aparecerá como enviado por el cliente y el asistente IA responderá en 1 segundo.
                  </>
                ) : (
                  <>
                    <strong className="text-amber-700">
                      Control Humano activo:
                    </strong>{" "}
                    tu mensaje se enviará directamente como respuesta manual del equipo.
                  </>
                )}
              </p>
            </div>
          </div>
        ) : null}

        {/* COLUMN 3 (RIGHT - 3 cols): Contact CRM Profile (Ficha del Contacto) */}
        {activeConv ? (
          <div className="lg:col-span-3 bg-white p-4 space-y-4 overflow-y-auto max-h-[620px]">
            <div className="text-center pb-4 border-b border-slate-100">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-[#0F172A] text-teal-400 flex items-center justify-center font-extrabold text-lg shadow-xs">
                {activeConv.avatarInitials}
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-2.5">
                {activeConv.contactName}
              </h4>
              <div className="mt-1.5 flex items-center justify-center gap-1.5 flex-wrap">
                <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
                  {activeConv.crmStage}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${activeChannelMeta.badgeClass}`}
                >
                  <ActiveChannelIcon className="h-2.5 w-2.5" />
                  <span>{activeConv.channel}</span>
                </span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                <span className="font-mono truncate">
                  {activeConv.contactPhone}
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                <span className="truncate">{activeConv.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Tag className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                <span className="font-semibold text-slate-800">
                  {activeConv.tag}
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <DollarSign className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                <span>
                  Valor estimado:{" "}
                  <strong className="text-slate-900">
                    ${activeConv.estimatedValueUsd.toLocaleString()} USD
                  </strong>
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                {activeConv.customAttributeLabel}
              </span>
              <p className="text-xs font-bold text-slate-900">
                {activeConv.customAttributeValue}
              </p>
            </div>

            <div className="rounded-xl bg-teal-50/60 border border-teal-200/70 p-3 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> Resumen IA del Contacto
              </span>
              <p className="text-xs text-slate-700 leading-relaxed">
                {activeConv.aiSummary}
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-internal-notes"
                className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block"
              >
                Notas Internas (CRM)
              </label>
              <textarea
                id="contact-internal-notes"
                rows={3}
                value={draftNotes}
                onChange={(e) => setDraftNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-700 focus:border-[#0D9488] focus:bg-white focus:outline-hidden resize-none"
              />
              <button
                type="button"
                onClick={() => updateConversationNotes(activeConv.id, draftNotes)}
                className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Guardar Nota</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                type="button"
                onClick={() =>
                  showToast(
                    `Confirmación de agenda registrada para ${activeConv.contactName}.`
                  )
                }
                className="w-full py-2 px-3 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                <span>Confirmar Cita / Reserva</span>
              </button>
              <button
                type="button"
                onClick={() => toggleConversationAI(activeConv.id)}
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>
                  {activeConv.aiEnabled
                    ? "Pasar a Control Humano"
                    : "Reactivar Simulador Bot IA"}
                </span>
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* MODAL: Select & Send Approved WhatsApp Template */}
      {templateModalOpen && activeConv && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="send-template-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="send-template-modal-title"
                    className="text-base font-bold"
                  >
                    Enviar Plantilla Aprobada
                  </h3>
                  <p className="text-xs text-slate-300">
                    Para: {activeConv.contactName} ({activeConv.channel})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTemplateModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {approvedTemplates.length === 0 ? (
              <div className="p-6 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  No tienes plantillas aprobadas todavía. Crea y aprueba una en el módulo <strong>Plantillas</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setTemplateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleConfirmSendTemplate}
                className="p-6 space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Selecciona una plantilla aprobada
                  </label>
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                    {approvedTemplates.map((tpl) => {
                      const chosen = selectedTemplate?.id === tpl.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => setSelectedTemplateId(tpl.id)}
                          className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                            chosen
                              ? "bg-teal-50/80 border-[#0D9488] ring-2 ring-[#0D9488]/15"
                              : "bg-slate-50 border-slate-200 hover:bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold font-mono text-slate-900">
                              {tpl.name}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-[#0F766E]">
                              {tpl.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                            {tpl.body}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedTemplate && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Variable {`{{1}}`} (Nombre)
                        </label>
                        <input
                          type="text"
                          value={var1}
                          onChange={(e) => setVar1(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Variable {`{{2}}`} (Fecha / Detalle)
                        </label>
                        <input
                          type="text"
                          value={var2}
                          onChange={(e) => setVar2(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Vista previa del mensaje a enviar
                      </span>
                      <p className="text-xs text-slate-800 leading-relaxed">
                        {resolveTemplateBody(selectedTemplate)}
                      </p>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setTemplateModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    id="confirm-send-template-btn"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Enviar Plantilla Ahora</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
