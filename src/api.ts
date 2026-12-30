import type { EnquiryPayload, EnquiryRecord, Machine, ServiceGroup, SiteInfo, Work } from "./data";

export type BootstrapPayload = {
  site: SiteInfo | null;
  services: ServiceGroup[];
  works: Work[];
  machinery: Machine[];
};

export type AdminStats = {
  totalEnquiries: number;
  newEnquiries: number;
  totalWorks: number;
  totalMachines: number;
  totalGroups: number;
};

function resolveApiBase(): string {
  const raw = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
  if (!raw) return "/api";
  if (raw.startsWith("/")) return raw.endsWith("/api") ? raw : `${raw}/api`;
  try {
    const u = new URL(raw);
    if (u.protocol === "http:" || u.protocol === "https:") {
      const base = u.href.replace(/\/+$/, "");
      return base.endsWith("/api") ? base : `${base}/api`;
    }
  } catch {
    // Fall through to safe same-origin proxy path
  }
  return "/api";
}

const API_BASE = resolveApiBase();
const REQUEST_TIMEOUT_MS = 12000;

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers,
      signal: controller.signal,
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.error || `Request failed (${res.status})`);
    }
    return data as T;
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("Request timed out. Please check that the local server is running.");
    }
    throw err;
  } finally {
    window.clearTimeout(timer);
  }
}

export const api = {
  bootstrap: () => request<BootstrapPayload>("/bootstrap"),
  submitEnquiry: (payload: EnquiryPayload) =>
    request<{ id: string; reference: string; createdAt: string }>("/enquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  admin: {
    login: (email: string, password: string) =>
      request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
        "/admin/login",
        { method: "POST", body: JSON.stringify({ email, password }) }
      ),
    stats: (token: string) => request<AdminStats>("/admin/stats", {}, token),
    getEnquiries: (token: string, status?: string) =>
      request<EnquiryRecord[]>(
        `/admin/enquiries${status && status !== "all" ? `?status=${encodeURIComponent(status)}` : ""}`,
        {},
        token
      ),
    updateEnquiry: (token: string, id: string, patch: { status?: EnquiryRecord["status"]; notes?: string }) =>
      request<EnquiryRecord>(
        `/admin/enquiries/${encodeURIComponent(id)}`,
        { method: "PATCH", body: JSON.stringify(patch) },
        token
      ),
    deleteEnquiry: (token: string, id: string) =>
      request<{ deleted: boolean }>(`/admin/enquiries/${encodeURIComponent(id)}`, { method: "DELETE" }, token),
    createWork: (token: string, payload: Omit<Work, "_id">) =>
      request<Work>("/admin/works", { method: "POST", body: JSON.stringify(payload) }, token),
    deleteWork: (token: string, id: string) =>
      request<{ deleted: boolean }>(`/admin/works/${encodeURIComponent(id)}`, { method: "DELETE" }, token),
    createMachine: (token: string, payload: Omit<Machine, "_id">) =>
      request<Machine>("/admin/machinery", { method: "POST", body: JSON.stringify(payload) }, token),
    deleteMachine: (token: string, id: string) =>
      request<{ deleted: boolean }>(`/admin/machinery/${encodeURIComponent(id)}`, { method: "DELETE" }, token),
  },
};
