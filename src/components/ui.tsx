import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
const variants: Record<Variant, string> = {
  primary:
    "bg-electric-500 text-white shadow-glow hover:bg-electric-600 hover:shadow-[0_0_0_1px_rgba(64,88,221,.3),0_20px_44px_-14px_rgba(50,73,206,.65)]",
  secondary: "bg-white text-navy-900 ring-1 ring-ink-200 hover:ring-electric-300 hover:text-electric-700 shadow-card",
  ghost: "text-navy-900 hover:bg-ink-50",
  light: "bg-white text-navy-900 hover:bg-electric-50 shadow-lift",
  "outline-light": "text-white ring-1 ring-white/25 hover:bg-white/10 hover:ring-white/40",
};

export function ButtonLink({
  href, children, variant = "primary", size = "md", external = false, arrow = false, className = "",
}: {
  href: string; children: ReactNode; variant?: Variant; size?: "sm" | "md" | "lg"; external?: boolean; arrow?: boolean; className?: string;
}) {
  const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-5 text-[0.95rem]", lg: "h-14 px-7 text-base" };
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ${sizes[size]} ${variants[variant]} ${className}`;
  const icon = external
    ? <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    : arrow ? <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /> : null;
  if (external) {
    return <a href={href} className={cls} target="_blank" rel="noopener">{children}{icon}</a>;
  }
  return <Link href={href} className={cls}>{children}{icon}</Link>;
}

export function SectionHeading({
  eyebrow, title, text, align = "center", dark = false, as: Tag = "h2",
}: { eyebrow?: string; title: ReactNode; text?: ReactNode; align?: "center" | "left"; dark?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <span className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</span>}
      <Tag className={`h-section mt-4 ${dark ? "!text-white" : ""}`}>{title}</Tag>
      {text && <p className={`lead mt-5 ${dark ? "!text-ink-300" : ""}`}>{text}</p>}
    </div>
  );
}

export function StatusBadge({ status }: { status: "live" | "soon" | "addon" | "addon-live" }) {
  if (status === "addon-live") return <span className="inline-flex items-center gap-1.5 rounded-full bg-electric-50 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-electric-700 ring-1 ring-electric-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Tilkøb · kan bestilles nu</span>;
  if (status === "addon") return <span className="inline-flex items-center gap-1.5 rounded-full bg-electric-50 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-electric-700 ring-1 ring-electric-200"><span className="h-1.5 w-1.5 rounded-full bg-electric-500" />Tilkøbsmodul · lanceres snart</span>;
  return status === "live"
    ? <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Tilgængelig i dag</span>
    : <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" />Kommende mulighed</span>;
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" translate="no">
      {/* Same mark as the Magnora Outbound app: three bars on the #596ce7 → #3249ce gradient. */}
      <span className="relative inline-flex h-[34px] w-[34px] items-center justify-center gap-[2.5px] rounded-[10px] bg-gradient-to-br from-electric-400 to-electric-600 shadow-[0_4px_10px_rgba(63,83,211,.28)]" aria-hidden>
        <i className="block h-[9px] w-[3.5px] rounded-full bg-white opacity-75" />
        <i className="block h-4 w-[3.5px] rounded-full bg-white" />
        <i className="block h-3 w-[3.5px] rounded-full bg-white opacity-85" />
      </span>
      <span className={`font-display text-[1.45rem] font-extrabold tracking-[-0.05em] ${dark ? "text-white" : "text-navy-900"}`}>
        magnora<span className={dark ? "text-electric-300" : "text-electric-400"}>outbound</span>
      </span>
    </span>
  );
}

export function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-electric-50 text-electric-700 ring-1 ring-electric-100"}`}>
      {children}
    </span>
  );
}
