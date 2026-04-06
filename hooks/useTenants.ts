"use client";

import { useCallback, useEffect, useState } from "react";
import { tenantApi } from "@/lib/api/tenants";
import type { Tenant, TenantCreate, TenantUpdate } from "@/lib/types";

export function useTenants() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTenants(await tenantApi.list());
    } catch (e) {
      setError(e instanceof Error ? e.message : "불러오기 실패");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const createTenant = async (body: TenantCreate) => {
    await tenantApi.create(body);
    await refresh();
  };

  const updateTenant = async (unit: string, body: TenantUpdate) => {
    await tenantApi.update(unit, body);
    await refresh();
  };

  const deleteTenant = async (unit: string) => {
    await tenantApi.delete(unit);
    await refresh();
  };

  return { tenants, loading, error, refresh, createTenant, updateTenant, deleteTenant };
}
