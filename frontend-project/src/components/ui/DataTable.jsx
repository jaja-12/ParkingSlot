import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

function compare(a, b, dir) {
  if (a === b) return 0;
  const res = a > b ? 1 : -1;
  return dir === 'asc' ? res : -res;
}

export default function DataTable({
  columns,
  rows,
  rowKey = '_id',
  initialSort = { key: null, dir: 'asc' },
  pageSize = 10,
  emptyTitle = 'No results',
  emptySubtitle = 'Try adjusting your filters.',
}) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => {
      return columns.some((c) => {
        const v = c.accessor ? c.accessor(r) : r[c.key];
        return String(v ?? '').toLowerCase().includes(q);
      });
    });
  }, [query, rows, columns]);

  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return filtered;
    const getter = col.accessor || ((r) => r[col.key]);
    const dir = sort.dir;
    return [...filtered].sort((r1, r2) => compare(getter(r1), getter(r2), dir));
  }, [filtered, sort, columns]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount);

  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, currentPage, pageSize]);

  const toggleSort = (key) => {
    setPage(1);
    setSort((s) => {
      if (s.key !== key) return { key, dir: 'asc' };
      return { key, dir: s.dir === 'asc' ? 'desc' : 'asc' };
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <div className="relative w-full sm:w-[340px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search…"
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/40 backdrop-blur-xl outline-none focus:ring-2 focus:ring-indigo-500/30"
            aria-label="Search table"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/30 backdrop-blur-xl shadow-sm overflow-hidden">
        <div className="max-h-[560px] overflow-auto">
          <table className="w-full text-left">
            <thead className="sticky top-0 z-10 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
              <tr>
                {columns.map((c) => {
                  const active = sort.key === c.key;
                  return (
                    <th
                      key={c.key}
                      className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 ${c.align === 'right' ? 'text-right' : ''} ${c.sortable === false ? '' : 'cursor-pointer select-none'}`}
                      onClick={() => c.sortable === false ? null : toggleSort(c.key)}
                      scope="col"
                    >
                      <div className="inline-flex items-center gap-2">
                        {c.title}
                        {c.sortable === false ? null : (
                          <ChevronDown className={`h-4 w-4 transition-transform ${active ? 'text-indigo-500' : 'text-slate-300'} ${active && sort.dir === 'desc' ? '-rotate-180' : 'rotate-0'}`} />
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-14 text-center">
                    <div className="mx-auto max-w-md">
                      <div className="text-slate-900 dark:text-slate-100 font-semibold">{emptyTitle}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{emptySubtitle}</div>
                    </div>
                  </td>
                </tr>
              ) : (
                paged.map((r, idx) => (
                  <tr
                    key={r[rowKey] ?? idx}
                    className={`border-b border-slate-100 dark:border-slate-800 ${idx % 2 === 0 ? 'bg-white/50 dark:bg-slate-800/20' : 'bg-white/20 dark:bg-slate-800/10'} hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 transition-colors`}
                  >
                    {columns.map((c) => {
                      const v = c.accessor ? c.accessor(r) : r[c.key];
                      return (
                        <td key={c.key} className={`px-4 py-3 text-sm text-slate-700 dark:text-slate-200 ${c.align === 'right' ? 'text-right' : ''}`}>
                          {c.render ? c.render(r, v) : String(v ?? '—')}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-slate-500 dark:text-slate-400">
          Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{paged.length}</span> of{' '}
          <span className="font-semibold text-slate-700 dark:text-slate-200">{sorted.length}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          <div className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40">
            {currentPage} / {pageCount}
          </div>
          <button
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40"
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            disabled={currentPage === pageCount}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

