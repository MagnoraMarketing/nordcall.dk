import { CalendarCheck2, PhoneCall, TrendingUp } from "lucide-react";
import { BrowserFrame } from "@/components/browser-frame";
import { shots } from "@/content/product";

/** Real dashboard screenshot with floating cards that echo the app's own UI. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-10 rounded-[3rem] bg-gradient-to-b from-electric-300/30 via-electric-100/40 to-transparent blur-2xl" aria-hidden />
      <BrowserFrame src={shots.dashboard.src} alt={shots.dashboard.alt} priority tilt className="relative" sizes="(min-width: 1280px) 1150px, 100vw" />

      <div className="absolute -left-4 top-[22%] hidden w-64 animate-float rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-ink-100 backdrop-blur md:block lg:-left-14" aria-hidden>
        <div className="flex items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-mint-500 text-white">
            <span className="absolute inset-0 animate-pulseRing rounded-full bg-mint-500/50" />
            <PhoneCall className="relative h-[18px] w-[18px]" />
          </span>
          <div><p className="text-[0.68rem] font-bold uppercase tracking-wider text-ink-400">Forbundet · 02:14</p><p className="font-display font-bold text-ink-900">Solvang Byg ApS</p></div>
        </div>
        <div className="mt-3 flex h-6 items-center gap-[3px]">
          {Array.from({ length: 26 }).map((_, i) => <i key={i} className="w-1 animate-wave rounded-full bg-electric-300" style={{ height: `${30 + ((i * 41) % 70)}%`, animationDelay: `${(i % 6) * 0.13}s` }} />)}
        </div>
      </div>

      <div className="absolute -right-3 top-[12%] hidden w-60 rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-ink-100 backdrop-blur md:block lg:-right-12 [animation:float_7s_ease-in-out_infinite_.8s]" aria-hidden>
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><CalendarCheck2 className="h-5 w-5" /></span>
          <div><p className="text-[0.68rem] font-bold uppercase tracking-wider text-electric-600">Møde booket</p><p className="text-sm font-semibold text-ink-900">Torsdag kl. 10.00 · Online</p></div>
        </div>
      </div>

      <div className="absolute -bottom-8 right-[8%] hidden w-56 rounded-2xl bg-navy-900 p-4 text-white shadow-lift ring-1 ring-white/10 md:block [animation:float_8s_ease-in-out_infinite_1.6s]" aria-hidden>
        <p className="text-[0.68rem] font-bold uppercase tracking-wider text-electric-300">Konvertering</p>
        <div className="mt-1 flex items-end justify-between"><p className="font-display text-3xl font-extrabold">8%</p><span className="flex items-center gap-1 text-xs font-semibold text-mint-500"><TrendingUp className="h-3.5 w-3.5" /> opkald → møde</span></div>
        <div className="mt-3 flex h-10 items-end gap-1.5">{[40, 62, 45, 78, 58, 90, 72].map((h, i) => <i key={i} className="flex-1 rounded-t bg-gradient-to-t from-electric-600 to-electric-300" style={{ height: `${h}%` }} />)}</div>
      </div>
    </div>
  );
}
