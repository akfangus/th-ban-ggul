export interface PresetBadgeProps {
  presetId: string;
  presetName: string;
}

const PRESET_COLORS: Record<string, string> = {
  p1: "bg-blue-100 text-blue-800",
  p2: "bg-green-100 text-green-800",
  p3: "bg-purple-100 text-purple-800",
  p4: "bg-yellow-100 text-yellow-800",
  p5: "bg-pink-100 text-pink-800",
};

export function PresetBadge({
  presetId,
  presetName,
}: PresetBadgeProps): JSX.Element {
  const colorClass = PRESET_COLORS[presetId] ?? "bg-gray-100 text-gray-800";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colorClass}`}
    >
      {presetName}
    </span>
  );
}

