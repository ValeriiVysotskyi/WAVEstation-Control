export interface OutageWindow {
  startIso: string;
  endIso: string;
  queue: string;
}

export class SmartUpsService {
  private cachedSchedule: OutageWindow[] = [];

  parseOperatorSchedule(rawData: OutageWindow[], queue: string): OutageWindow[] {
    return rawData.filter((slot) => slot.queue === queue);
  }
}
