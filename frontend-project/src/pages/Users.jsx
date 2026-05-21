import React, { useMemo, useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import DataTable from '../components/ui/DataTable';

export default function Users() {
  // Placeholder dataset (no backend route observed in current codebase)
  const [rows] = useState([
    { _id: '1', name: 'Admin', role: 'Administrator', email: 'admin@smartpark.com', status: 'Active' },
    { _id: '2', name: 'Operator A', role: 'Operator', email: 'operator.a@smartpark.com', status: 'Active' },
    { _id: '3', name: 'Operator B', role: 'Operator', email: 'operator.b@smartpark.com', status: 'Suspended' },
  ]);

  const columns = useMemo(
    () => [
      { key: 'name', title: 'User', sortable: true },
      { key: 'role', title: 'Role', sortable: true },
      { key: 'email', title: 'Email', sortable: true },
      { key: 'status', title: 'Status', sortable: true },
      {
        key: 'actions',
        title: 'Actions',
        sortable: false,
        render: () => (
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800 text-sm font-semibold">Edit</button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-bold">Users</div>
          <div className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage access, roles and permissions.</div>
        </div>
        <button className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold shadow-md hover:shadow-lg transition">
          Invite user
        </button>
      </div>

      <GlassCard className="p-5">
        <DataTable columns={columns} rows={rows} />
      </GlassCard>
    </div>
  );
}

