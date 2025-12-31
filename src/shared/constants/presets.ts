export interface PresetInfo {
  id: string;
  name: string;
}

export const PRESETS: PresetInfo[] = [
  { id: "p1", name: "미장" },
  { id: "p2", name: "미국주식" },
  { id: "p3", name: "나스닥" },
  { id: "p4", name: "S&P500" },
  { id: "p5", name: "실적/어닝" },
];

export function getPresetName(presetId: string): string {
  const preset = PRESETS.find((p) => p.id === presetId);
  return preset?.name ?? presetId;
}

