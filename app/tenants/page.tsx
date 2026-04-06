"use client";

import { useState } from "react";
import { useTenants } from "@/hooks/useTenants";
import TenantTable from "@/components/tenants/TenantTable";
import TenantModal from "@/components/tenants/TenantModal";
import DeleteConfirmModal from "@/components/tenants/DeleteConfirmModal";
import type { Tenant, TenantCreate } from "@/lib/types";

export default function TenantsPage() {
  const { tenants, loading, error, createTenant, updateTenant, deleteTenant } = useTenants();

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget]   = useState<Tenant | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Tenant | null>(null);

  if (loading) return <div className="text-sm text-gray-400 mt-10 text-center">불러오는 중...</div>;
  if (error)   return <div className="text-sm text-red-500 mt-10 text-center">{error}</div>;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">세입자 관리</h1>
          <p className="text-sm text-gray-500 mt-1">총 {tenants.length}명</p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
        >
          + 세입자 추가
        </button>
      </div>

      <TenantTable
        tenants={tenants}
        onEdit={(t) => setEditTarget(t)}
        onDelete={(t) => setDeleteTarget(t)}
      />

      {createOpen && (
        <TenantModal
          mode="create"
          onSubmit={(data) => createTenant(data as TenantCreate)}
          onClose={() => setCreateOpen(false)}
        />
      )}

      {editTarget && (
        <TenantModal
          mode="edit"
          initialData={editTarget}
          onSubmit={(data) => updateTenant(editTarget.unit, data)}
          onClose={() => setEditTarget(null)}
        />
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          tenant={deleteTarget}
          onConfirm={() => deleteTenant(deleteTarget.unit)}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
