"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { TeamMemberRole } from "@/types/schema";
import {
  CheckCircle2,
  Crown,
  Database,
  Mail,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";

export default function TeamView() {
  const {
    teamMembers,
    currentDataset,
    addTeamMember,
    toggleTeamMemberStatus,
    updateTeamMemberRole,
    removeTeamMember,
  } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<Exclude<TeamMemberRole, "Owner">>(
    "Operador"
  );
  const [selectedChannels, setSelectedChannels] = useState<string[]>([
    "WhatsApp",
    "Llamadas IA",
  ]);

  const subUsersCount = teamMembers.filter((m) => m.role !== "Owner").length;
  const extraUsersMonthlyCost = subUsersCount * 10;

  const toggleChannel = (ch: string) => {
    setSelectedChannels((prev) =>
      prev.includes(ch) ? prev.filter((item) => item !== ch) : [...prev, ch]
    );
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    addTeamMember({
      name: newName,
      email: newEmail,
      role: newRole,
      channels: selectedChannels,
    });
    setNewName("");
    setNewEmail("");
    setNewRole("Operador");
    setSelectedChannels(["WhatsApp", "Llamadas IA"]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">
              Equipo y Usuarios (Multi-usuario)
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200">
              PostgreSQL Organization Members
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Administra al Usuario Dueño (Owner) y los sub-usuarios de {currentDataset.businessName}. Cada usuario adicional cuesta $10 USD/mes.
          </p>
        </div>

        <button
          type="button"
          id="open-add-user-modal-btn"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors self-start cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          <span>+ Agregar Usuario ($10 USD/mes)</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Miembros Activos
            </span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {teamMembers.length} usuarios
            </p>
            <span className="text-xs text-slate-500 mt-0.5 block">
              1 Owner incluido + {subUsersCount} sub-usuario(s)
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
            <Users className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Asientos Adicionales
            </span>
            <p className="text-2xl font-extrabold text-[#0D9488] mt-1">
              +${extraUsersMonthlyCost} USD/mes
            </p>
            <span className="text-xs text-slate-500 mt-0.5 block">
              Tarifa plana de $10 USD/mes por sub-usuario
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-teal-50 text-[#0D9488] border border-teal-200/60 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-2xl bg-[#0F172A] text-white p-5 border border-slate-800 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Estructura PostgreSQL
            </span>
            <p className="text-sm font-bold mt-1.5">
              org_id + owner_id + role
            </p>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              Aislamiento Row-Level Security (RLS) listo
            </span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-teal-500/15 text-teal-400 border border-teal-500/30 flex items-center justify-center">
            <Database className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Team Table */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Usuario & ID PostgreSQL</th>
                <th className="py-3.5 px-4">Rol en Organización</th>
                <th className="py-3.5 px-4">Canales Asignados</th>
                <th className="py-3.5 px-4">Estado</th>
                <th className="py-3.5 px-4 text-right">Costo Mensual</th>
                <th className="py-3.5 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {teamMembers.map((member) => {
                const isOwner = member.role === "Owner";
                return (
                  <tr
                    key={member.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                            isOwner
                              ? "bg-[#0F172A] text-teal-400"
                              : "bg-teal-50 text-[#0D9488] border border-teal-200"
                          }`}
                        >
                          {isOwner ? (
                            <Crown className="h-4 w-4" />
                          ) : (
                            member.name.slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            {member.name}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1.5">
                            <span>{member.email}</span>
                            <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                              {member.id}
                            </span>
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      {isOwner ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0F172A] text-teal-300">
                          <Crown className="h-3.5 w-3.5" />
                          Dueño (Owner)
                        </span>
                      ) : (
                        <select
                          value={member.role}
                          onChange={(e) =>
                            updateTeamMemberRole(
                              member.id,
                              e.target.value as Exclude<TeamMemberRole, "Owner">
                            )
                          }
                          aria-label={`Cambiar rol de ${member.name}`}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-[#0D9488] focus:outline-hidden cursor-pointer"
                        >
                          <option value="Administrador">Administrador</option>
                          <option value="Operador">Operador</option>
                        </select>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {member.channels.map((ch) => (
                          <span
                            key={ch}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/70"
                          >
                            {ch}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                          member.status === "Activo"
                            ? "bg-teal-50 text-[#0D9488] border-teal-200"
                            : "bg-slate-100 text-slate-500 border-slate-200"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            member.status === "Activo"
                              ? "bg-[#0D9488]"
                              : "bg-slate-400"
                          }`}
                        />
                        {member.status}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                      {isOwner ? (
                        <span className="text-xs font-semibold text-[#0D9488]">
                          Incluido en Plan
                        </span>
                      ) : (
                        `$${member.monthlyCostUsd.toFixed(2)} USD/mes`
                      )}
                    </td>

                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      {isOwner ? (
                        <span className="text-xs text-slate-400">
                          Cuenta Principal
                        </span>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleTeamMemberStatus(member.id)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            {member.status === "Activo" ? "Pausar" : "Activar"}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeTeamMember(member.id)}
                            className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Eliminar sub-usuario"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Functional Modal: Add Sub-User ($10 USD/mo) */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-user-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-[#0D9488] flex items-center justify-center">
                  <UserPlus className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="add-user-modal-title" className="text-base font-bold">
                    Agregar Sub-Usuario al Equipo
                  </h3>
                  <p className="text-xs text-teal-300">
                    Asiento adicional: +$10 USD/mes en suscripción
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ej. Ana María Torres"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Correo Electrónico Corporativo
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="ana@tunegocio.com"
                    className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Rol y Permisos
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(["Operador", "Administrador"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setNewRole(r)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        newRole === r
                          ? "bg-teal-50/80 border-[#0D9488] ring-2 ring-[#0D9488]/15"
                          : "bg-slate-50 border-slate-200 hover:bg-white"
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{r}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {r === "Administrador"
                          ? "Edita prompt, usuarios y reportes."
                          : "Responde chats y gestiona citas."}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Canales con Acceso
                </label>
                <div className="flex flex-wrap gap-2">
                  {["WhatsApp", "Llamadas IA", "Agenda / CRM", "Reportes"].map(
                    (ch) => {
                      const active = selectedChannels.includes(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => toggleChannel(ch)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#0D9488] text-white border-[#0D9488]"
                              : "bg-slate-50 text-slate-600 border-slate-200"
                          }`}
                        >
                          {ch}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-3 flex items-center gap-2.5 text-xs text-[#0F766E]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  El nuevo usuario se creará inmediatamente en la organización con un cargo adicional de <strong>$10 USD/mes</strong>.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="submit-new-user-btn"
                  className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Crear Usuario (+$10/mes)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
