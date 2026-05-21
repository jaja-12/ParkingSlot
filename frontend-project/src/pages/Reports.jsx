import { useEffect, useMemo, useState } from 'react';
import { Download, ReceiptText } from 'lucide-react';
import api from '../api';
import DataTable from '../components/ui/DataTable';
import GlassCard from '../components/ui/GlassCard';
import { Skeleton } from '../components/ui/Skeleton';

const Reports = () => {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const res = await api.get('/reports/daily');
        if (mounted) setReport(res.data || []);
      } catch (err) {
        if (mounted) setError(err.response?.data?.error || 'Unable to load daily report.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const total = useMemo(() => report.reduce((sum, item) => sum + Number(item.amountPaid || 0), 0), [report]);

  const columns = useMemo(() => [
    { key: 'plateNumber', title: 'Plate number' },
    { key: 'entryTime', title: 'Entry time', accessor: (item) => new Date(item.entryTime).toLocaleTimeString() },
    { key: 'exitTime', title: 'Exit time', accessor: (item) => new Date(item.exitTime).toLocaleTimeString() },
    { key: 'duration', title: 'Duration', accessor: (item) => `${item.duration} Hrs` },
    {
      key: 'amountPaid',
      title: 'Amount paid',
      align: 'right',
      accessor: (item) => Number(item.amountPaid || 0),
      render: (_, value) => <span className="font-bold text-indigo-700 dark:text-indigo-300">{Number(value).toLocaleString()} RWF</span>,
    },
  ], []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Financial overview</div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Daily Revenue Report</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Review today&apos;s completed payments and parking durations.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:hover:bg-slate-800">
          <Download className="h-4 w-4" />
          Export
        </button>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-5" hover={false}>
          <div className="text-sm text-slate-500 dark:text-slate-400">Payments</div>
          <div className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{loading ? '-' : report.length}</div>
        </GlassCard>
        <GlassCard className="p-5 sm:col-span-2" hover={false}>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-300">
              <ReceiptText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Total collected today</div>
              <div className="text-3xl font-black text-indigo-700 dark:text-indigo-300">{loading ? '-' : `${total.toLocaleString()} RWF`}</div>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-5" hover={false}>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-12 rounded-2xl" />)}
          </div>
        ) : (
          <DataTable
            columns={columns}
            rows={report}
            rowKey="_id"
            emptyTitle="No payments recorded today"
            emptySubtitle="Completed parking payments will appear here."
          />
        )}
      </GlassCard>
    </div>
  );
};

export default Reports;
