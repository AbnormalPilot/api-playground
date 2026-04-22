"use client";

import { ReactNode } from "react";

interface CardProps {
  title: string;
  subtitle: string;
  icon: string;
  children: ReactNode;
}

export default function Card({ title, subtitle, icon, children }: CardProps) {
  return (
    <div
      className="card-lift"
      style={{
        background: "var(--canvas)",
        borderRadius: "20px",
        border: "1px solid var(--hairline)",
        overflow: "hidden",
        boxShadow: "var(--shadow-card)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Card header stripe */}
      <div style={{
        padding: "20px 24px 0",
        borderBottom: "1px solid var(--hairline)",
        paddingBottom: "16px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
      }}>
        <div style={{
          width: "44px", height: "44px",
          background: "#fff0f3",
          borderRadius: "12px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "22px",
          flexShrink: 0,
        }}>
          {icon}
        </div>
        <div>
          <h2 style={{
            fontSize: "16px", fontWeight: 700,
            color: "var(--ink)", letterSpacing: "-0.2px",
          }}>
            {title}
          </h2>
          <p style={{ fontSize: "12px", color: "var(--ash)", fontWeight: 500, marginTop: "2px" }}>
            {subtitle}
          </p>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "20px 24px 24px", flexGrow: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
        {children}
      </div>
    </div>
  );
}
