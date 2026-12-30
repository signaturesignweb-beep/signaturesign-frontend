import { useEffect, useRef, useState, type FormEvent } from "react";
import { Btn, Container, CTA, Eyebrow, Gallery, Icon, Link, PageHero, Reveal } from "./ui";
import { img, safeHref } from "./data";
import { useSiteData } from "./context";
import { api } from "./api";

const ICONS: Record<string, string> = { led: "bulb", channel: "bend", board: "board", laser: "cut", flex: "print", eco: "print", a3: "print", adv: "mega", mkt: "mega", promo: "mega", pub: "mega" };

const Heading = ({ eyebrow, children, light = false }: { eyebrow: string; children: React.ReactNode; light?: boolean }) => (
  <Reveal className="mb-14 max-w-3xl">
    <Eyebrow light={light}>{eyebrow}</Eyebrow>
    <h2 className={`h-display text-3xl md:text-5xl ${light ? "text-white" : "text-navy"}`}>{children}</h2>
  </Reveal>
);

/* ================= HOME ================= */
export function Home() {
  const { groups, works } = useSiteData();
  const heroImg = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const f = () => { if (heroImg.current) heroImg.current.style.translate = `0 ${Math.min(window.scrollY, 700) * 0.3}px`; };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const process = [
    ["Understand", "Identify the branding, signage, print or promotional requirement."],
    ["Plan", "Define the appropriate format, material, dimensions and production direction."],
    ["Prepare", "Develop and prepare artwork or production-ready specifications."],
    ["Produce", "Execute the approved work using appropriate printing, cutting or fabrication processes."],
    ["Finish", "Complete the project with attention to presentation and final output quality."],
  ];
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy pt-24">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <img ref={heroImg} src={img("hero")} alt="Illuminated 3D signage on a commercial building" className="kenburns size-full object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy/80 to-transparent" />
        <Container>
          <p className="text-up mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-brand uppercase"><span className="h-0.5 w-8 bg-brand" />Sign Board &amp; Printing Solution</p>
          <h1 className="h-display text-up max-w-4xl text-5xl text-white sm:text-6xl md:text-8xl" style={{ animationDelay: ".1s" }}>Your brand deserves to be <span className="text-brand">seen.</span></h1>
          <p className="text-up mt-8 max-w-xl text-lg text-white/80 md:text-xl" style={{ animationDelay: ".3s" }}>Complete signage, printing and fabrication solutions that transform business identities into powerful visual experiences.</p>
          <div className="text-up mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: ".5s" }}>
            <Btn to="/services">Explore Our Services</Btn>
            <Btn to="/contact" variant="outline">Get a Free Quote</Btn>
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="h-display text-3xl text-navy md:text-5xl">Visibility that builds recognition.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-char/80">Signature Sign is a professional provider of signage, printing, fabrication, advertising and promotional solutions, helping businesses present a stronger identity.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Custom signage solutions", "Advanced printing facilities", "Precision laser cutting", "Professional fabrication", "Advertising and brand promotion"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-semibold text-navy"><span className="grid size-6 place-items-center bg-brand text-navy"><Icon n="check" className="size-4" /></span>{t}</li>
              ))}
            </ul>
            <div className="mt-10"><Btn to="/about" variant="ghost">About Us</Btn></div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <img src={img("reception")} alt="Signature Sign studio reception" className="aspect-[4/5] w-full object-cover md:aspect-[5/4]" />
            <img src={img("boardroom")} alt="Signature Sign 3D logo wall" className="absolute -bottom-8 -left-4 hidden w-1/2 border-8 border-white object-cover shadow-2xl md:block" />
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <Container>
          <Heading eyebrow="What we do">Complete solutions, one team.</Heading>
          <div className="grid gap-6 lg:grid-cols-3">
            {groups.map((g, i) => (
              <Reveal key={g.id} delay={i * 120}>
                <Link to={`/services/${g.id}`} className="group block h-full bg-white shadow-sm transition-shadow duration-500 hover:shadow-2xl">
                  <div className="relative overflow-hidden">
                    <img src={img(g.image)} alt={g.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute bottom-0 left-0 grid size-14 place-items-center bg-brand text-navy"><Icon n={g.items[0]?.icon ?? ICONS[g.items[0]?.id] ?? "board"} className="size-7" /></span>
                  </div>
                  <div className="p-8">
                    <h3 className="h-display text-2xl text-navy">{g.title}</h3>
                    <ul className="mt-5 space-y-2 text-char/80">{g.items.map((s) => <li key={s.id} className="flex items-center gap-2"><span className="size-1.5 bg-brand" />{s.name}</li>)}</ul>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold tracking-wider text-navy uppercase transition-all group-hover:gap-4 group-hover:text-brand">Explore more <Icon n="arrow" className="size-4" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-24 text-white md:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <Eyebrow light>Why choose us</Eyebrow>
            <h2 className="h-display text-3xl md:text-5xl">From ideas to impact.</h2>
            <p className="mt-6 max-w-md text-white/70">Production, printing and fabrication under one roof, so your project stays consistent from concept to installation.</p>
          </Reveal>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {["Dedicated production capabilities", "Professional fabrication", "Precision-driven execution", "Integrated printing solutions", "End-to-end project handling"].map((t, i) => (
              <Reveal key={t} delay={i * 80}>
                <div className="group flex items-center gap-6 py-6 transition-colors hover:bg-white/5 md:px-4">
                  <span className="text-sm font-bold text-brand">0{i + 1}</span>
                  <span className="text-xl font-bold md:text-2xl">{t}</span>
                  <Icon n="arrow" className="ml-auto size-5 text-brand opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <Heading eyebrow="Our process">Five steps. One clear path.</Heading>
          <div className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            <div className="absolute top-6 right-0 left-0 hidden h-px bg-navy/15 md:block" />
            {process.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="relative">
                <span className="relative grid size-12 place-items-center bg-navy text-sm font-extrabold text-white">0{i + 1}<span className="absolute -right-1 -bottom-1 size-3 bg-brand" /></span>
                <h3 className="mt-6 text-lg font-extrabold tracking-wider text-navy uppercase">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-char/75">{d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white pb-24 md:pb-32">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Featured projects">Craft you can see.</Heading>
            <Btn to="/works" variant="ghost">View all works</Btn>
          </div>
          <Gallery filters={["Signage", "Printing", "Laser Cutting", "Fabrication", "Branding"]} items={works} />
        </Container>
      </section>
      <CTA />
    </>
  );
}

/* ================= ABOUT ================= */
export function About() {
  const rows = [
    ["Our capabilities", "Signage, fabrication and print under one roof.", "From 3D LED letters and aluminium channel bending to CO₂ laser cutting and large-format printing, Signature Sign covers the full range of work a brand needs to be seen.", "reception"],
    ["Our production environment", "Equipped for precision.", "Our Chemmad facility houses dedicated machinery for digital inkjet printing, letter bending and laser cutting, so most work is handled directly by our own team.", "print"],
    ["Our approach to quality", "Careful planning, careful execution.", "Every project moves from requirement to specification to production with attention to material, dimension and finish. We aim for results that look as good up close as they do from the road.", "boardroom"],
    ["Our commitment", "Stronger visibility for every brand.", "We work with businesses of every size to help them stand out, and we handle projects end to end so you deal with one team from first conversation to final output.", "outdoor"],
  ];
  return (
    <>
      <PageHero eyebrow="About us" title="We turn visual ideas into reality." text="Signature Sign is a signboard manufacturing, printing, laser cutting, fabrication and brand promotion company based in Chemmad, Malappuram, Kerala." image="studio" />
      <section className="py-24 md:py-32">
        <Container className="space-y-24 md:space-y-32">
          {rows.map(([e, h, p, im], i) => (
            <div key={e} className={`grid items-center gap-10 md:gap-20 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal><div className="overflow-hidden"><img src={img(im)} alt={e} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /></div></Reveal>
              <Reveal delay={120}>
                <Eyebrow>{e}</Eyebrow>
                <h2 className="h-display text-3xl text-navy md:text-4xl">{h}</h2>
                <p className="mt-6 text-lg leading-relaxed text-char/80">{p}</p>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>
      <section className="bg-mist py-20"><Container className="text-center"><Reveal><p className="h-display mx-auto max-w-4xl text-2xl text-navy md:text-4xl">Your brand. Our craft. <span className="text-brand">Greater visibility.</span></p></Reveal></Container></section>
      <CTA />
    </>
  );
}

/* ================= SERVICES ================= */
export function Services({ section }: { section?: string }) {
  const { groups } = useSiteData();
  useEffect(() => {
    if (!section) return;
    const t = setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
    return () => clearTimeout(t);
  }, [section]);
  return (
    <>
      <PageHero eyebrow="Services" title="Everything your brand needs to be noticed." text="Signage, fabrication, printing and promotion, produced with precision." image="boardroom" />
      <div className="sticky top-16 z-30 border-b border-navy/10 bg-white/95 backdrop-blur md:top-20">
        <Container className="flex gap-6 overflow-x-auto py-4">
          {groups.map((g) => <a key={g.id} href={`#/services/${g.id}`} className="text-sm font-bold whitespace-nowrap text-navy hover:text-brand">{g.title}</a>)}
        </Container>
      </div>
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-32 py-20 md:py-28 ${gi % 2 ? "bg-mist" : ""}`}>
          <Container>
            <Heading eyebrow={`0${gi + 1}`}>{g.title}</Heading>
            <p className="-mt-8 mb-16 max-w-2xl text-lg text-char/80">{g.blurb}</p>
            <div className="space-y-20">
              {g.items.map((s, i) => (
                <article key={s.id} id={s.id} className={`grid scroll-mt-32 items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <Reveal><div className="overflow-hidden"><img src={img(s.image)} alt={s.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105" /></div></Reveal>
                  <Reveal delay={100}>
                    <span className="mb-4 grid size-12 place-items-center bg-navy text-brand"><Icon n={s.icon ?? ICONS[s.id] ?? "board"} className="size-6" /></span>
                    <h3 className="h-display text-2xl text-navy md:text-3xl">{s.name}</h3>
                    <p className="mt-4 leading-relaxed text-char/80">{s.desc}</p>
                    <p className="mt-6 text-xs font-bold tracking-[0.2em] text-char/60 uppercase">Key applications</p>
                    <div className="mt-3 flex flex-wrap gap-2">{s.apps.map((a) => <span key={a} className="border border-navy/20 px-3 py-1.5 text-sm font-semibold text-navy">{a}</span>)}</div>
                    <div className="mt-8"><Btn to="/contact" variant="navy">Enquire Now</Btn></div>
                  </Reveal>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ))}
      <CTA />
    </>
  );
}

/* ================= WORKS ================= */
export function Works() {
  const { works } = useSiteData();
  return (
    <>
      <PageHero eyebrow="Our works" title="Signage, print and fabrication in focus." text="Browse by category to see the kinds of work we produce." image="reception" />
      <section className="py-20 md:py-28">
        <Container>
          <Gallery filters={["3D Signage", "LED Letters", "Sign Boards", "Laser Cutting", "Printing", "Commercial Branding", "Advertising"]} items={works} />
        </Container>
      </section>
      <CTA />
    </>
  );
}

/* ================= MACHINERY ================= */
export function Machinery() {
  const { machinery } = useSiteData();
  return (
    <>
      <PageHero eyebrow="Machinery & technology" title="Built on serious production capability." text="Dedicated equipment lets us keep printing, bending and cutting close to the work." image="print-station" />
      <section className="bg-navy py-24 text-white md:py-32">
        <Container className="space-y-24">
          {machinery.map((m, i) => (
            <Reveal key={m._id ?? m.name}>
              <div className={`grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative overflow-hidden"><img src={img(m.image)} alt={m.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /><span className="absolute top-0 left-0 bg-brand px-4 py-2 text-xs font-extrabold tracking-widest text-navy">0{i + 1}</span></div>
                <div>
                  <p className="text-xs font-bold tracking-[0.25em] text-brand uppercase">{m.type}</p>
                  <h2 className="h-display mt-3 text-4xl md:text-6xl">{m.name}</h2>
                  <p className="mt-6 text-lg leading-relaxed text-white/75">{m.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <p className="text-xs text-white/50">Studio imagery shown. Close-up equipment photographs can be updated anytime from the Admin Portal.</p>
        </Container>
      </section>
      <section className="py-24">
        <Container>
          <Heading eyebrow="Capabilities">What this means for your project.</Heading>
          <div className="grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {[["High-speed production", "print"], ["Precision printing technology", "board"], ["Customised fabrication", "bend"], ["Reliable industrial performance", "cut"]].map(([t, ic]) => (
              <div key={t} className="group bg-white p-8 transition-colors hover:bg-navy hover:text-white">
                <Icon n={ic} className="size-8 text-brand" />
                <h3 className="mt-6 text-lg font-extrabold uppercase">{t}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}

/* ================= CONTACT ================= */
export function Contact() {
  const { site, groups } = useSiteData();
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({ name: "", phone: "", email: "", service: "", msg: "" });
  const set = (k: string) => (e: { target: { value: string } }) => {
    setError("");
    setData({ ...data, [k]: e.target.value });
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const saved = await api.submitEnquiry(data);
      setSentRef(saved.reference);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  const waText = encodeURIComponent(
    `Hello Signature Sign, I'm ${data.name}.${sentRef ? ` Ref: ${sentRef}.` : ""} Service: ${data.service}. ${data.msg} (Phone: ${data.phone})`
  );
  const resetForm = () => {
    setSentRef(null);
    setError("");
    setData({ name: "", phone: "", email: "", service: "", msg: "" });
  };
  const f = "w-full border-b-2 border-navy/15 bg-transparent py-3 text-base outline-none transition-colors focus:border-brand";
  const lab = "block text-xs font-bold tracking-[0.18em] text-navy uppercase";
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's make your brand visible." text="Tell us about your project and we will get back to you." image="hero" />
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal className="space-y-8">
            <div><p className={lab}>Phone</p><a href={site.tel} className="mt-2 block text-3xl font-extrabold text-navy hover:text-brand">{site.phone}</a></div>
            <div><p className={lab}>Location</p><p className="mt-2 flex gap-3 text-lg"><Icon n="pin" className="mt-1 size-5 shrink-0 text-brand" /><span>{site.addressLines.map((line, idx) => <span key={idx}>{line}{idx < site.addressLines.length - 1 && <br />}</span>)}</span></p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Btn href={site.tel} variant="navy">Call Now</Btn>
              <a href={`${safeHref(site.whatsapp, ["https:"])}?text=${encodeURIComponent("Hello Signature Sign, I would like to enquire about a signage or printing project.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 bg-[#25D366] px-7 py-4 text-sm font-bold tracking-wider text-navy uppercase transition-colors hover:bg-navy hover:text-white"><Icon n="wa" className="size-5" />WhatsApp</a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="bg-mist p-6 shadow-[0_30px_60px_-30px_rgba(16,29,54,.3)] md:p-10">
              {sentRef ? (
                <div className="py-10 text-center">
                  <span className="mx-auto grid size-16 place-items-center bg-brand text-navy"><Icon n="check" className="size-8" /></span>
                  <h3 className="h-display mt-6 text-2xl text-navy">Enquiry ready</h3>
                  <p className="mt-3 text-char/80">Thank you, {data.name}. Send it straight to our team on WhatsApp for the fastest reply.</p>
                  <p className="mt-3 text-xs font-bold tracking-[0.18em] text-navy/70 uppercase">Reference: {sentRef}</p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Btn href={`${site.whatsapp}?text=${waText}`}>Send on WhatsApp</Btn><Btn variant="ghost" onClick={resetForm}>New enquiry</Btn></div>
                </div>
              ) : (
                <form onSubmit={submit} className="grid gap-7 sm:grid-cols-2">
                  <h3 className="h-display text-2xl text-navy sm:col-span-2">Send an enquiry</h3>
                  {error && (
                    <p role="alert" className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 sm:col-span-2">
                      {error}
                    </p>
                  )}
                  <label className={lab}>Name<input required value={data.name} onChange={set("name")} className={`${f} mt-1 normal-case`} /></label>
                  <label className={lab}>Phone number<input required type="tel" value={data.phone} onChange={set("phone")} className={`${f} mt-1 normal-case`} /></label>
                  <label className={lab}>Email<input type="email" value={data.email} onChange={set("email")} className={`${f} mt-1 normal-case`} /></label>
                  <label className={lab}>Service required
                    <select required value={data.service} onChange={set("service")} className={`${f} mt-1 normal-case`}>
                      <option value="">Select a service</option>
                      {groups.flatMap((g) => g.items).map((s) => <option key={s.id}>{s.name}</option>)}
                    </select>
                  </label>
                  <label className={`${lab} sm:col-span-2`}>Project description<textarea rows={4} value={data.msg} onChange={set("msg")} className={`${f} mt-1 normal-case`} /></label>
                  <div className="sm:col-span-2"><Btn type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Submit Enquiry"}</Btn></div>
                </form>
              )}
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="h-[420px] bg-mist">
        <iframe
          title="Signature Sign location"
          className="size-full border-0 grayscale transition hover:grayscale-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-popups"
          src={safeHref(site.mapEmbedUrl, ["https:"])}
        />
      </section>
    </>
  );
}
