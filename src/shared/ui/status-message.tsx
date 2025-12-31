export interface StatusMessageProps {
  variant: "loading" | "empty" | "error";
  message?: string;
}

export function StatusMessage({
  variant,
  message,
}: StatusMessageProps): JSX.Element {
  const defaultMessages = {
    loading: "불러오는 중…",
    empty: "오늘 결과가 아직 없습니다.",
    error: "갱신에 실패했습니다. 마지막 성공 결과를 표시합니다.",
  };

  const variantStyles = {
    loading: "border-gray-200 bg-white text-gray-600",
    empty: "border-gray-200 bg-gray-50 text-gray-600",
    error: "border-red-200 bg-red-50 text-red-700",
  };

  return (
    <div
      className={`rounded-lg border p-4 text-sm ${variantStyles[variant]}`}
    >
      {message ?? defaultMessages[variant]}
    </div>
  );
}

