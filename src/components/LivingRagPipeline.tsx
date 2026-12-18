import React, { useState, useEffect } from 'react';
import { Activity, Play, CheckCircle2 } from 'lucide-react';

interface LivingRagPipelineProps {
  isExecuting?: boolean;
}

export const LivingRagPipeline: React.FC<LivingRagPipelineProps> = ({ isExecuting }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const steps = [
    { title: 'Patient Intake', sub: 'Triage & consent', icon: '🌐' },
    { title: 'Tenant Context', sub: 'Clinic isolation', icon: '🔒' },
    { title: 'Protocol Validation', sub: 'Pydantic / Zod', icon: '⚡' },
    { title: 'Clinical Safety Gate', sub: 'Contraindications', icon: '🛡️' },
    { title: 'Formulary Lookup', sub: 'Warm cache', icon: '🧬' },
    { title: 'Prescription Event', sub: 'AWS EventBridge', icon: '📨' },
    { title: 'Idempotent SQS', sub: 'Retry & DLQ', icon: '🗄️' },
    { title: 'Lambda Dispatch', sub: 'Pharmacy routing', icon: '✨' },
    { title: 'Audit & Fulfillment', sub: 'Status tracking', icon: '📦' },
  ];

  const runAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveStep(0);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < steps.length) {
        setActiveStep(current);
      } else {
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, 450);
  };

  useEffect(() => {
    if (isExecuting) {
      runAnimation();
    }
  }, [isExecuting]);

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
            SCROLL SECTION 2 — PRESCRIPTION ROUTING
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', margin: '0.2rem 0 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="#22d3ee" /> The Event-Driven E-Prescribing Pipeline
          </h2>
        </div>
        <button
          onClick={runAnimation}
          disabled={isAnimating}
          className="btn-primary"
          style={{ fontSize: '0.85rem', padding: '0.5rem 1.2rem' }}
        >
          <Play size={14} /> {isAnimating ? 'Pipeline Running...' : 'Replay Pipeline Motion'}
        </button>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: 1.5 }}>
        Follow a request for <code style={{ color: '#22d3ee', fontFamily: 'monospace' }}>&#123; tenant_id: "bask_telehealth_core", prescription_event &#125;</code> through nine validation, safety, routing, and fulfillment stages.
      </p>

      {/* Pipeline Track Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', position: 'relative', marginTop: '1rem' }}>
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          const isPassed = activeStep > idx;

          return (
            <div
              key={idx}
              style={{
                background: isActive ? 'rgba(34, 211, 238, 0.15)' : isPassed ? 'rgba(34, 211, 238, 0.05)' : 'rgba(20, 22, 32, 0.7)',
                border: isActive ? '2px solid #22d3ee' : isPassed ? '1px solid rgba(34, 211, 238, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '1rem 0.75rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.4rem',
                position: 'relative',
                boxShadow: isActive ? '0 0 25px rgba(34, 211, 238, 0.3)' : 'none',
                transition: 'all 0.3s ease',
                transform: isActive ? 'translateY(-4px)' : 'none',
              }}
            >
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-32px',
                    background: '#22d3ee',
                    color: '#0a0b10',
                    fontSize: '1.25rem',
                    padding: '2px 8px',
                    borderRadius: '50%',
                    boxShadow: '0 0 15px rgba(34, 211, 238, 0.8)',
                    animation: 'bounce 0.8s infinite alternate',
                  }}
                >
                  🤖
                </div>
              )}

              <div style={{ fontSize: '1.5rem' }}>{step.icon}</div>
              <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                Step {idx + 1}
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{step.title}</div>
              <div style={{ fontSize: '0.75rem', color: isPassed || isActive ? '#22d3ee' : 'var(--text-secondary)' }}>
                {step.sub}
              </div>

              {isPassed && (
                <div style={{ position: 'absolute', top: '8px', right: '8px', color: '#34d399' }}>
                  <CheckCircle2 size={14} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
