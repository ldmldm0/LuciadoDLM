# NexaAI Cloud — Plataforma SaaS Marca Blanca Omnicanal (WhatsApp, Voz IA y CRM)

Aplicación web SaaS marca blanca en español construida con **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide React** y **Recharts**.

## Características Principales

- **Landing Page Comercial (`/`)**: Hero omnicanal, soluciones, 6 tarjetas de rubros interactivas (incluyendo *Personalizado / A tu medida*) con botones **Probar** y **Solicitar**, tabla de planes y modal unificado de solicitud.
- **Inicio de Sesión Multi-Rubro (`/login`)**: Acceso rápido con 1 clic para 4 demos especializadas (**Clínica Médica**, **Restaurante**, **Inmobiliaria** y **Barbería / Estética**) con persistencia en `localStorage` (`nexa_demo_session`) y acceso discreto de administración global.
- **Dashboard Principal (`/dashboard`)**:
  - Selector dinámico **"Modo Demo Rubro"** en tiempo real.
  - **Inicio**: 4 tarjetas KPI, gráfica de consumo diario con filtros (WhatsApp, Llamadas IA, Tokens IA) y tabla de últimos movimientos.
  - **Mesas y Reservas (Módulo Restaurante)**: Mapa visual de 10 mesas con sillas, 3 mesas de respaldo Walk-in con interruptor para IA, bloqueo estricto por horario y reservas manuales.
  - **Conversaciones (Inbox de 3 columnas)**: Bandeja de contactos, chat en vivo con simulador de chatbot IA (respuesta automática en 1s) / Control Humano y ficha CRM del contacto con notas editables.
  - **Llamadas IA**: Registro de llamadas telefónicas con panel lateral de resumen y transcripción completa.
  - **Agente IA**: Prompt editable, horarios, tono de respuesta y probador en vivo.
  - **Equipo y Usuarios**: Gestión multi-usuario (Owner + sub-usuarios a \$10 USD/mes).
  - **Billetera y Consumo**: Suscripción activa, recarga prepago simulada con Stripe y desglose por proveedor.

## Ejecutar Localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.
