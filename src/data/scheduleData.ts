import { BusinessScheduleState, IndustryKey, WeeklyScheduleDay } from "@/types/schema";

function buildWeekly(
  activeDays: string[],
  openHour: string,
  closeHour: string
): WeeklyScheduleDay[] {
  const days: {
    dayKey: WeeklyScheduleDay["dayKey"];
    dayLabel: string;
    dayOfWeekIndex: number;
  }[] = [
    { dayKey: "Lun", dayLabel: "Lunes", dayOfWeekIndex: 1 },
    { dayKey: "Mar", dayLabel: "Martes", dayOfWeekIndex: 2 },
    { dayKey: "Mié", dayLabel: "Miércoles", dayOfWeekIndex: 3 },
    { dayKey: "Jue", dayLabel: "Jueves", dayOfWeekIndex: 4 },
    { dayKey: "Vie", dayLabel: "Viernes", dayOfWeekIndex: 5 },
    { dayKey: "Sáb", dayLabel: "Sábado", dayOfWeekIndex: 6 },
    { dayKey: "Dom", dayLabel: "Domingo", dayOfWeekIndex: 0 },
  ];

  return days.map((d) => ({
    ...d,
    enabled: activeDays.includes(d.dayKey),
    openHour,
    closeHour,
  }));
}

export const INITIAL_SCHEDULES_BY_INDUSTRY: Record<
  IndustryKey,
  BusinessScheduleState
> = {
  clinica: {
    weekly: buildWeekly(["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"], "09:00", "19:30"),
    dateOverrides: {
      "2026-12-24": "blocked",
      "2026-12-25": "blocked",
      "2026-12-31": "blocked",
    },
  },
  restaurante: {
    weekly: buildWeekly(["Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], "13:00", "23:30"),
    dateOverrides: {
      "2026-12-25": "blocked",
      "2026-12-28": "available",
    },
  },
  abogados: {
    weekly: buildWeekly(["Lun", "Mar", "Mié", "Jue", "Vie"], "09:00", "19:00"),
    dateOverrides: {
      "2026-12-24": "blocked",
      "2026-12-25": "blocked",
      "2026-12-31": "blocked",
    },
  },
  inmobiliaria: {
    weekly: buildWeekly(["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], "09:00", "20:00"),
    dateOverrides: {
      "2026-12-25": "blocked",
    },
  },
  barberia: {
    weekly: buildWeekly(["Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], "10:00", "21:00"),
    dateOverrides: {
      "2026-12-25": "blocked",
      "2026-12-31": "blocked",
    },
  },
};
