import React from 'react';
import { ShieldCheck, Lock, Zap, Cpu, Key } from 'lucide-react';

export const PipelineGuardians: React.FC = () => {
  const guardians = [
    {
      name: 'Clinical Schema Gate',
      role: 'Pydantic / Zod validation',
      desc: 'Validates patient intake and prescription payloads against strict schemas before clinical review or routing.',
      icon: <ShieldCheck size={24} color="#22d3ee" />,
      color: '#22d3ee',
      char: '🛡️',
    },
    {
      name: 'Clinic Tenant Isolation',
      role: 'Tenant-scoped SQL access',
      desc: 'Scopes clinic and prescription records by tenant so one healthcare brand cannot retrieve another tenant’s data.',
      icon: <Lock size={24} color="#c084fc" />,
      color: '#c084fc',
      char: '🔐',
    },
    {
      name: 'Formulary & Protocol Cache',
      role: 'Sub-20ms warm lookup',
      desc: 'Keeps frequently requested formulary and protocol data available for fast lookups, avoiding cold database latency.',
      icon: <Zap size={24} color="#34d399" />,
      color: '#34d399',
      char: '⚡',
    },
    {
      name: 'Contraindication Safety Gate',
      role: 'Fail-closed below 0.25',
      desc: 'Blocks unsafe or insufficiently supported prescription workflows when clinical retrieval confidence falls below threshold.',
      icon: <Cpu size={24} color="#fbbf24" />,
      color: '#fbbf24',
      char: '🎯',
    },
    {
      name: 'HIPAA Audit Trail',
      role: 'Legible action provenance',
      desc: 'Records automated intake, safety, and routing actions with transparent reasoning for provider and patient review.',
      icon: <Key size={24} color="#f87171" />,
      color: '#f87171',
      char: '🗝️',
    },
  ];

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-purple)' }}>
          SCROLL SECTION 3 — CLINICAL SAFETY & AUDITABILITY
        </span>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', margin: '0.2rem 0 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🛡️ Clinical Workflow Guardrails
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.5rem 0 0 0', lineHeight: 1.5 }}>
          Five workflow safeguards support schema integrity, clinic isolation, safe prescribing, fast lookups, and auditable automation.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
        {guardians.map((g, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(20, 22, 32, 0.8)',
              border: `1px solid ${g.color}40`,
              borderRadius: '16px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-15px',
                right: '-15px',
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: `${g.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
              }}
            >
              {g.char}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ padding: '0.4rem', borderRadius: '8px', background: `${g.color}15`, border: `1px solid ${g.color}40` }}>
                {g.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: g.color }}>
                  GUARDIAN #{idx + 1}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{g.name}</div>
              </div>
            </div>

            <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              {g.role}
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
              {g.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
