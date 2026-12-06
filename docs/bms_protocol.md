# WAVEstation BMS Binary Protocol Specification

## 1. Telemetry Packet Structure (BLE / Wi-Fi)
- `0x01` — State of Charge (SoC, %)
- `0x02` — State of Health (SoH, %)
- `0x03` — LiFePO4 Cycle Count
- `0x04` — Cell Temperature (°C)
- `0x05` — Port Power Metrics (AC, DC, USB-C/A)
