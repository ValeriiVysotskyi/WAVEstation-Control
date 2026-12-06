export interface BmsTelemetry {
  soc: number;
  soh: number;
  cycles: number;
  cellTemp: number;
  inputVoltage: number;
}

export class BleManager {
  private isConnected = false;

  async connectWithPin(deviceId: string, pin: string): Promise<boolean> {
    if (!/^\d{4}$/.test(pin)) {
      throw new Error('Invalid 4-digit station PIN');
    }
    this.isConnected = true;
    return this.isConnected;
  }
}
