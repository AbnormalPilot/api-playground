"use client";

import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
  fullWidth?: boolean;
}

export default function Button({
  variant = "primary",
  loading,
  fullWidth,
  children,
  disabled,
  style,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontWeight: 600,
    fontSize: variant === "primary" ? "15px" : "14px",
    borderRadius: variant === "primary" ? "10px" : "20px",
    padding: variant === "primary" ? "13px 22px" : "9px 18px",
    cursor: isDisabled ? "not-allowed" : "pointer",
    transition: "transform 0.15s cubic-bezier(0.22,1,0.36,1), box-shadow 0.15s, background 0.15s, opacity 0.15s",
    border: "none",
    outline: "none",
    width: fullWidth ? "100%" : undefined,
    opacity: isDisabled ? 0.55 : 1,
    userSelect: "none",
    ...style,
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: isDisabled ? "#f2f2f2" : "var(--rausch)",
      color: isDisabled ? "var(--stone)" : "white",
      boxShadow: isDisabled ? "none" : "0 2px 8px rgba(255,56,92,0.28)",
    },
    secondary: {
      background: "var(--canvas)",
      color: "var(--ink)",
      border: "1px solid var(--hairline)",
    },
    ghost: {
      background: "transparent",
      color: "var(--rausch)",
      border: "1px solid rgba(255,56,92,0.3)",
    },
  };

  return (
    <button
      disabled={isDisabled}
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={(e) => {
        if (!isDisabled) {
          const el = e.currentTarget;
          if (variant === "primary") el.style.boxShadow = "0 4px 14px rgba(255,56,92,0.4)";
          el.style.transform = "translateY(-1px)";
        }
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(0)";
        if (variant === "primary") el.style.boxShadow = "0 2px 8px rgba(255,56,92,0.28)";
        onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        (e.currentTarget).style.transform = "scale(0.94) translateY(0)";
      }}
      onMouseUp={(e) => {
        (e.currentTarget).style.transform = "translateY(-1px)";
      }}
      {...rest}
    >
      {loading && <span className="spinner" />}
      {loading ? "Loading…" : children}
    </button>
  );
}
