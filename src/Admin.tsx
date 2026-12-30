import { useCallback, useEffect, useState, type FormEvent } from "react";
import { api, type AdminStats } from "./api";
import { IMAGE_KEYS, img, type EnquiryRecord } from "./data";
import { useSiteData } from "./context";
import { Btn, Container, Eyebrow } from "./ui";

const TOKEN_KEY = "signature_sign_admin_token";
const STATUS_OPTIONS: EnquiryRecord["status"][] = ["new", "contacted", "quoted", "completed", "archived"];
const STATUS_COLORS: Record<EnquiryRecord["status"], string> = {
  new: "bg-brand text-navy",
  contacted: "bg-sky-100 text-sky-900",
  quoted: "bg-amber-100 text-amber-900",
  completed: "bg-emerald-100 text-emerald-900",
  archived: "bg-zinc-200 text-zinc-700",
};

type Tab = "enquiries" | "works" | "machinery";

export function Admin() {
  const { works, machinery, refresh: refreshSite } = useSiteData();
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_KEY) || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authErr, setAuthErr] = useState("");
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<Tab>("enquiries");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [dataErr, setDataErr] = useState("");

  // New work form
  const [workTitle, setWorkTitle] = useState("");
  const [workImage, setWorkImage] = useState("hero");
  const [workTags, setWorkTags] = useState("Signage, LED Letters");

  // New machine form
  const [mName, setMName] = useState("");
  const [mType, setMType] = useState("");
  const [mImage, setMImage] = useState("print");
  const [mDesc, setMDesc] = useState("");

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
    setEnquiries([]);
    setStats(null);
  }, []);

  const loadDashboard = useCallback(
    async (activeToken: string, filter: string) => {
      setDataErr("");
      try {
        const [st, enq] = await Promise.all([
          api.admin.stats(activeToken),
          api.admin.getEnquiries(activeToken, filter),
        ]);
        setStats(st);
        setEnquiries(enq);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to load admin data";
        if (/401|expired|invalid|authentication/i.test(msg)) {
          logout();
          setAuthErr("Your session expired. Please sign in again.");
          return;
        }
        setDataErr(msg);
      }
    },
    [logout]
  );

  useEffect(() => {
    if (token) void loadDashboard(token, statusFilter);
  }, [token, statusFilter, loadDashboard]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthErr("");
    try {
      const res = await api.admin.login(email, password);
      sessionStorage.setItem(TOKEN_KEY, res.token);
      setToken(res.token);
      setPassword("");
    } catch (err) {
      setAuthErr(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: EnquiryRecord["status"]) => {
    try {
      const updated = await api.admin.updateEnquiry(token, id, { status });
      setEnquiries((prev) => prev.map((e) => (e._id === id ? updated : e)));
      const st = await api.admin.stats(token);
      setStats(st);
    } catch (err) {
      setDataErr(err instanceof Error ? err.message : "Could not update status");
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    try {
      await api.admin.deleteEnquiry(token, id);
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
      const st = await api.admin.stats(token);
      setStats(st);
    } catch (err) {
      setDataErr(err instanceof Error ? err.message : "Could not delete enquiry");
    }
  };

  const handleAddWork = async (e: FormEvent) => {
    e.preventDefault();
    setDataErr("");
    try {
      await api.admin.createWork(token, {
        title: workTitle.trim(),
        image: workImage.trim(),
        tags: workTags.split(",").map((t) => t.trim()).filter(Boolean),
        order: works.length,
      });
      setWorkTitle("");
      await Promise.all([refreshSite(), loadDashboard(token, statusFilter)]);
    } catch (err) {
      setDataErr(err instanceof Error ? err.message : "Could not create work item");
    }
  };

  const handleDeleteWork = async (id?: string) => {
    if (!id) return;
    try {
      await api.admin.deleteWork(token, id);
      await Promise.all([refreshSite(), loadDashboard(token, statusFilter)]);
    } catch (err) {
      setDataErr(err instanceof Error ? err.message : "Could not delete work item");
    }
  };

  const handleAddMachine = async (e: FormEvent) => {
    e.preventDefault();
    setDataErr("");
    try {
      await api.admin.createMachine(token, {
        name: mName.trim(),
        type: mType.trim(),
        image: mImage.trim(),
        description: mDesc.trim(),
        order: machinery.length,
      });
      setMName("");
      setMType("");
      setMDesc("");
      await Promise.all([refreshSite(), loadDashboard(token, statusFilter)]);
    } catch (err) {
      setDataErr(err instanceof Error ? err.message : "Could not create machine");
    }
  };

  const handleDeleteMachine = async (id?: string) => {
    if (!id) return;
    try {
      await api.admin.deleteMachine(token, id);
      await Promise.all([refreshSite(), loadDashboard(token, statusFilter)]);
    } catch (err) {
      setDataErr(err instanceof Error ? err.message : "Could not delete machine");
    }
  };

  const inputCls = "w-full border-b-2 border-navy/15 bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-brand";
  const labelCls = "block text-xs font-bold tracking-[0.18em] text-navy uppercase";

  if (!token) {
    return (
      <section className="min-h-[calc(100vh-5rem)] bg-mist pt-36 pb-24">
        <Container className="max-w-lg">
          <div className="bg-white p-8 shadow-[0_30px_60px_-30px_rgba(16,29,54,.25)] md:p-10">
            <Eyebrow>Admin Portal</Eyebrow>
            <h1 className="h-display text-3xl text-navy">Sign In</h1>
            <p className="mt-3 text-sm text-char/75">
              Manage quote enquiries, portfolio works, and machinery stored in MongoDB.
            </p>
            {authErr && (
              <p role="alert" className="mt-5 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
                {authErr}
              </p>
            )}
            <form onSubmit={handleLogin} className="mt-7 space-y-6">
              <label className={labelCls}>
                Email
                <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-1 normal-case`} />
              </label>
              <label className={labelCls}>
                Password
                <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputCls} mt-1 normal-case`} />
              </label>
              <Btn type="submit" disabled={loading} className="w-full">
                {loading ? "Signing in..." : "Sign In"}
              </Btn>
            </form>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-mist pt-32 pb-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Admin Portal</Eyebrow>
            <h1 className="h-display text-3xl text-navy md:text-5xl">Dashboard</h1>
          </div>
          <div className="flex gap-3">
            <Btn variant="ghost" onClick={() => void loadDashboard(token, statusFilter)}>Refresh</Btn>
            <Btn variant="navy" onClick={logout}>Sign Out</Btn>
          </div>
        </div>

        {stats && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Total Enquiries", stats.totalEnquiries],
              ["New Enquiries", stats.newEnquiries],
              ["Portfolio Works", stats.totalWorks],
              ["Machines", stats.totalMachines],
            ].map(([label, val]) => (
              <div key={String(label)} className="bg-white p-6 shadow-sm">
                <p className="text-xs font-bold tracking-[0.18em] text-char/60 uppercase">{label}</p>
                <p className="h-display mt-3 text-4xl text-navy">{val}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-2 border-b border-navy/10 pb-4">
          {(["enquiries", "works", "machinery"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition-colors ${tab === t ? "bg-navy text-white" : "bg-white text-navy hover:bg-brand"}`}
            >
              {t}
            </button>
          ))}
        </div>

        {dataErr && (
          <p role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            {dataErr}
          </p>
        )}

        {tab === "enquiries" && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap gap-2">
              {["all", ...STATUS_OPTIONS].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-4 py-1.5 text-xs font-bold tracking-wider uppercase ${statusFilter === s ? "bg-brand text-navy" : "bg-white text-char hover:bg-navy hover:text-white"}`}
                >
                  {s}
                </button>
              ))}
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white p-10 text-center text-sm text-char/70">No enquiries found for this filter.</div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((e) => (
                  <div key={e._id} className="bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className={`px-2.5 py-1 text-[10px] font-extrabold tracking-widest uppercase ${STATUS_COLORS[e.status]}`}>
                            {e.status}
                          </span>
                          <span className="text-xs font-bold tracking-wider text-char/60 uppercase">{e.reference}</span>
                          <span className="text-xs text-char/50">{new Date(e.createdAt).toLocaleString()}</span>
                        </div>
                        <h3 className="mt-3 text-xl font-extrabold text-navy">{e.name}</h3>
                        <p className="mt-1 text-sm font-semibold text-navy/80">
                          {e.service} · <a href={`tel:${e.phone}`} className="underline hover:text-brand">{e.phone}</a>
                          {e.email && <> · {e.email}</>}
                        </p>
                        {e.msg && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-char/80">{e.msg}</p>}
                      </div>
                      <div className="flex items-center gap-3">
                        <select
                          aria-label={`Status for ${e.name}`}
                          value={e.status}
                          onChange={(ev) => void handleStatusChange(e._id, ev.target.value as EnquiryRecord["status"])}
                          className="border border-navy/20 bg-white px-3 py-2 text-xs font-bold tracking-wider text-navy uppercase"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => void handleDeleteEnquiry(e._id)}
                          className="border border-red-200 px-3 py-2 text-xs font-bold tracking-wider text-red-700 uppercase hover:bg-red-600 hover:text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "works" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
            <form onSubmit={handleAddWork} className="h-fit space-y-5 bg-white p-6 shadow-sm">
              <h2 className="h-display text-xl text-navy">Add Work Item</h2>
              <label className={labelCls}>Title<input required value={workTitle} onChange={(e) => setWorkTitle(e.target.value)} className={`${inputCls} mt-1 normal-case`} /></label>
              <label className={labelCls}>Image key or URL
                <input required list="signature-sign-images" value={workImage} onChange={(e) => setWorkImage(e.target.value)} className={`${inputCls} mt-1 normal-case`} placeholder="hero, boardroom, reception, or https://..." />
              </label>
              <datalist id="signature-sign-images">
                {IMAGE_KEYS.map((k) => <option key={k.key} value={k.key}>{k.label}</option>)}
              </datalist>
              <label className={labelCls}>Tags (comma separated)<input required value={workTags} onChange={(e) => setWorkTags(e.target.value)} className={`${inputCls} mt-1 normal-case`} /></label>
              <Btn type="submit" className="w-full">Add Work</Btn>
            </form>
            <div className="grid gap-4 sm:grid-cols-2">
              {works.map((w) => (
                <div key={w._id ?? w.title} className="flex flex-col bg-white shadow-sm">
                  <img src={img(w.image)} alt={w.title} className="aspect-[16/10] w-full object-cover" />
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-bold text-navy">{w.title}</p>
                      <p className="mt-1 text-xs text-char/60">{w.tags.join(", ")}</p>
                    </div>
                    {w._id && (
                      <button
                        onClick={() => void handleDeleteWork(w._id)}
                        className="mt-4 w-fit border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 uppercase hover:bg-red-600 hover:text-white"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "machinery" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
            <form onSubmit={handleAddMachine} className="h-fit space-y-5 bg-white p-6 shadow-sm">
              <h2 className="h-display text-xl text-navy">Add Machine</h2>
              <label className={labelCls}>Model name<input required value={mName} onChange={(e) => setMName(e.target.value)} className={`${inputCls} mt-1 normal-case`} /></label>
              <label className={labelCls}>Machine type<input required value={mType} onChange={(e) => setMType(e.target.value)} className={`${inputCls} mt-1 normal-case`} /></label>
              <label className={labelCls}>Image key or URL
                <input required list="signature-sign-images" value={mImage} onChange={(e) => setMImage(e.target.value)} className={`${inputCls} mt-1 normal-case`} placeholder="print, boardroom, reception, or https://..." />
              </label>
              <label className={labelCls}>Description<textarea required rows={3} value={mDesc} onChange={(e) => setMDesc(e.target.value)} className={`${inputCls} mt-1 normal-case`} /></label>
              <Btn type="submit" className="w-full">Add Machine</Btn>
            </form>
            <div className="space-y-4">
              {machinery.map((m) => (
                <div key={m._id ?? m.name} className="flex flex-col gap-4 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                  <img src={img(m.image)} alt={m.name} className="h-24 w-36 shrink-0 object-cover" />
                  <div className="flex-1">
                    <p className="text-xs font-bold tracking-widest text-brand uppercase">{m.type}</p>
                    <h3 className="h-display text-2xl text-navy">{m.name}</h3>
                    <p className="mt-1 text-sm text-char/75">{m.description}</p>
                  </div>
                  {m._id && (
                    <button
                      onClick={() => void handleDeleteMachine(m._id)}
                      className="h-fit border border-red-200 px-3 py-2 text-xs font-bold text-red-700 uppercase hover:bg-red-600 hover:text-white"
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
