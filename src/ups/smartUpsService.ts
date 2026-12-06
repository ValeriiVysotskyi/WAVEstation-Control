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

  cacheScheduleFor48Hours(windows: OutageWindow[]): void {
    const horizonMs = 48 * 60 * 60 * 1000;
    const now = Date.now();
    this.cachedSchedule = windows.filter(
      (w) => new Date(w.startIso).getTime() - now <= horizonMs
    );
  }

  shouldTriggerPreCharge(currentSoC: number, targetSoC = 90): boolean {
    return this.cachedSchedule.length > 0 && currentSoC < targetSoC;
  }
}
