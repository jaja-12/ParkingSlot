import { useEffect, useState } from 'react';
import { Calculator, CreditCard, ParkingCircle, ReceiptText } from 'lucide-react';
import api from '../api';
import GlassCard from '../components/ui/GlassCard';
import BadgeStatus from '../components/ui/BadgeStatus';
import { useToast } from '../components/ui/ToastProvider';

const Exit = () => {
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [preview, setPreview] = useState(null);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const { pushToast } = useToast();

  const loadOccupiedSlots = async () => {
    setLoadingSlots(true);
    try {
      const res = await api.get('/slot');
      setSlots((res.data || []).filter((slot) => slot.slotStatus === 'Occupied'));
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load occupied slots.');
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get('/slot');
        if (mounted) setSlots((res.data || []).filter((slot) => slot.slotStatus === 'Occupied'));
      } catch (err) {
        if (mounted) setError(err.response?.data?.error || 'Unable to load occupied slots.');
      } finally {
        if (mounted) setLoadingSlots(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handlePreview = async () => {
    if (!selectedSlot) {
      setError('Select an occupied slot before calculating the invoice.');
      return;
    }
    setError('');
    setCalculating(true);
    try {
      const res = await api.get(`/exit-preview/${selectedSlot}`);
      setPreview(res.data);
    } catch (err) {
      const message = err.response?.data?.error || 'Error fetching payment details.';
      setError(message);
      pushToast({ type: 'error', title: 'Unable to calculate', message });
    } finally {
      setCalculating(false);
    }
  };

  const handlePayment = async () => {
    if (!preview) return;
    setPaying(true);
    try {
      await api.post('/payment', { recordId: preview.recordId, amountPaid: preview.amount });
      pushToast({ type: 'success', title: 'Payment successful', message: `${preview.plateNumber} has been released.` });
      setPreview(null);
      setSelectedSlot('');
      await loadOccupiedSlots();
    } catch (err) {
      const message = err.response?.data?.error || 'Payment failed.';
      setError(message);
      pushToast({ type: 'error', title: 'Payment failed', message });
    } finally {
      setPaying(false);
    }
  };

  const inputClass = 'w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 px-4 py-3 text-slate-900 dark:text-white outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10';

  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Vehicle checkout</div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Exit & Payment</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Calculate parking charges, confirm payment, and release the occupied slot.</p>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        <GlassCard className="xl:col-span-2 p-5 sm:p-6 h-fit" hover={false}>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-300">
              <ParkingCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">Select occupied slot</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{loadingSlots ? 'Loading slots...' : `${slots.length} occupied slot(s)`}</div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <select className={inputClass} value={selectedSlot} onChange={(e) => setSelectedSlot(e.target.value)}>
              <option value="">Choose slot</option>
              {slots.map((slot) => <option key={slot._id} value={slot.slotNumber}>{slot.slotNumber}</option>)}
            </select>
            <button
              onClick={handlePreview}
              disabled={calculating || loadingSlots}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              <Calculator className="h-4 w-4" />
              {calculating ? 'Calculating...' : 'Calculate invoice'}
            </button>
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-3 p-5 sm:p-6" hover={false}>
          {preview ? (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-600 dark:text-cyan-300">
                    <ReceiptText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Parking invoice</div>
                    <div className="text-2xl font-black text-slate-950 dark:text-white">{preview.plateNumber}</div>
                  </div>
                </div>
                <BadgeStatus status="Occupied" />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InvoiceItem label="Entry time" value={new Date(preview.entryTime).toLocaleTimeString()} />
                <InvoiceItem label="Exit time" value={new Date(preview.exitTime).toLocaleTimeString()} />
                <InvoiceItem label="Duration" value={`${preview.duration} Hour(s)`} />
                <InvoiceItem label="Total amount" value={`${Number(preview.amount || 0).toLocaleString()} RWF`} strong />
              </div>

              <button
                onClick={handlePayment}
                disabled={paying}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                <CreditCard className="h-4 w-4" />
                {paying ? 'Processing payment...' : 'Confirm payment & release vehicle'}
              </button>
            </div>
          ) : (
            <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-900/20 p-8 text-center">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <ReceiptText className="h-6 w-6" />
                </div>
                <div className="mt-4 font-semibold text-slate-900 dark:text-white">No invoice preview yet</div>
                <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">Choose an occupied slot and calculate to preview payment details.</div>
              </div>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};

function InvoiceItem({ label, value, strong = false }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/30 p-4">
      <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`mt-1 ${strong ? 'text-2xl font-black text-indigo-700 dark:text-indigo-300' : 'font-bold text-slate-900 dark:text-white'}`}>{value}</div>
    </div>
  );
}

export default Exit;
