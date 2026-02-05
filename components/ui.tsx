import React from "react";
export function cx(...classes: Array<string | false | undefined | null>) { return classes.filter(Boolean).join(" "); }
export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-[1240px] px-5">{children}</div>;
}
export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-white/10 bg-ink-900/80 shadow-soft backdrop-blur supports-[backdrop-filter]:bg-ink-900/60",
        className
      )}
    >
      {children}
    </div>
  );
}
export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-zinc-300">
      {children}
    </span>
  );
}

export function Divider() {
  return <div className="h-px w-full bg-white/10" />;
}
