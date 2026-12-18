import React, { useState } from 'react';
import { Activity, Shield, TrendingUp } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

const benchmarks = [
  { name: 'Bask Multi-Tenant Engine', latencyMs: 14, display: '14 ms cached lookup', color: '#22d3ee', delivery: '99.98% SQS delivery' },
  { name: 'Legacy EHR Fax/Surescripts Queues', latencyMs: 1450, display: '1,450 ms', color: '#fbbf24' },
  { name: 'Unisolated Single-Tenant Scripts', latencyMs: 520, display: '520 ms', color: '#c084fc' },
  { name: 'Manual Clinical Intake Review', latencyMs: 1_080_000, display: '18 mins / rx', color: '#f87171' },
];

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  const [clinicBrands, setClinicBrands] = useState<number>(12);
  const [prescriptionsPerMonth, setPrescriptionsPerMonth] = useState<number>(12000);
  const [minutesSavedPerIntake, setMinutesSavedPerIntake] = useState<number>(6);

  const providerHoursSavedPerYear = prescriptionsPerMonth * minutesSavedPerIntake * 12 / 60;
  const logMaximum = Math.log10(Math.max(...benchmarks.map((item) => item.latencyMs)) + 1);

  const sliders = [
    {
      label: 'Telehealth Clinics / Brands',
      value: clinicBrands,
      min: 1,
      max: 100,
      step: 1,
      suffix: ' clinics / brands',
      color: '#22d3ee',
      onChange: setClinicBrands,
    },
    {
      label: 'E-Prescriptions Processed / Month',
      value: prescriptionsPerMonth,
      min: 1000,
      max: 250000,
      step: 1000,
      suffix: ' / month',
      color: '#c084fc',
      onChange: setPrescriptionsPerMonth,
    },
    {
      label: 'Avg. Provider Minutes Saved per Intake',
      value: minutesSavedPerIntake,
      min: 1,
      max: 15,
      step: 1,
      suffix: ' mins / intake',
      color: '#34d399',
      onChange: setMinutesSavedPerIntake,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> Telehealth ROI Simulator & Workflow Benchmarks
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Model provider time recovered across a multi-tenant telehealth network.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Workflow Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#22d3ee" /> Clinical Workflow Latency Benchmark
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Comparison
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Cached formulary/safety retrieval and end-to-end intake benchmarks. Bars use a logarithmic latency scale.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.25rem' }}>
            {benchmarks.map((item) => (
              <div key={item.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {item.display}
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div
                    title={`${item.display}${item.delivery ? ` • ${item.delivery}` : ''}`}
                    style={{ width: `${Math.max(4, Math.log10(item.latencyMs + 1) / logMaximum * 100)}%`, height: '100%', background: item.color, borderRadius: '5px', transition: 'width 0.3s ease' }}
                  />
                </div>
                {item.delivery && (
                  <span style={{ fontSize: '0.75rem', color: '#22d3ee', fontFamily: 'var(--font-mono)' }}>
                    {item.delivery}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={16} color="#c084fc" /> Interactive Provider Time ROI Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live estimate
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Adjust the monthly workload assumptions to estimate provider time recovered.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            {sliders.map((slider) => (
              <label key={slider.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{slider.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: slider.color, whiteSpace: 'nowrap' }}>
                    {slider.value.toLocaleString()}{slider.suffix}
                  </span>
                </span>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={slider.value}
                  onChange={(event) => slider.onChange(Number(event.target.value))}
                  style={{ accentColor: slider.color }}
                />
              </label>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>CLINICS / BRANDS</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{clinicBrands}</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>E-PRESCRIPTIONS / MO</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{prescriptionsPerMonth.toLocaleString()}</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PROVIDER HOURS SAVED / YR</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{providerHoursSavedPerYear.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
