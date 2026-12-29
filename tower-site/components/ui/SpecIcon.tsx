import type { CitySpecialization } from "@/data/cities";
export default function SpecIcon({
  spec,
  color,
}: {
  spec: CitySpecialization;
  color: string;
}) {
  const size = 14;
  switch (spec) {
    case "capital":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z"
            stroke={color}
            strokeWidth="1.2"
            fill={`${color}20`}
          />
        </svg>
      );
    case "fortress":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <rect
            x="2"
            y="6"
            width="12"
            height="8"
            rx="1"
            stroke={color}
            strokeWidth="1.2"
            fill={`${color}20`}
          />
          <path
            d="M4 6V3H6V6M7 6V3H9V6M10 6V3H12V6"
            stroke={color}
            strokeWidth="1"
          />
        </svg>
      );
    case "bastion":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <circle
            cx="8"
            cy="8"
            r="5"
            stroke={color}
            strokeWidth="1.2"
            fill="none"
          />
          <circle
            cx="8"
            cy="8"
            r="2"
            stroke={color}
            strokeWidth="1"
            fill={`${color}20`}
          />
          <path
            d="M8 3V1M8 15v-2M3 8H1M15 8h-2"
            stroke={color}
            strokeWidth="1.2"
          />
        </svg>
      );
    case "trade":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <circle
            cx="8"
            cy="8"
            r="6"
            stroke={color}
            strokeWidth="1.2"
            fill={`${color}20`}
          />
          <path d="M6 6L10 10M10 6L6 10" stroke={color} strokeWidth="1" />
        </svg>
      );
    case "resource":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <path
            d="M8 2L14 14H2L8 2Z"
            stroke={color}
            strokeWidth="1.2"
            fill={`${color}20`}
          />
        </svg>
      );
    case "industrial":
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <polygon
            points="8,2 14,8 8,14 2,8"
            stroke={color}
            strokeWidth="1.2"
            fill={`${color}20`}
          />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
          <rect
            x="3"
            y="3"
            width="10"
            height="10"
            rx="2"
            stroke={color}
            strokeWidth="1.2"
            fill={`${color}20`}
          />
        </svg>
      );
  }
}
