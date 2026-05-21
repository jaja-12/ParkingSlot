import { useEffect, useMemo, useState } from 'react';
import { ParkingCircle, RefreshCw } from 'lucide-react';
import api from '../api';
import BadgeStatus from '../components/ui/BadgeStatus';
import GlassCard from '../components/ui/GlassCard';
import { Skeleton } from '../components/ui/Skeleton';

const ParkingSlots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSlots = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/slot');
      setSlots(res.data || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load parking slots.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get('/slot');
        if (mounted) setSlots(res.data || []);
      } catch (err) {
        if (mounted) setError(err.response?.data?.error || 'Unable to load parking slots.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const summary = useMemo(() => {
    const available = slots.filter((slot) => slot.slotStatus === 'Available').length;
    const occupied = slots.filter((slot) => slot.slotStatus === 'Occupied').length;
    return { available, occupied, total: slots.length };
  }, [slots]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Parking overview</div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Parking Slots</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Monitor live slot availability and occupancy across the parking area.</p>
        </div>

        <button
          onClick={fetchSlots}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          ['Total slots', summary.total, 'border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'],
          ['Available', summary.available, 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'],
          ['Occupied', summary.occupied, 'border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-300'],
        ].map(([label, value, tone]) => (
          <GlassCard key={label} className="p-5" hover={false}>
            <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
            <div className={`mt-3 inline-flex rounded-2xl border px-4 py-2 text-2xl font-black ${tone}`}>
              {loading ? '-' : value}
            </div>
          </GlassCard>
        ))}
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {loading
          ? Array.from({ length: 10 }).map((_, index) => <Skeleton key={index} className="h-36 rounded-2xl" />)
          : slots.map((slot) => {
              const available = slot.slotStatus === 'Available';
              return (
                <GlassCard
                  key={slot._id}
                  className={`p-5 border ${available ? 'border-emerald-500/20' : 'border-red-500/20'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">Slot</div>
                      <div className="mt-1 text-2xl font-black text-slate-950 dark:text-white">{slot.slotNumber}</div>
                    </div>
                    <div className={`rounded-2xl p-3 ${available ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
                      <ParkingCircle className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-6">
                    <BadgeStatus status={slot.slotStatus} />
                  </div>
                </GlassCard>
              );
            })}
      </div>

      {!loading && slots.length === 0 ? (
        <GlassCard className="p-10 text-center" hover={false}>
          <div className="font-semibold text-slate-900 dark:text-white">No slots found</div>
          <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">Parking slots will appear here after they are created in the backend.</div>
        </GlassCard>
      ) : null}
    </div>
  );
};

export default ParkingSlots;
