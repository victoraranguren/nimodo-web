import { useId } from "react";

interface VCodeLogoProps {
  size?: number;
  decorative?: boolean;
  className?: string;
}

/**
 * Official vcode geometric mark: an architectural outer block framing two
 * isometric inner cubes shifted cleanly toward the upper right.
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

      {/* Primary cube (anchored lower-left of center with clean breathing room) */}
      <polygon points="46,52 65,63 46,74 27,63" fill="#8FB5FF" />
      <polygon points="27,63 46,74 46,96 27,85" fill="#4E7AE8" />
      <polygon points="65,63 46,74 46,96 65,85" fill="#2A479C" />
      <polyline
        points="27.5,63.3 46,74 64.5,63.3"
        stroke="#C4DAFF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="46"
        y1="74"
        x2="46"
        y2="95.5"
        stroke="#8FB5FF"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Secondary cube (smaller, linked toward upper-right with a clean diagonal gap) */}
      <polygon points="84,31 100,40 84,49 68,40" fill="#D2B8FF" />
      <polygon points="68,40 84,49 84,68 68,59" fill="#9D76F2" />
      <polygon points="100,40 84,49 84,68 100,59" fill="#5D3BAE" />
      <polyline
        points="68.5,40.3 84,49 99.5,40.3"
        stroke="#EDE2FF"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="84"
        y1="49"
        x2="84"
        y2="67.5"
        stroke="#D2B8FF"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
