import { useEffect, useRef, useState, type ReactNode } from "react";
import { NAV, WA_DEFAULT_TEXT, img, safeHref, type Work } from "./data";
import { useSiteData } from "./context";

/* ---------- routing (hash based) ---------- */
export function useRoute() {
  const get = () => (window.location.hash.replace(/^#/, "") || "/");
  const [path, setPath] = useState(get);
  useEffect(() => {
    const h = () => setPath(get());
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  const [page, section] = path.split("/").filter(Boolean);
  return { page: page ?? "", section };
}
export function Link({ to, className, children, onClick }: { to: string; className?: string; children: ReactNode; onClick?: () => void }) {
  return <a href={`#${to}`} className={className} onClick={onClick}>{children}</a>;
}

/* ---------- primitives ---------- */
export function Icon({ n, className = "size-5" }: { n: string; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
    bulb: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>,
    bend: <path d="M4 18c0-8 4-12 10-12h6M14 2l6 4-6 4" />,
    cut: <><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8 7.5L20 18M8 16.5L20 6" /></>,
    print: <><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3" /><rect x="7" y="14" width="10" height="7" /></>,
    mega: <path d="M3 11v3l12 5V6L3 11zM15 9a3 3 0 0 1 0 6M6 14l1.5 5" />,
    board: <><rect x="3" y="5" width="18" height="11" rx="1" /><path d="M8 20h8M12 16v4" /></>,
  };
  if (n === "wa")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.4.6c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.8-.1 1.4z" /></svg>
    );
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...p}>{paths[n]}</svg>;
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { site } = useSiteData();
  const src = light ? "/img/logo-dark.png" : "/img/logo-light.png";
  return (
    <Link to="/" className="inline-flex shrink-0 items-center" aria-label={site.name}>
      <img
        src={src}
        alt={`${site.name} — ${site.subtitle}`}
        className={`w-auto object-contain transition-all duration-300 ${compact ? "h-8 md:h-9" : "h-10 md:h-11"}`}
      />
    </Link>
  );
}

export function WhatsAppFloat() {
  const { site } = useSiteData();
  const baseWa = safeHref(site.whatsapp, ["https:"]);
  const waHref = baseWa === "#" ? "#" : `${baseWa}?text=${encodeURIComponent(WA_DEFAULT_TEXT)}`;
  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${site.name} on WhatsApp`}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_rgba(16,29,54,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-[0_14px_34px_rgba(37,211,102,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:right-7 md:bottom-7"
    >
      <Icon n="wa" className="size-7" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-extrabold tracking-wider uppercase transition-all duration-300 group-hover:max-w-[160px] group-hover:pr-1">
        Chat on WhatsApp
      </span>
    </a>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Btn({ to, href, children, variant = "green", className = "", type, onClick, disabled }: {
  to?: string; href?: string; children: ReactNode; variant?: "green" | "outline" | "navy" | "ghost"; className?: string; type?: "submit" | "button"; onClick?: () => void; disabled?: boolean;
}) {
  const v = {
    green: "bg-brand text-navy hover:bg-white",
    navy: "bg-navy text-white hover:bg-brand hover:text-navy",
    outline: "border border-white/50 text-white hover:bg-white hover:text-navy",
    ghost: "border border-navy/25 text-navy hover:bg-navy hover:text-white",
  }[variant];
  const cls = `group inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-bold tracking-wider uppercase transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${v} ${className}`;
  const inner = <>{children}<Icon n="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></>;
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) {
    const cleanHref = safeHref(href);
    const isExt = cleanHref.startsWith("http");
    return <a href={cleanHref} className={cls} target={isExt ? "_blank" : undefined} rel={isExt ? "noopener noreferrer" : undefined}>{inner}</a>;
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>;
}

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-7xl px-5 md:px-10 ${className}`}>{children}</div>
);

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.25em] uppercase ${light ? "text-brand" : "text-navy"}`}>
      <span className="h-0.5 w-8 bg-brand" />{children}
    </p>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image: string }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const f = () => { if (ref.current) ref.current.style.transform = `translateY(${Math.min(window.scrollY, 600) * 0.25}px) scale(1.1)`; };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-40 pb-24 md:pt-52 md:pb-32">
      <img ref={ref} src={img(image)} alt="" className="absolute inset-0 -z-20 size-full object-cover" style={{ transform: "scale(1.1)" }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
      <Container>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="h-display text-4xl text-white sm:text-5xl md:text-7xl max-w-4xl text-up">{title}</h1>
        {text && <p className="mt-6 max-w-xl text-lg text-white/75 text-up" style={{ animationDelay: ".15s" }}>{text}</p>}
      </Container>
    </section>
  );
}

export function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-24 md:py-32">
      <img src={img("hero")} alt="" className="absolute inset-0 -z-20 size-full object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy to-navy/70" />
      <Container className="grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h2 className="h-display text-4xl text-white md:text-6xl">Let&apos;s make your brand <span className="text-brand">visible.</span></h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mb-8 text-lg text-white/75">Have a project in mind? Let&apos;s turn your ideas into something extraordinary.</p>
          <Btn to="/contact">Request a Quote</Btn>
        </Reveal>
      </Container>
    </section>
  );
}

export function Gallery({ filters, items, cols = "lg:grid-cols-3" }: { filters: string[]; items: Work[]; cols?: string }) {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? items : items.filter((i) => i.tags.includes(active));
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist">
        {["All", ...filters].map((f) => (
          <button key={f} role="tab" aria-selected={active === f} onClick={() => setActive(f)}
            className={`px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition-colors ${active === f ? "bg-navy text-white" : "bg-mist text-char hover:bg-brand hover:text-navy"}`}>{f}</button>
        ))}
      </div>
      <div className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
        {shown.map((w, i) => (
          <figure key={w._id ?? w.title} className={`page-in group relative overflow-hidden bg-navy ${i % 5 === 0 && shown.length > 3 ? "sm:row-span-1 lg:col-span-2" : ""}`} style={{ animationDelay: `${i * 60}ms` }}>
            <img src={img(w.image)} alt={w.title} loading="lazy" className="aspect-[4/3] size-full object-cover transition-transform duration-700 group-hover:scale-110 lg:aspect-auto lg:h-80" />
            <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/90 via-navy/10 to-transparent p-6 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
              <span className="mb-2 w-fit bg-brand px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-navy uppercase">{w.tags[0]}</span>
              <span className="text-lg font-bold text-white">{w.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- header / footer ---------- */
export function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const cur = "/" + page;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_30px_rgba(16,29,54,.12)]" : "shadow-[0_1px_0_rgba(16,29,54,.06)]"}`}>
      <Container className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
        <Logo compact={scrolled} />
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="group relative py-2 text-sm font-bold text-navy">
              {n.label}
              <span className={`absolute -bottom-0.5 left-0 h-0.5 bg-brand transition-all duration-300 ${cur === n.to ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
          ))}
          <Link to="/contact" className="bg-brand px-6 py-3 text-sm font-extrabold text-navy transition-colors hover:bg-navy hover:text-white">Get a Quote</Link>
        </nav>
        <button className="p-2 text-navy lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}><Icon n={open ? "close" : "menu"} className="size-7" /></button>
      </Container>
      <div className={`grid overflow-hidden border-t border-navy/10 bg-white transition-all duration-300 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-transparent"}`}>
        <div className="min-h-0">
          <div className="flex flex-col px-5 py-4">
            {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className={`border-b border-navy/5 py-3.5 font-bold ${cur === n.to ? "text-brand" : "text-navy"}`}>{n.label}</Link>)}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 bg-brand py-4 text-center font-extrabold text-navy">Get a Quote</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { site, groups } = useSiteData();
  const h = "mb-5 text-xs font-bold tracking-[0.2em] text-brand uppercase";
  const l = "block py-1.5 text-white/70 transition-colors hover:text-brand";
  const waBase = safeHref(site.whatsapp, ["https:"]);
  const waUrl = waBase === "#" ? "#" : `${waBase}?text=${encodeURIComponent(WA_DEFAULT_TEXT)}`;
  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">{site.footerBlurb}</p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="mt-6 inline-grid size-11 place-items-center bg-[#25D366] text-white transition-colors hover:bg-white hover:text-navy"><Icon n="wa" className="size-6" /></a>
        </div>
        <div><h4 className={h}>Quick Links</h4>{NAV.map((n) => <Link key={n.to} to={n.to} className={l}>{n.label}</Link>)}</div>
        <div><h4 className={h}>Services</h4>{groups.map((g) => <Link key={g.id} to={`/services/${g.id}`} className={l}>{g.title}</Link>)}</div>
        <div>
          <h4 className={h}>Contact</h4>
          <a href={safeHref(site.tel, ["tel:"])} className="block py-1.5 text-lg font-bold transition-colors hover:text-brand">{site.phone}</a>
          <p className="mt-3 text-white/70">
            {site.addressLines.map((line, idx) => (
              <span key={idx}>{line}{idx < site.addressLines.length - 1 && <br />}</span>
            ))}
          </p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col justify-between gap-2 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-semibold tracking-widest text-brand uppercase">{site.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}
