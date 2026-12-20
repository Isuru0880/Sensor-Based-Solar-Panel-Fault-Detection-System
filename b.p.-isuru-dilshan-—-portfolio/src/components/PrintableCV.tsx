import { CERTIFICATIONS, PROFILE } from '../data/portfolio';

export function PrintableCV() {
  return (
    <section
      aria-label="Printable CV"
      className="cv-print print-cv-only hidden print:block bg-white text-slate-900 px-8 py-6 text-[10.5pt] leading-snug max-w-[8.27in] mx-auto"
    >
      <div className="flex items-center justify-between gap-6 pb-4 mb-4 border-b border-slate-300">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{PROFILE.name}</h1>
          <p className="text-xs text-slate-600 mt-0.5">
            {PROFILE.degree} · {PROFILE.track} · {PROFILE.university} · {PROFILE.email} ·{' '}
            {PROFILE.phoneDisplay} · {PROFILE.location}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            linkedin.com/in/isuru-dilshan-12aa491b2
          </p>
        </div>
        <img
          src={PROFILE.avatar}
          alt={PROFILE.avatarAlt}
          className="w-14 h-14 rounded-xl object-cover object-top ring-1 ring-slate-300 shrink-0"
        />
      </div>

      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Flagship Project
        </h2>
        <p className="text-xs text-slate-800 leading-relaxed">
          <strong>Sensor-Based Solar Panel Fault Detection System:</strong> 202×92 mm DOT board
          with 10W 33ΩJ load, ESP32 + INA219 (R100) + BH1750 (MTreg) + DS18B20 (GPIO4, 4.7kΩ
          pull-up) telemetry logger with validated CSV capture (
          <span className="font-mono">logger.py</span>) and session-grouped Random Forest /
          XGBoost classification using engineered{' '}
          <span className="font-mono">power_to_lux</span> features.
        </p>
        <p className="text-xs text-slate-800 leading-relaxed mt-2">
          <strong>PMMC-Based Power Factor Meter (Team Lead, RUSL):</strong> Microcontroller-free
          230V AC (±10%, 50 Hz) analog/logic phase meter with dual-scale 0°–90° / cos θ readout,
          Power/Leading/Lagging LEDs, and 5A fuse protection (3.0 A continuous).
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Technical Skills
        </h2>
        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-800">
          <li>
            <strong>Hardware &amp; PV:</strong> Solar PV system design &amp; sizing, PCB
            design workflow, I2C/1-Wire sensors, multimeter fault isolation, inline fuse
            &amp; load safety.
          </li>
          <li>
            <strong>Software, Design &amp; Media:</strong> Python (
            <code className="font-mono">pyserial</code>,{' '}
            <code className="font-mono">pandas</code>,{' '}
            <code className="font-mono">scikit-learn</code>,{' '}
            <code className="font-mono">XGBoost</code>), PCB Design, Adobe Photoshop, Video
            Editing, Videography.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Certifications
        </h2>
        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-800">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.id}>
              <strong>{cert.title}</strong> —{' '}
              {cert.id === 'logi-solar-pv' ? 'LOGI' : cert.issuer}
              {cert.code ? `, Code: ${cert.code}` : ''} ({cert.date})
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
