"use client";

interface ColorSwatchProps {
  color: string;
  name: string;
  active: boolean;
  onClick: () => void;
  size?: "sm" | "md";
  disabled?: boolean;
}

export default function ColorSwatch({
  color,
  name,
  active,
  onClick,
  size = "md",
  disabled,
}: ColorSwatchProps) {
  const isLight =
    color === "#F5F0EB" ||
    color === "#F0EDE5" ||
    color === "#E8DCC8" ||
    color === "#C9B99A" ||
    color === "#E8DDD0" ||
    color === "#E0D5C0" ||
    color === "#C0C0C0" ||
    color === "#C4A46C";

  const px = size === "sm" ? "w-8 h-8" : "w-11 h-11";
  const checkSize = size === "sm" ? 10 : 14;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={`Select ${name}`}
      className={`relative ${px} rounded-sm border transition-all ${disabled ? "opacity-30 cursor-not-allowed" : "cursor-pointer"}`}
      style={{
        backgroundColor: color,
        borderColor: active ? "#111" : isLight ? "#D5D0CB" : "transparent",
        boxShadow: active ? "0 0 0 1px #111" : "none",
      }}
    >
      {active && (
        <svg
          className="absolute inset-0 m-auto"
          width={checkSize}
          height={checkSize}
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M3 8.5L6.5 12L13 4"
            stroke={isLight ? "#111" : "#fff"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
