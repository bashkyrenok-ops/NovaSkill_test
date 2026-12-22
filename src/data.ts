export const periods = [
  { id: "june", name: "Июнь", warm: 92, hot: 9 },
  { id: "july", name: "Июль", warm: 127, hot: 14 },
  { id: "august", name: "Август", warm: 176, hot: 18 },
] as const;

export type Period = (typeof periods)[number];
export const funnels = {
  warm: { name: "Тёплые контакты", stages: [100, 64, 18, 7] },
  hot: { name: "Горячие заявки", stages: [100, 82, 61, 43] },
} as const;
export type Cohort = keyof typeof funnels;

export const source = {
  year: 2026,
  launchAverage: 420,
  launchMax: 690,
  hotPeak: 86,
  eveningPercent: 64,
  eveningStart: "18:30",
  eveningEnd: "22:30",
  peakDays: 2,
  contractorHeadcount: 12,
  contractorShift: 9.2,
  attempts: 96,
  messages: 118,
  phoneMinutes: 128,
  activityHours: 6.2,
  medianMinutes: 520,
  reply15min: 6,
  reply3hours: 34,
  automationFirst: 65,
} as const;

export const assumptions = {
  workload: 48,
  usefulHours: 7,
  operatingDays: 7,
  employeeDays: 5,
  reserve: 0.2,
  balanceThreshold: 0.8,
} as const;
