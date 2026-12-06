"use client";

import React from "react";
import { motion } from "motion/react";

export function FitMascot({
  bubbleText = "Ready to move!",
  className = "",
}: {
  bubbleText?: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      {/* Speech Bubble */}
      <div className="mb-1.5 rounded-full border border-[#E8E8E1] bg-white px-3 py-1 text-[11px] font-medium text-[#191A17] shadow-2xs">
        {bubbleText}
      </div>

      {/* Custom SVG Kettlebell Companion Mascot */}
      <motion.svg
        width="112"
        height="112"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ y: 2 }}
        animate={{ y: -2 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 2.2,
          ease: "easeInOut",
        }}
        aria-label="FitFusion Mascot"
      >
        {/* Soft shadow */}
        <ellipse cx="60" cy="110" rx="30" ry="5" fill="#191A17" fillOpacity="0.1" />

        {/* Kettlebell Handle */}
        <path
          d="M40 38C40 23 48 16 60 16C72 16 80 23 80 38"
          stroke="#191A17"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Body */}
        <rect x="24" y="34" width="72" height="68" rx="32" fill="#191A17" />

        {/* Lime Headband / Accent Stripe */}
        <rect x="25" y="46" width="70" height="10" rx="5" fill="#D5F36A" />

        {/* Friendly Eyes */}
        <circle cx="48" cy="68" r="5" fill="#FFFFFF" />
        <circle cx="72" cy="68" r="5" fill="#FFFFFF" />
        <circle cx="49" cy="68" r="2.2" fill="#191A17" />
        <circle cx="73" cy="68" r="2.2" fill="#191A17" />

        {/* Rosy Cheeks (Lavender) */}
        <circle cx="38" cy="74" r="4" fill="#B8AEF4" fillOpacity="0.6" />
        <circle cx="82" cy="74" r="4" fill="#B8AEF4" fillOpacity="0.6" />

        {/* Smile */}
        <path
          d="M52 77C54.5 81 65.5 81 68 77"
          stroke="#D5F36A"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Left Arm */}
        <path
          d="M24 68C16 68 13 61 15 54"
          stroke="#191A17"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Mini Dumbbell in Left Hand */}
        <rect x="9" y="45" width="12" height="6" rx="3" fill="#B8AEF4" />

        {/* Right Arm waving */}
        <path
          d="M96 68C104 64 107 55 103 48"
          stroke="#191A17"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="103" cy="46" r="4.5" fill="#D5F36A" />
      </motion.svg>
    </div>
  );
}
