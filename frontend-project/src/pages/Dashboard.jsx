import React, { useEffect, useMemo, useState } from 'react';
import api from '../api';
import GlassCard from '../components/ui/GlassCard';
import { Skeleton, SkeletonLine } from '../components/ui/Skeleton';
import BadgeStatus from '../components/ui/BadgeStatus';

import { DollarSign, ParkingCircle, ShieldCheck, Sparkles } from 'lucide-react';

function formatRwf(n) {
  try {
    return Number(n).toLocaleString() + ' RWF';
  } catch {
    return '0 RWF';
  }
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [slots, setSlots] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const [slotRes, reportRes] = await Promise.all([
          api.get('/slot'),
          api.get('/reports/daily'),
        ]);
        if (!mounted) return;
        setSlots(slotRes.data || []);
        setReports(reportRes.data || []);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const available = slots.filter((s) => s.slotStatus === 'Available').length;
    const occupied = slots.filter((s) => s.slotStatus === 'Occupied').length;
    const reserved = slots.filter((s) => (s.slotStatus || '').toLowerCase() === 'reserved').length;

    const revenue = (reports || []).reduce((sum, r) => sum + Number(r.amountPaid || 0), 0);
    const todayEntries = reports?.length || 0;

    return { available, occupied, reserved, revenue, todayEntries };
  }, [slots, reports]);

  const recentActivity = useMemo(() => {
    // Use reports as recent activity placeholder
    return (reports || []).slice(0, 7).map((r) => ({
      plateNumber: r.plateNumber,
      entryTime: r.entryTime,
      exitTime: r.exitTime,
      duration: r.duration,
      amountPaid: r.amountPaid,
    }));
  }, [reports]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Premium Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Real-time slot utilization, revenue and recent activity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <GlassCard className="px-4 py-3">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Revenue today</div>
                <div className="font-bold text-slate-900 dark:text-slate-100">{loading ? <span className="opacity-60">—</span> : formatRwf(stats.revenue)}</div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Available slots</div>
              {loading ? <Skeleton className="h-9 w-28 mt-2" /> : <div className="text-3xl font-extrabold mt-2">{stats.available}</div>}
            </div>
            <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <ParkingCircle className="h-5 w-5 text-emerald-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <BadgeStatus status="Available" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Occupied slots</div>
              {loading ? <Skeleton className="h-9 w-28 mt-2" /> : <div className="text-3xl font-extrabold mt-2">{stats.occupied}</div>}
            </div>
            <div className="h-10 w-10 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-red-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <BadgeStatus status="Occupied" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Reserved</div>
              {loading ? <Skeleton className="h-9 w-28 mt-2" /> : <div className="text-3xl font-extrabold mt-2">{stats.reserved}</div>}
            </div>
            <div className="h-10 w-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-amber-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <BadgeStatus status="Reserved" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Payments received</div>
              {loading ? <Skeleton className="h-9 w-28 mt-2" /> : <div className="text-3xl font-extrabold mt-2">{stats.todayEntries}</div>}
            </div>
            <div className="h-10 w-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-indigo-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Total</div>
            <div className="font-bold text-slate-900 dark:text-slate-100">{loading ? '—' : formatRwf(stats.revenue)}</div>
          </div>
        </GlassCard>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        <GlassCard className="xl:col-span-3 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold">Revenue overview</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Premium charts placeholder (wire to backend later)</div>
            </div>
            <div className="text-xs font-semibold text-indigo-600 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
              Today
            </div>
          </div>

          <div className="mt-5">
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-40 w-full" />
                <div className="grid grid-cols-3 gap-3">
                  <Skeleton className="h-20" />
                  <Skeleton className="h-20" />
                  <Skeleton className="h-20" />
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Total revenue</div>
                    <div className="text-3xl font-black">{formatRwf(stats.revenue)}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">+12.4% vs yesterday (sample)</div>
                  </div>
                  <div className="flex-1">
                    <div className="h-36 w-full rounded-2xl bg-white/40 dark:bg-slate-900/30 border border-white/30 dark:border-slate-800/60" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/30 p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Peak hour</div>
                    <div className="font-bold mt-1">14:00</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/30 p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Avg duration</div>
                    <div className="font-bold mt-1">2.1 hrs</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/30 p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Utilization</div>
                    <div className="font-bold mt-1">{slots.length ? Math.round((stats.occupied / slots.length) * 100) : 0}%</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold">Parking status</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Occupied vs available</div>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {loading ? (
              <div className="space-y-3">
                <SkeletonLine className="w-full" />
                <SkeletonLine className="w-5/6" />
                <SkeletonLine className="w-4/6" />
              </div>
            ) : (
              <div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold">Available</div>
                    <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{stats.available}</div>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${slots.length ? (stats.available / slots.length) * 100 : 0}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold">Occupied</div>
                    <div className="text-sm font-bold text-red-700 dark:text-red-300">{stats.occupied}</div>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-red-500"
                      style={{ width: `${slots.length ? (stats.occupied / slots.length) * 100 : 0}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold">Reserved</div>
                    <div className="text-sm font-bold text-amber-700 dark:text-amber-300">{stats.reserved}</div>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-500"
                      style={{ width: `${slots.length ? (stats.reserved / slots.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Recent activity */}
      <GlassCard className="p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="text-sm font-bold">Recent activity</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Latest parking payments</div>
          </div>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Search & filters available on Reports</div>
        </div>

        <div className="mt-5 overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
              <tr className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 text-left">Plate</th>
                <th className="px-4 py-3 text-left">Entry</th>
                <th className="px-4 py-3 text-left">Exit</th>
                <th className="px-4 py-3 text-left">Duration</th>
                <th className="px-4 py-3 text-left">Amount</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="px-4 py-4"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-4 py-4"><Skeleton className="h-4 w-28" /></td>
                    <td className="px-4 py-4"><Skeleton className="h-4 w-28" /></td>
                    <td className="px-4 py-4"><Skeleton className="h-4 w-16" /></td>
                    <td className="px-4 py-4"><Skeleton className="h-4 w-24" /></td>
                  </tr>
                ))
              ) : recentActivity.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-14 text-center text-slate-500">No activity yet.</td>
                </tr>
              ) : (
                recentActivity.map((a, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-slate-100 dark:border-slate-800 ${idx % 2 === 0 ? 'bg-white/50 dark:bg-slate-800/20' : 'bg-white/20 dark:bg-slate-800/10'} hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 transition-colors`}
                  >
                    <td className="px-4 py-4 font-semibold">{a.plateNumber}</td>
                    <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{new Date(a.entryTime).toLocaleTimeString()}</td>
                    <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{new Date(a.exitTime).toLocaleTimeString()}</td>
                    <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{a.duration} Hrs</td>
                    <td className="px-4 py-4 font-bold text-indigo-700 dark:text-indigo-300">{Number(a.amountPaid).toLocaleString()} RWF</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
