import React from "react";

export function Avatar({ initials, size = 40 }) {
  return (
    <div
      className="bg-brand text-white flex items-center justify-center rounded-full font-semibold shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </div>
  );
}

export function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-border shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-[15px] font-semibold text-ink tracking-tight">{children}</h2>
      {action}
    </div>
  );
}

export function Pill({ children, tone = "blue" }) {
  const tones = {
    blue: "bg-brand-light text-brand",
    mint: "bg-[#E6FAF5] text-[#128A72]",
    amber: "bg-[#FFF5E3] text-[#B4790F]",
  };
  return <span className={`text-[11px] font-medium px-2 py-1 rounded-full ${tones[tone]}`}>{children}</span>;
}

export function Input(props) {
  return (
    <input
      {...props}
      className={`w-full text-[13px] border border-border rounded-xl px-3.5 py-2.5 outline-none focus:border-brand placeholder:text-faint ${props.className || ""}`}
    />
  );
}

export function Button({ children, variant = "primary", className = "", ...rest }) {
  const variants = {
    primary: "bg-brand hover:bg-brand-dark text-white",
    outline: "border border-border text-muted hover:bg-surface",
  };
  return (
    <button {...rest} className={`text-[13px] font-semibold rounded-xl px-4 py-2.5 transition-colors ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}
