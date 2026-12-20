import { Activity, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { Language } from '../data/portfolio';

const PIN_MAP = [
  {
    subsystem: 'INA219 Current/Bus Sensor (R100)',
    interface: 'I2C (SDA / SCL)',
    notes: {
      en: 'High-side PV voltage, shunt current & power',
      si: 'High-side PV voltage, shunt current සහ power මැනීම',
    },
  },
  {
    subsystem: 'BH1750 Irradiance Sensor',
    interface: 'I2C Shared Bus',
    notes: {
      en: 'Ambient lux reference for shading vs fault',
      si: 'Shading සහ fault වෙන් කිරීමට ambient lux යොමුව',
    },
  },
  {
    subsystem: 'DS18B20 Temperature Probe',
    interface: '1-Wire + 4.7kΩ Pull-up',
    notes: {
      en: 'Panel/enclosure thermal drift compensation',
      si: 'Panel/enclosure උෂ්ණත්ව වෙනස්වීම් නිරීක්ෂණය',
    },
  },
  {
    subsystem: 'Buck Converter Stage',
    interface: 'PV → Regulated Rail',
    notes: {
      en: 'Steps down PV input for logic/load stability',
      si: 'Logic/load ස්ථායිතාව සඳහා PV input step-down කිරීම',
    },
  },
  {
    subsystem: 'Inline Fuse + 10W 33ΩJ Load',
    interface: 'Series / Load Path',
    notes: {
      en: 'Overcurrent protection & repeatable load test',
      si: 'Overcurrent ආරක්ෂාව සහ ස්ථාවර resistive load පරීක්ෂාව',
    },
  },
];

interface HardwareArchitectureProps {
  lang: Language;
}

export function HardwareArchitecture({ lang }: HardwareArchitectureProps) {
  return (
    <section
      id="architecture"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 space-y-8"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
          {lang === 'si' ? 'දෘඪාංග ව්‍යුහය' : 'Hardware Architecture'}
        </p>
        <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          202×92 mm DOT board &amp; Signal Flow
        </h2>
      </div>

      {/* Signal Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="print-flat p-5 rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033]">
          <Zap className="w-5 h-5 text-amber-500 mb-2.5" aria-hidden="true" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            1. PV Array &amp; Fuse
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {lang === 'si'
              ? 'Sensing සහ switching වලට පෙර inline fuse මඟින් screw terminals ආරක්ෂා කරයි.'
              : 'Inline fuse protects screw terminals before sensing & switching.'}
          </p>
        </div>

        <div className="print-flat p-5 rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033]">
          <Activity className="w-5 h-5 text-amber-500 mb-2.5" aria-hidden="true" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            2. INA219 + Sensors
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {lang === 'si'
              ? 'Fault signatures සඳහා V/I/P (R100), lux, සහ උෂ්ණත්වය ලබා ගනී.'
              : 'Captures V/I/P (R100), lux, and temperature for fault signatures.'}
          </p>
        </div>

        <div className="print-flat p-5 rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033]">
          <Cpu className="w-5 h-5 text-amber-500 mb-2.5" aria-hidden="true" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            3. ESP32 Telemetry
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {lang === 'si' ? (
              <>
                ML training සඳහා serial (<code className="font-mono text-sky-700 dark:text-sky-300">pyserial</code>) හරහා CSV frames යවයි.
              </>
            ) : (
              <>
                Streams structured CSV frames over serial (<code className="font-mono text-sky-700 dark:text-sky-300">pyserial</code>) for ML training.
              </>
            )}
          </p>
        </div>

        <div className="print-flat p-5 rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033]">
          <ShieldCheck className="w-5 h-5 text-amber-500 mb-2.5" aria-hidden="true" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            4. 10W 33ΩJ Load
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {lang === 'si'
              ? 'Buck regulation සමඟ ස්ථාවර resistive load bench validation.'
              : 'Repeatable resistive load bench validation alongside buck regulation.'}
          </p>
        </div>
      </div>

      {/* Bus Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-900/10 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
            <tr>
              <th className="p-3.5 font-semibold">Subsystem</th>
              <th className="p-3.5 font-semibold">Bus / Path</th>
              <th className="p-3.5 font-semibold">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#162033]">
            {PIN_MAP.map((row) => (
              <tr
                key={row.subsystem}
                className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="p-3.5 font-semibold text-slate-900 dark:text-slate-100">
                  {row.subsystem}
                </td>
                <td className="p-3.5 font-mono text-amber-700 dark:text-amber-400 whitespace-nowrap">
                  {row.interface}
                </td>
                <td className="p-3.5 text-slate-600 dark:text-slate-300">
                  {row.notes[lang]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
