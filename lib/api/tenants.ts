import { apiFetch } from "./client";
import type { Tenant, TenantCreate, TenantUpdate } from "../types";

export const tenantApi = {
  list: () =>
    apiFetch<Tenant[]>("/api/v1/tenants"),

  create: (body: TenantCreate) =>
    apiFetch<Tenant>("/api/v1/tenants", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  update: (unit: string, body: TenantUpdate) =>
    apiFetch<Tenant>(`/api/v1/tenants/${encodeURIComponent(unit)}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: (unit: string) =>
    apiFetch<void>(`/api/v1/tenants/${encodeURIComponent(unit)}`, {
      method: "DELETE",
    }),
};
