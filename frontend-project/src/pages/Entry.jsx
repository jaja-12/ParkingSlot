import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Phone, UserRound, ParkingCircle } from 'lucide-react';
import api from '../api';
import GlassCard from '../components/ui/GlassCard';
import { useToast } from '../components/ui/ToastProvider';

const initialForm = { plateNumber: '', driverName: '', phoneNumber: '', slotNumber: '' };

const Entry = () => {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { pushToast } = useToast();

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoadingSlots(true);
      try {
        const res = await api.get('/slot');
        if (mounted) setSlots((res.data || []).filter((slot) => slot.slotStatus === 'Available'));
      } catch (err) {
        if (mounted) setError(err.response?.data?.error || 'Unable to load available slots.');
      } finally {
        if (mounted) setLoadingSlots(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/entry', form);
      pushToast({ type: 'success', title: 'Vehicle entry recorded', message: `${form.plateNumber} has been assigned to slot ${form.slotNumber}.` });
      navigate('/slots');
    } catch (err) {
      const message = err.response?.data?.error || 'Entry failed. Please review the details and try again.';
      setError(message);
      pushToast({ type: 'error', title: 'Entry failed', message });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = 'w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 px-4 py-3 text-slate-900 dark:text-white outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10';

  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Vehicle check-in</div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Record Vehicle Entry</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Capture driver details and assign an available parking slot.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <GlassCard className="xl:col-span-2 p-5 sm:p-6" hover={false}>
          {error ? (
            <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><Car className="h-4 w-4 text-indigo-500" /> Car plate number</span>
              <input
                type="text"
                className={`${fieldClass} uppercase font-mono`}
                value={form.plateNumber}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  if (/^[A-Z0-9 ]*$/.test(val)) setForm({ ...form, plateNumber: val });
                }}
                required
                placeholder="RAC 123 A"
              />
            </label>

            <label className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><UserRound className="h-4 w-4 text-indigo-500" /> Driver name</span>
              <input
                type="text"
                className={fieldClass}
                value={form.driverName}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^[a-zA-Z ]*$/.test(val)) setForm({ ...form, driverName: val });
                }}
                required
                placeholder="Driver full name"
              />
            </label>

            <label className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><Phone className="h-4 w-4 text-indigo-500" /> Phone number</span>
              <input
                type="text"
                className={fieldClass}
                value={form.phoneNumber}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^[0-9+ ]*$/.test(val)) setForm({ ...form, phoneNumber: val });
                }}
                required
                placeholder="+250 ..."
              />
            </label>

            <label className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><ParkingCircle className="h-4 w-4 text-indigo-500" /> Parking slot</span>
              <select
                className={fieldClass}
                value={form.slotNumber}
                onChange={(e) => setForm({ ...form, slotNumber: e.target.value })}
                required
              >
                <option value="">{loadingSlots ? 'Loading slots...' : 'Choose a slot'}</option>
                {slots.map((slot) => <option key={slot._id} value={slot.slotNumber}>{slot.slotNumber}</option>)}
              </select>
            </label>

            <div className="md:col-span-2 flex flex-col sm:flex-row sm:justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setForm(initialForm)}
                className="rounded-2xl border border-slate-200 dark:border-slate-700 px-5 py-3 text-sm font-semibold transition hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Clear
              </button>
              <button
                className="rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 disabled:opacity-60"
                disabled={submitting || loadingSlots}
              >
                {submitting ? 'Saving entry...' : 'Confirm entry'}
              </button>
            </div>
          </form>
        </GlassCard>

        <GlassCard className="p-5 sm:p-6 h-fit" hover={false}>
          <div className="text-sm font-bold text-slate-900 dark:text-white">Available slots</div>
          <div className="mt-3 text-4xl font-black text-emerald-600 dark:text-emerald-300">{loadingSlots ? '-' : slots.length}</div>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Only slots marked available by the backend can be selected for a new vehicle entry.</p>
        </GlassCard>
      </div>
    </div>
  );
};

export default Entry;
