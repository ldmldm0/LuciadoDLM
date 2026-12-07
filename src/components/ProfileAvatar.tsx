"use client";

import React from "react";

interface AvatarSpec {
  bg: string;
  skin: string;
  hair: string;
  shirt: string;
  accent: string;
  longHair?: boolean;
  glasses?: boolean;
  beard?: boolean;
}

const AVATAR_SPECS: Record<string, AvatarSpec> = {
  // Lawyers
  "law-1": { bg: "#0F172A", skin: "#E8B998", hair: "#2B211B", shirt: "#1E293B", accent: "#0D9488", glasses: true, beard: true },
  "law-2": { bg: "#134E4A", skin: "#F1C7A8", hair: "#3B2314", shirt: "#0F172A", accent: "#14B8A6", longHair: true },
  "law-3": { bg: "#1E293B", skin: "#D9A482", hair: "#18181B", shirt: "#334155", accent: "#38BDF8", beard: true },
  "law-4": { bg: "#0F766E", skin: "#F4CEB3", hair: "#1F1611", shirt: "#1E293B", accent: "#2DD4BF", longHair: true, glasses: true },
  "law-5": { bg: "#334155", skin: "#E5B28F", hair: "#475569", shirt: "#0F172A", accent: "#0D9488", glasses: true },

  // Real Estate Advisors
  "adv-valeria": { bg: "#0D9488", skin: "#F2C6A6", hair: "#422006", shirt: "#0F172A", accent: "#CCFBF1", longHair: true },
  "adv-carlos": { bg: "#1E293B", skin: "#D7A27E", hair: "#1C1917", shirt: "#0F766E", accent: "#E2E8F0", beard: true },
  "adv-sofia": { bg: "#0F766E", skin: "#F5D0B5", hair: "#291D15", shirt: "#334155", accent: "#5EEAD4", longHair: true, glasses: true },

  // Barbers
  "bar-1": { bg: "#0F172A", skin: "#DDA783", hair: "#18181B", shirt: "#0D9488", accent: "#FFFFFF", beard: true },
  "bar-2": { bg: "#1E293B", skin: "#C88E68", hair: "#171717", shirt: "#334155", accent: "#14B8A6", beard: true, glasses: true },
  "bar-3": { bg: "#134E4A", skin: "#ECC09E", hair: "#3F2A1D", shirt: "#0F172A", accent: "#2DD4BF" },
  "bar-4": { bg: "#0F766E", skin: "#E3B290", hair: "#27272A", shirt: "#1E293B", accent: "#38BDF8", beard: true },
  "bar-5": { bg: "#334155", skin: "#D29B76", hair: "#1F1A17", shirt: "#0D9488", accent: "#F8FAFC", beard: true },
};

interface ProfileAvatarProps {
  avatarId: string;
  name: string;
  size?: "sm" | "md" | "lg";
  ringColor?: "teal" | "amber" | "sky" | "slate";
}

export default function ProfileAvatar({
  avatarId,
  name,
  size = "md",
  ringColor = "teal",
}: ProfileAvatarProps) {
  const spec = AVATAR_SPECS[avatarId] || AVATAR_SPECS["law-1"];

  const sizeClass =
    size === "sm"
      ? "h-6 w-6"
      : size === "lg"
      ? "h-12 w-12"
      : "h-10 w-10";

  const ringClass =
    ringColor === "amber"
      ? "ring-2 ring-amber-400"
      : ringColor === "sky"
      ? "ring-2 ring-sky-400"
      : ringColor === "slate"
      ? "ring-2 ring-slate-300"
      : "ring-2 ring-[#0D9488]/40";

  return (
    <div
      className={`${sizeClass} ${ringClass} rounded-full overflow-hidden shrink-0 shadow-2xs bg-slate-900`}
      title={name}
      aria-label={name}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <rect width="64" height="64" fill={spec.bg} />
        <circle cx="32" cy="32" r="30" fill={spec.bg} />

        {/* Back long hair if applicable */}
        {spec.longHair && (
          <path
            d="M16 30C16 17 23 11 32 11C41 11 48 17 48 30V48C48 51 44 53 32 53C20 53 16 51 16 48V30Z"
            fill={spec.hair}
          />
        )}

        {/* Shoulders / Suit */}
        <path
          d="M10 64C11 51 20 45 32 45C44 45 53 51 54 64H10Z"
          fill={spec.shirt}
        />
        {/* Collar / Tie accent */}
        <path d="M27 45L32 54L37 45H27Z" fill={spec.accent} />

        {/* Neck */}
        <rect x="27" y="38" width="10" height="9" rx="4" fill={spec.skin} />

        {/* Face */}
        <ellipse cx="32" cy="29" rx="12" ry="13.5" fill={spec.skin} />

        {/* Hair crown */}
        {spec.longHair ? (
          <path
            d="M20 26C20 18 25 13 32 13C39 13 44 18 44 26C40 21 36 19 32 19C28 19 24 21 20 26Z"
            fill={spec.hair}
          />
        ) : (
          <path
            d="M20 26C20 17 25 13 32 13C39 13 44 17 44 25C41 21 37 20 32 20C27 20 23 22 20 26Z"
            fill={spec.hair}
          />
        )}

        {/* Beard if applicable */}
        {spec.beard && (
          <path
            d="M21 31C21 38 25.5 42.5 32 42.5C38.5 42.5 43 38 43 31C41 34 37.5 36.5 32 36.5C26.5 36.5 23 34 21 31Z"
            fill={spec.hair}
            opacity="0.88"
          />
        )}

        {/* Eyes */}
        <circle cx="27.5" cy="28.5" r="1.4" fill="#0F172A" />
        <circle cx="36.5" cy="28.5" r="1.4" fill="#0F172A" />

        {/* Glasses if applicable */}
        {spec.glasses && (
          <g stroke="#0F172A" strokeWidth="1.3" fill="none">
            <rect x="23.5" y="25.8" width="7.5" height="5.2" rx="1.8" />
            <rect x="33" y="25.8" width="7.5" height="5.2" rx="1.8" />
            <line x1="31" y1="28.2" x2="33" y2="28.2" />
          </g>
        )}

        {/* Smile */}
        <path
          d="M28.5 34.5C29.8 36 34.2 36 35.5 34.5"
          stroke={spec.beard ? "#F8FAFC" : "#7C4A33"}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
