import Image from "next/image";
import { Lock } from "lucide-react";

/** Premium browser mockup around a real product screenshot. */
export function BrowserFrame({
  src, alt, url = "app.magnora-outbound.dk", priority = false, className = "", sizes = "(min-width: 1280px) 1100px, 100vw", tilt = false,
}: { src: string; alt: string; url?: string; priority?: boolean; className?: string; sizes?: string; tilt?: boolean }) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-[1.35rem] bg-white shadow-frame ring-1 ring-navy-900/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(47,91,255,.18),0_50px_100px_-30px_rgba(10,20,51,.5)] ${tilt ? "lg:[transform:perspective(2000px)_rotateX(4deg)] lg:hover:[transform:perspective(2000px)_rotateX(0deg)_translateY(-4px)]" : ""} ${className}`}
    >
      <div className="flex h-10 items-center gap-3 border-b border-ink-100 bg-gradient-to-b from-white to-ink-50 px-4">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-3 w-3 rounded-full bg-[#FF5F57]" /><i className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><i className="h-3 w-3 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto flex h-6 max-w-xs flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 text-[0.7rem] font-medium text-ink-400 ring-1 ring-ink-100">
          <Lock className="h-3 w-3" aria-hidden /> {url}
        </span>
        <span className="w-12" aria-hidden />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-50">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top transition duration-700 group-hover:scale-[1.012]" />
      </div>
    </figure>
  );
}

export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`relative w-[230px] rounded-[2.4rem] bg-navy-950 p-2.5 shadow-frame ring-1 ring-white/10 ${className}`}>
      <span className="absolute left-1/2 top-3.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-navy-950" aria-hidden />
      <div className="relative aspect-[1170/1992] overflow-hidden rounded-[1.9rem] bg-white">
        <Image src={src} alt={alt} fill sizes="230px" className="object-cover object-top" />
      </div>
    </figure>
  );
}
