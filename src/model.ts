import { assumptions } from "./data.ts";

export function staffing(managers: number) {
  if (!Number.isInteger(managers) || managers < 1) {
    throw new RangeError("Managers must be a positive integer");
  }
  const {
    workload,
    usefulHours,
    operatingDays,
    employeeDays,
    reserve,
    balanceThreshold,
  } = assumptions;
  const requiredShift = Math.ceil(workload / usefulHours);
  const baseline = Math.ceil((requiredShift * operatingDays) / employeeDays);
  const capacity = managers * usefulHours;
  const utilization = workload / capacity;
  return {
    requiredShift,
    baseline,
    withReserve: Math.ceil(baseline * (1 + reserve)),
    scenarioHeadcount: Math.ceil((managers * operatingDays) / employeeDays),
    capacity,
    hoursPerPerson: workload / managers,
    utilization,
    gap: capacity - workload,
    status:
      utilization > 1
        ? "deficit"
        : utilization >= balanceThreshold
          ? "balance"
          : "reserve",
  } as const;
}

export function growth(value: number, previous?: number) {
  return previous && previous > 0
    ? ((value - previous) / previous) * 100
    : null;
}

export function format(value: number, digits = 0) {
  return value.toLocaleString("ru-RU", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
