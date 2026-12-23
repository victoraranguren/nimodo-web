import { useId } from "react";

interface VCodeLogoProps {
  size?: number;
  decorative?: boolean;
  className?: string;
}

/**
 * Official vcode geometric mark: an architectural outer block framing two
 * crisp white squares arranged along a clean rising diagonal.
 */
export function VCodeLogo({
  size = 36,
  decorative = false,
  className,
}: VCodeLogoProps) {
  const uid = useId();
  const frameGrad = `${uid}-frame`;
  const strokeGrad = `${uid}-stroke`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      width={size}
      height={size}
      fill="none"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "vcode logo"}
      aria-hidden={decorative ? true : undefined}
    >
      <defs>
        <linearGradient
          id={frameGrad}
          x1="12"
          y1="10"
          x2="116"
          y2="118"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#191D2E" />
          <stop offset="100%" stopColor="#0E1019" />
        </linearGradient>
        <linearGradient
          id={strokeGrad}
          x1="12"
          y1="12"
          x2="116"
          y2="116"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7AA2F7" />
          <stop offset="55%" stopColor="#4A5A8F" />
          <stop offset="100%" stopColor="#BB9AF7" />
        </linearGradient>
      </defs>

      <rect
        x="8"
        y="8"
        width="112"
        height="112"
        rx="24"
        fill={`url(#${frameGrad})`}
        stroke={`url(#${strokeGrad})`}
        strokeWidth="4.5"
      />
      <rect
        x="18"
        y="18"
        width="92"
        height="92"
        rx="15"
        stroke="#262D47"
        strokeWidth="1.5"
      />

      {/* Two crisp white geometric squares arranged diagonally */}
      <rect x="32" y="64" width="32" height="32" rx="5" fill="#FFFFFF" />
      <rect x="68" y="32" width="28" height="28" rx="4.5" fill="#FFFFFF" />
    </svg>
  );
}
