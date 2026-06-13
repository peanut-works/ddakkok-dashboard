const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) ?? "";
const TOKEN_KEY = "ddakkok_token";

async function ensureToken(): Promise<string | null> {
  let token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    try {
      const res = await fetch(`${API_BASE}/api/auth/demo`, { method: "POST" });
      if (res.ok) {
        const data = await res.json() as { access_token: string };
        token = data.access_token;
        localStorage.setItem(TOKEN_KEY, token);
      }
    } catch {
      // no-op
    }
  }
  return token;
}

function authHeaders(token: string | null): HeadersInit {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const token = await ensureToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...authHeaders(token), ...(options?.headers ?? {}) },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export interface UserContext {
  id: number;
  name: string;
  email: string;
  role: string;
  facility: { id: number; name: string; facility_type: string };
  classroom: { id: number; name: string; age_group: string | null } | null;
}

export interface RecallAlertResponse {
  id: number;
  product_name: string;
  manufacturer: string;
  category: string;
  reason: string;
  recall_date: string;
  action_guide: string;
  severity: string;
  is_new: boolean;
}

export interface ExpiryAlertResponse {
  product_id: number;
  product_name: string;
  expiry_date: string;
  alert_type: string;
  message: string;
  severity: string;
}

export interface AttentionChildResponse {
  child_id: number;
  child_name: string;
  status: string;
  status_label: string;
}

export interface AttentionProductResponse {
  check_id: number;
  product_id: number;
  product_name: string;
  overall_status: string;
  status_label: string;
  summary: string;
  children: AttentionChildResponse[];
}

export interface DashboardSummaryResponse {
  recall_alerts: RecallAlertResponse[];
  expiry_alerts: ExpiryAlertResponse[];
  attention_products: AttentionProductResponse[];
}

export interface SafetyCheckChild {
  child_id: number;
  child_name: string;
  status: string;
  status_label: string;
}

export interface SafetyCheckListItemResponse {
  id: number;
  product: { id: number; name: string; category: string };
  classroom_id: number;
  overall_status: string;
  pass_count: number;
  warn_count: number;
  fail_count: number;
  expired_count: number;
  unknown_count: number;
  total_count: number;
  children: SafetyCheckChild[];
  created_at: string;
}

export interface ChildListItemResponse {
  id: number;
  facility_id: number;
  classroom_id: number;
  name: string;
  birth_date: string | null;
  gender: string | null;
  memo: string | null;
  is_active: boolean;
}

export interface ClassroomResponse {
  id: number;
  facility_id: number;
  name: string;
  age_group: string | null;
}

export const api = {
  getMe: () => apiFetch<UserContext>("/api/auth/me"),
  getDashboardSummary: (classroomId?: number) =>
    apiFetch<DashboardSummaryResponse>(
      classroomId
        ? `/api/dashboard/summary?classroom_id=${classroomId}`
        : "/api/dashboard/summary"
    ),
  getSafetyChecks: (classroomId?: number, limit = 10) =>
    apiFetch<SafetyCheckListItemResponse[]>(
      `/api/safety-checks?limit=${limit}${classroomId != null ? `&classroom_id=${classroomId}` : ""}`
    ),
  getClassrooms: () => apiFetch<ClassroomResponse[]>("/api/classrooms"),
  getChildren: (classroomId: number) =>
    apiFetch<ChildListItemResponse[]>(`/api/classrooms/${classroomId}/children`),
};
