"use client";

import React from "react";

export interface WorkAtmosphericBackdropProps {
  readonly children: React.ReactNode;
}

/**
 * Clean, zero-lag editorial studio backdrop across `/work`:
 * static CSS hairline architectural grid and soft radial ambient lighting,
 * keeping the Selected Work showcase sections calm and readable.
 */
export const WorkAtmosphericBackdrop: React.FC<WorkAtmosphericBackdropProps> = ({
  children,
}) => {
  return (
    <div className="relative w-full overflow-x-clip bg-gradient-to-b from-[#FAF9F6] via-[#F7F9FC] to-[#F4F7FC]">
      {/* Lightweight Static Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.34]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6, 22, 44, 0.024) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 22, 44, 0.024) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Restrained Top-Right Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-8%] z-0 h-[520px] w-[520px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle at center, rgba(10, 95, 215, 0.05) 0%, rgba(244, 247, 252, 0) 70%)",
        }}
      />

      {/* Main Content Layers */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
