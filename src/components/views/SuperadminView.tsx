"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { AIProvider, IndustryKey, SuperadminClientOrg } from "@/types/schema";
import {
  Activity,
  Building2,
  CheckCircle2,
  Copy,
  Database,
  DollarSign,
  Eye,
  EyeOff,
  KeyRound,
  Plus,
  Search,
  Send,
  Settings2,
  Shield,
  Webhook,
  X,
  Zap,
} from "lucide-react";

const PROVIDER_MODELS: Record<AIProvider, string[]> = {
  OpenAI: ["gpt-4o-realtime", "gpt-4o", "gpt-4o-mini"],
  OpenRouter: [
    "openai/gpt-4o-mini",
    "anthropic/claude-3.5-sonnet",
    "google/gemini-2.0-flash",
  ],
  Anthropic: ["claude-3-5-sonnet-20241022", "claude-3-5-haiku-20241022"],
  "Google Gemini": ["gemini-2.5-pro", "gemini-2.5-flash"],
};

export default function SuperadminView() {
  const {
    superadminClients,
    toggleClientOrgStatus,
    updateClientOrgTechConfig,
    addClientOrg,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Todos" | "Activo" | "Pausado">("Todos");

  // Technical Config Modal State (per-client API Key & n8n Webhook)
  const [editingOrg, setEditingOrg] = useState<SuperadminClientOrg | null>(null);
  const [editProvider, setEditProvider] = useState<AIProvider>("OpenAI");
  const [editModel, setEditModel] = useState<string>("gpt-4o");
  const [editApiKey, setEditApiKey] = useState<string>("");
  const [editWebhookUrl, setEditWebhookUrl] = useState<string>("");
  const [showApiKey, setShowApiKey] = useState<boolean>(false);

  // New Client Modal State
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newOrgName, setNewOrgName] = useState("");
  const [newOwnerName, setNewOwnerName] = useState("");
  const [newOwnerEmail, setNewOwnerEmail] = useState("");
  const [newIndustry, setNewIndustry] = useState<IndustryKey | "b2b">("clinica");
  const [newPlan, setNewPlan] = useState<SuperadminClientOrg["planName"]>(
    "Plan Negocio Pro"
  );
  const [newProvider, setNewProvider] = useState<AIProvider>("OpenAI");
  const [newApiKey, setNewApiKey] = useState("sk-proj-demo-94k2mP7xQ4vL1zR8");
  const [newWebhook, setNewWebhook] = useState(
    "https://n8n.plataforma-ia.com/webhook/nuevo-cliente-demo"
  );

  const openTechModal = (org: SuperadminClientOrg) => {
    setEditingOrg(org);
    setEditProvider(org.aiProvider);
    setEditModel(org.aiModel);
    setEditApiKey(org.aiApiKey);
    setEditWebhookUrl(org.n8nWebhookUrl);
    setShowApiKey(false);
  };

  const handleSaveTechConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrg) return;
    updateClientOrgTechConfig(editingOrg.id, {
      aiProvider: editProvider,
      aiModel: editModel,
      aiApiKey: editApiKey.trim(),
      n8nWebhookUrl: editWebhookUrl.trim(),
    });
    setEditingOrg(null);
  };

  const handleCreateClientOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrgName.trim() || !newOwnerEmail.trim()) return;
    const industryLabels: Record<IndustryKey | "b2b", string> = {
      clinica: "Clínica Médica",
      restaurante: "Restaurante",
      abogados: "Despacho de Abogados",
      barberia: "Barbería / Estética",
      inmobiliaria: "Inmobiliaria",
      b2b: "Empresa B2B",
    };
    const planPrices: Record<SuperadminClientOrg["planName"], number> = {
      "Plan Emprendedor": 99,
      "Plan Negocio Pro": 150,
      "Plan Empresarial": 320,
    };

    addClientOrg({
      organizationName: newOrgName.trim(),
      ownerName: newOwnerName.trim() || "Dueño Organización",
      ownerEmail: newOwnerEmail.trim().toLowerCase(),
      industry: newIndustry,
      industryLabel: industryLabels[newIndustry],
      planName: newPlan,
      planPriceUsd: planPrices[newPlan],
      extraUsersCount: 0,
      status: "Activo",
      aiProvider: newProvider,
      aiModel: PROVIDER_MODELS[newProvider][0],
      aiApiKey: newApiKey.trim(),
      n8nWebhookUrl: newWebhook.trim(),
      prepaidBalanceUsd: 20.0,
      accumulatedSpendUsd: 0.0,
      monthlyExecutions: 0,
      voiceMinutesTotal: 0,
      whatsappConversationsTotal: 0,
    });

    setNewOrgName("");
    setNewOwnerName("");
    setNewOwnerEmail("");
    setIsNewModalOpen(false);
  };

  const filteredOrgs = superadminClients.filter((org) => {
    const matchesStatus =
      statusFilter === "Todos" ? true : org.status === statusFilter;
    const matchesSearch =
      org.organizationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      org.ownerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      org.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      org.industryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const activeCount = superadminClients.filter((o) => o.status === "Activo").length;
  const totalAccumulatedSpend = superadminClients.reduce(
    (acc, o) => acc + o.accumulatedSpendUsd,
    0
  );
  const totalExecutions = superadminClients.reduce(
    (acc, o) => acc + o.monthlyExecutions,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="h-8 w-8 rounded-lg bg-[#0F172A] text-teal-400 flex items-center justify-center">
              <Shield className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Superadmin • Gestión Global de Clientes
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              PostgreSQL Multi-Tenant
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Administra organizaciones registradas, asigna API Keys individuales (OpenAI / OpenRouter) y configura URLs de Webhooks n8n por cada cliente.
          </p>
        </div>

        <button
          type="button"
          id="superadmin-new-client-btn"
          onClick={() => setIsNewModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>+ Nuevo Cliente</span>
        </button>
      </div>

      {/* Global Platform KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Organizaciones Totales</span>
            <Building2 className="h-4 w-4 text-[#0D9488]" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {superadminClients.length} clientes
          </p>
          <span className="text-xs text-[#0D9488] font-medium mt-1 block">
            {activeCount} activos • {superadminClients.length - activeCount} pausados
          </span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Consumo Acumulado Global</span>
            <DollarSign className="h-4 w-4 text-[#0D9488]" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            ${totalAccumulatedSpend.toFixed(2)} USD
          </p>
          <span className="text-xs text-slate-500 mt-1 block">
            Facturación variable Voz + Tokens IA
          </span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Ejecuciones n8n / API (Mes)</span>
            <Zap className="h-4 w-4 text-[#0D9488]" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {totalExecutions.toLocaleString()}
          </p>
          <span className="text-xs text-slate-500 mt-1 block">
            Webhooks individuales aislados por org_id
          </span>
        </div>

        <div className="rounded-2xl bg-[#0F172A] text-white p-5 border border-slate-800 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-teal-400">
            <span>Motor PostgreSQL Ready</span>
            <Database className="h-4 w-4" />
          </div>
          <p className="text-sm font-bold mt-2">
            organizations + api_keys
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Aislamiento de llaves encriptadas por cliente
          </span>
        </div>
      </div>

      {/* Organizations Table */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-4 sm:px-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/60">
          <div className="relative w-full md:w-96">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar organización, email dueño, rubro o org_id..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(["Todos", "Activo", "Pausado"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  statusFilter === st
                    ? "bg-[#0F172A] text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Organización & Dueño (Owner)</th>
                <th className="py-3.5 px-4">Rubro & Plan</th>
                <th className="py-3.5 px-4">Motor IA & Webhook</th>
                <th className="py-3.5 px-4">Estado</th>
                <th className="py-3.5 px-4 text-right">Consumo / Ejecuciones</th>
                <th className="py-3.5 px-6 text-right">Configuración Técnica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredOrgs.map((org) => {
                const isActive = org.status === "Activo";
                const maskedKey =
                  org.aiApiKey.length > 14
                    ? `${org.aiApiKey.slice(0, 10)}•••${org.aiApiKey.slice(-4)}`
                    : org.aiApiKey;

                return (
                  <tr
                    key={org.id}
                    className="hover:bg-slate-50/90 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-900">
                        {org.organizationName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {org.ownerEmail}
                      </p>
                      <span className="inline-block mt-1 text-[10px] font-mono bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                        {org.id} • {org.ownerId}
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-block text-xs font-bold text-slate-800">
                        {org.industryLabel}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {org.planName} (${org.planPriceUsd}/m)
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-[#0D9488] border border-teal-200">
                          {org.aiProvider}
                        </span>
                        <span className="text-xs font-mono text-slate-600">
                          {maskedKey}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono truncate max-w-[230px] mt-1">
                        {org.n8nWebhookUrl}
                      </p>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleClientOrgStatus(org.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          isActive
                            ? "bg-teal-50 text-[#0D9488] border-teal-200 hover:bg-teal-100"
                            : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
                        }`}
                        title="Haz clic para Activar / Pausar organización"
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isActive ? "bg-[#0D9488]" : "bg-amber-500"
                          }`}
                        />
                        {org.status}
                      </button>
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <p className="font-mono font-bold text-slate-900">
                        ${org.accumulatedSpendUsd.toFixed(2)} USD
                      </p>
                      <span className="text-xs text-slate-500">
                        {org.monthlyExecutions.toLocaleString()} ejecuciones
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openTechModal(org)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Settings2 className="h-3.5 w-3.5 text-teal-400" />
                        <span>API Key & Webhook</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: Per-Client Technical Config (API Key, n8n Webhook, Executions) */}
      {editingOrg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tech-config-modal-title"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#0D9488] flex items-center justify-center">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="tech-config-modal-title" className="text-base font-bold">
                    Configuración Técnica: {editingOrg.organizationName}
                  </h3>
                  <p className="text-xs text-slate-300 font-mono">
                    org_id: {editingOrg.id} • owner: {editingOrg.ownerEmail}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingOrg(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTechConfig} className="p-6 space-y-5">
              {/* Telemetry Strip for this Client */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                  <span className="text-[11px] text-slate-500 block">
                    Consumo Acumulado
                  </span>
                  <span className="text-base font-extrabold text-slate-900 font-mono">
                    ${editingOrg.accumulatedSpendUsd.toFixed(2)}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                  <span className="text-[11px] text-slate-500 block">
                    Ejecuciones n8n
                  </span>
                  <span className="text-base font-extrabold text-[#0D9488] font-mono">
                    {editingOrg.monthlyExecutions.toLocaleString()}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                  <span className="text-[11px] text-slate-500 block">
                    Minutos Voz IA
                  </span>
                  <span className="text-base font-extrabold text-slate-900 font-mono">
                    {editingOrg.voiceMinutesTotal} min
                  </span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                  <span className="text-[11px] text-slate-500 block">
                    Saldo Prepago
                  </span>
                  <span className="text-base font-extrabold text-slate-900 font-mono">
                    ${editingOrg.prepaidBalanceUsd.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* AI Provider & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Proveedor de IA Exclusivo del Cliente
                  </label>
                  <select
                    value={editProvider}
                    onChange={(e) => {
                      const nextProv = e.target.value as AIProvider;
                      setEditProvider(nextProv);
                      setEditModel(PROVIDER_MODELS[nextProv][0]);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    <option value="OpenAI">OpenAI (sk-proj-...)</option>
                    <option value="OpenRouter">OpenRouter (sk-or-v1-...)</option>
                    <option value="Anthropic">Anthropic (sk-ant-...)</option>
                    <option value="Google Gemini">Google Gemini API</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Modelo Asignado
                  </label>
                  <select
                    value={editModel}
                    onChange={(e) => setEditModel(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    {PROVIDER_MODELS[editProvider].map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Exclusive AI API Key */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  API Key de IA Exclusiva (Encriptada en PostgreSQL)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showApiKey ? "text" : "password"}
                      required
                      value={editApiKey}
                      onChange={(e) => setEditApiKey(e.target.value)}
                      placeholder="sk-proj-... o sk-or-v1-..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 pr-10 text-sm font-mono text-slate-900 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      aria-label="Mostrar u ocultar API Key"
                    >
                      {showApiKey ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(editApiKey);
                      showToast("API Key copiada al portapapeles.");
                    }}
                    className="px-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                    title="Copiar API Key"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Individual n8n Webhook URL */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                    <Webhook className="h-3.5 w-3.5 text-[#0D9488]" />
                    URL del Webhook Individual de n8n
                  </label>
                  <span className="text-[11px] text-[#0D9488] font-medium flex items-center gap-1">
                    <Activity className="h-3 w-3" /> {editingOrg.lastWebhookPing}
                  </span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="url"
                    required
                    value={editWebhookUrl}
                    onChange={(e) => setEditWebhookUrl(e.target.value)}
                    placeholder="https://n8n.plataforma-ia.com/webhook/..."
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `Ping POST enviado a ${editWebhookUrl}: Respuesta 200 OK (42ms).`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-xs font-semibold cursor-pointer shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Probar Ping</span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingOrg(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Guardar Credenciales Técnicas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: + Nuevo Cliente (Organización) */}
      {isNewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-org-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="new-org-modal-title" className="text-base font-bold">
                    Alta de Nuevo Cliente / Organización
                  </h3>
                  <p className="text-xs text-slate-300">
                    Genera org_id, owner_id y credenciales aisladas en PostgreSQL
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsNewModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateClientOrg} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Nombre de la Organización / Negocio
                  </label>
                  <input
                    type="text"
                    required
                    value={newOrgName}
                    onChange={(e) => setNewOrgName(e.target.value)}
                    placeholder="Ej. Clínica Estética Aura"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Nombre del Dueño (Owner)
                  </label>
                  <input
                    type="text"
                    required
                    value={newOwnerName}
                    onChange={(e) => setNewOwnerName(e.target.value)}
                    placeholder="Dra. Sofía Ríos"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Email del Dueño (Login)
                  </label>
                  <input
                    type="email"
                    required
                    value={newOwnerEmail}
                    onChange={(e) => setNewOwnerEmail(e.target.value)}
                    placeholder="sofia@clinicaaura.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Rubro / Industria
                  </label>
                  <select
                    value={newIndustry}
                    onChange={(e) =>
                      setNewIndustry(e.target.value as IndustryKey | "b2b")
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    <option value="clinica">Clínica Médica</option>
                    <option value="restaurante">Restaurante</option>
                    <option value="abogados">Despacho de Abogados</option>
                    <option value="barberia">Barbería / Estética</option>
                    <option value="inmobiliaria">Inmobiliaria</option>
                    <option value="b2b">Empresa B2B</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Plan Mensual
                  </label>
                  <select
                    value={newPlan}
                    onChange={(e) =>
                      setNewPlan(
                        e.target.value as SuperadminClientOrg["planName"]
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    <option value="Plan Emprendedor">
                      Plan Emprendedor ($99 USD/m)
                    </option>
                    <option value="Plan Negocio Pro">
                      Plan Negocio Pro ($150 USD/m)
                    </option>
                    <option value="Plan Empresarial">
                      Plan Empresarial ($320 USD/m)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Proveedor IA Inicial
                  </label>
                  <select
                    value={newProvider}
                    onChange={(e) =>
                      setNewProvider(e.target.value as AIProvider)
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  >
                    <option value="OpenAI">OpenAI</option>
                    <option value="OpenRouter">OpenRouter</option>
                    <option value="Anthropic">Anthropic</option>
                    <option value="Google Gemini">Google Gemini</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    API Key Inicial
                  </label>
                  <input
                    type="text"
                    required
                    value={newApiKey}
                    onChange={(e) => setNewApiKey(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    URL Webhook n8n Individual
                  </label>
                  <input
                    type="url"
                    required
                    value={newWebhook}
                    onChange={(e) => setNewWebhook(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-3 flex items-center gap-2 text-xs text-[#0F766E]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Se acreditará un saldo inicial de prueba de <strong>$20.00 USD</strong> al dar de alta el cliente.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="submit-new-org-btn"
                  className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Dar de Alta Organización
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
