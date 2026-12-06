# WAVEstation BMS Binary Protocol Specification

## 1. Telemetry Packet Structure (BLE / Wi-Fi)
- `0x01` — State of Charge (SoC, %)
- `0x02` — State of Health (SoH, %)
- `0x03` — LiFePO4 Cycle Count
- `0x04` — Cell Temperature (°C)
- `0x05` — Port Power Metrics (AC, DC, USB-C/A)

## 2. Security & Grid Voltage Protection
- **BLE Pairing:** Mandatory 4-digit PIN handshake before accepting write commands.
- **Grid Cutoff Thresholds:** Programmable low/high voltage cutoff (default max > 280V).
