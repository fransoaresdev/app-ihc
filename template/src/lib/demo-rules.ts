import type { ActivityStatus, ClassStatus, Entrega } from "./demo-data";

export function canSubmitActivity(classStatus: ClassStatus, activityStatus: ActivityStatus) {
  return classStatus === "Em andamento" && activityStatus === "Aberta";
}

export function applyDeliveryAttempt(current: Entrega[], next: Entrega, shouldFail: boolean) {
  if (shouldFail) return current;
  return [...current.filter((item) => item.id !== next.id), next];
}
