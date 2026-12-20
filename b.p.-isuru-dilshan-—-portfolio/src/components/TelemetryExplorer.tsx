import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { Language, PROFILE } from '../data/portfolio';

type FaultLabel = 'ALL' | 'NORMAL' | 'SHADING' | 'OPEN_CIRCUIT' | 'SHORT_CIRCUIT';

interface TelemetryRow {
  session_id: string;
  ms: number;
  voltage_V: number;
  current_mA: number;
  power_mW: number;
  lux: number;
  temp_C: number;
  label: Exclude<FaultLabel, 'ALL'>;
}

const SAMPLE_ROWS: TelemetryRow[] = [
  { session_id: 'S01', ms: 1000, voltage_V: 18.4, current_mA: 485, power_mW: 8924, lux: 64200, temp_C: 36.2, label: 'NORMAL' },
  { session_id: 'S01', ms: 2000, voltage_V: 18.2, current_mA: 478, power_mW: 8700, lux: 63800, temp_C: 36.5, label: 'NORMAL' },
  { session_id: 'S02', ms: 3000, voltage_V: 16.9, current_mA: 210, power_mW: 3549, lux: 27400, temp_C: 35.1, label: 'SHADING' },
  { session_id: 'S02', ms: 4000, voltage_V: 16.4, current_mA: 195, power_mW: 3198, lux: 25900, temp_C: 35.0, label: 'SHADING' },
  { session_id: 'S03', ms: 5000, voltage_V: 20.8, current_mA: 0, power_mW: 0, lux: 63500, temp_C: 38.4, label: 'OPEN_CIRCUIT' },
  { session_id: 'S04', ms: 6000, voltage_V: 0.4, current_mA: 612, power_mW: 245, lux: 64000, temp_C: 41.2, label: 'SHORT_CIRCUIT' },
];

const LABELS: FaultLabel[] = ['ALL', 'NORMAL', 'SHADING', 'OPEN_CIRCUIT', 'SHORT_CIRCUIT'];

const LABEL_META = {
  NORMAL: { short: 'Clean', full: 'NORMAL (Clean)' },
  SHADING: { short: 'Shade', full: 'SHADING (Partial/Full)' },
  OPEN_CIRCUIT: { short: 'Open', full: 'OPEN_CIRCUIT' },
  SHORT_CIRCUIT: { short: 'Short', full: 'SHORT_CIRCUIT' },
} as const;

interface TelemetryExplorerProps {
  lang: Language;
  onNotify?: () => void;
}

export function TelemetryExplorer({ lang, onNotify }: TelemetryExplorerProps) {
  const [selectedLabel, setSelectedLabel] = useState<FaultLabel>('ALL');
  const [copied, setCopied] = useState(false);

  const rows = useMemo(
    () =>
      selectedLabel === 'ALL'
        ? SAMPLE_ROWS
        : SAMPLE_ROWS.filter((r) => r.label === selectedLabel),
    [selectedLabel]
  );

  const csvContent = useMemo(() => {
    const lines = rows.map(
      (r) =>
        `${r.session_id},${r.ms},${r.voltage_V},${r.current_mA},${r.power_mW},${r.lux},${r.temp_C},${r.label}`
    );
    return [PROFILE.csvHeader, ...lines].join('\n');
  }, [rows]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(csvContent);
      setCopied(true);
      onNotify?.();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pv-telemetry-${selectedLabel.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const maxPower = Math.max(...SAMPLE_ROWS.map((r) => r.power_mW), 1);

  return (
    <section
      id="telemetry"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            {lang === 'si' ? 'දත්ත කට්ටලය සහ Telemetry' : 'Dataset & Telemetry'}
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {lang === 'si'
              ? 'Interactive CSV & Fault Explorer'
              : 'Interactive CSV & Fault Explorer'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {lang === 'si'
              ? 'solar_sessions.csv ආකෘතියට අනුව සකස් කළ නිදර්ශන දත්ත පේළි (filter, copy, සහ CSV ලෙස download කළ හැක).'
              : 'Illustrative sample rows matching the solar_sessions.csv schema — filter by fault label, copy, or export CSV.'}
          </p>
        </div>

        <div className="no-print flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#162033] text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-amber-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy CSV'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download CSV
          </button>
        </div>
      </div>

      {/* Fault filters */}
      <div className="no-print flex flex-wrap gap-2" role="group" aria-label="Filter telemetry by fault label">
        {LABELS.map((label) => {
          const isActive = selectedLabel === label;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedLabel(label)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {label === 'ALL' ? 'ALL' : LABEL_META[label].full}
            </button>
          );
        })}
      </div>

      {/* Lightweight SVG Power Profile */}
      <div className="rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033] p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Power Output Profile (mW) across Filtered Samples
          </p>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {rows.length} {rows.length === 1 ? 'row' : 'rows'}
          </span>
        </div>
        <svg
          viewBox="0 0 600 148"
          className="w-full h-36 sm:h-40"
          role="img"
          aria-label="Power output bar chart across filtered telemetry rows"
        >
          <line
            x1="20"
            y1="112"
            x2="580"
            y2="112"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="1"
          />
          {rows.map((row, idx) => {
            const gap = 14;
            const barWidth = Math.min(
              84,
              Math.max(40, Math.floor((540 - gap * Math.max(rows.length - 1, 0)) / Math.max(rows.length, 1)))
            );
            const totalWidth = rows.length * barWidth + Math.max(rows.length - 1, 0) * gap;
            const startX = (600 - totalWidth) / 2;
            const x = startX + idx * (barWidth + gap);
            const height = row.power_mW > 0 ? Math.max(4, Math.round((row.power_mW / maxPower) * 86)) : 2;
            const y = 112 - height;
            return (
              <g key={`${row.session_id}-${row.ms}`}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={height}
                  rx={6}
                  className={row.power_mW > 0 ? 'fill-amber-500' : 'fill-slate-400 dark:fill-slate-600'}
                />
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono tabular-nums"
                >
                  {row.power_mW}
                </text>
                <text
                  x={x + barWidth / 2}
                  y={130}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium"
                >
                  {LABEL_META[row.label].short}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-900/10 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm tabular-nums">
          <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
            <tr>
              <th className="p-3 font-semibold">Session</th>
              <th className="p-3 font-semibold">ms</th>
              <th className="p-3 font-semibold">V</th>
              <th className="p-3 font-semibold">mA</th>
              <th className="p-3 font-semibold">mW</th>
              <th className="p-3 font-semibold">Lux</th>
              <th className="p-3 font-semibold">°C</th>
              <th className="p-3 font-semibold">Label</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#162033]">
            {rows.map((row) => (
              <tr
                key={`${row.session_id}-${row.ms}`}
                className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="p-3 font-mono">{row.session_id}</td>
                <td className="p-3 font-mono">{row.ms}</td>
                <td className="p-3 font-mono">{row.voltage_V.toFixed(1)}</td>
                <td className="p-3 font-mono">{row.current_mA}</td>
                <td className="p-3 font-mono">{row.power_mW}</td>
                <td className="p-3 font-mono">{row.lux}</td>
                <td className="p-3 font-mono">{row.temp_C.toFixed(1)}</td>
                <td className="p-3 font-semibold text-amber-600 dark:text-amber-400">
                  {LABEL_META[row.label].full}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
