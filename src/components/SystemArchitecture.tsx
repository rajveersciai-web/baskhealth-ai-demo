import React from 'react';
import { Layers, Cpu, Shield, Zap, Activity } from 'lucide-react';

export const SystemArchitecture: React.FC = () => {
  return (
    <div className="architecture-page">
      <div className="arch-hero">
        <div className="badge" style={{ margin: '0 auto' }}>
          <Layers size={14} /> bask.health • Clinical Infrastructure
        </div>
        <h2>System Architecture</h2>
        <p>
          Inspect tenant-isolated clinical workflows, event-driven e-prescription routing, and fail-closed safety guardrails.
        </p>
      </div>

      <div className="pipeline-diagram glass-panel">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
          <Activity size={18} color="#22d3ee" /> Multi-Tenant Prescription Pipeline
        </h3>
        <div className="pipeline-steps">
          <div className="pipeline-node">
            <span className="pipeline-node-title">1. Intake & Triage</span>
            <span className="pipeline-node-sub">Tenant-scoped context</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">2. Clinical Protocol Gate</span>
            <span className="pipeline-node-sub">Schema & safety validation</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">3. E-Prescribe Routing</span>
            <span className="pipeline-node-sub">AWS SQS / EventBridge</span>
          </div>
          <span className="pipeline-arrow">→</span>
          <div className="pipeline-node">
            <span className="pipeline-node-title">4. Pharmacy Fulfillment</span>
            <span className="pipeline-node-sub">Lambda & audit events</span>
          </div>
        </div>
      </div>

      <div className="arch-grid">
        <div className="arch-card">
          <div className="arch-card-icon">
            <Cpu size={24} />
          </div>
          <h3>Multi-Tenant Isolation</h3>
          <p>
            Tenant-scoped Drizzle/Prisma SQL access separates clinic and prescription records across healthcare brands.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Tenant Scope</span>
            <span className="metric-value">bask_telehealth_core</span>
          </div>
        </div>

        <div className="arch-card">
          <div className="arch-card-icon">
            <Zap size={24} />
          </div>
          <h3>Event-Driven Routing</h3>
          <p>
            AWS SQS, EventBridge, and Lambda support idempotent routing with retry and dead-letter handling.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Queue Delivery</span>
            <span className="metric-value">99.98%</span>
          </div>
        </div>

        <div className="arch-card">
          <div className="arch-card-icon">
            <Shield size={24} />
          </div>
          <h3>Security Guardrails</h3>
          <p>
            Clinical contraindication checks, strict schema validation, and transparent audit events run before prescription dispatch.
          </p>
          <div className="arch-metrics">
            <span className="metric-label">Formulary Cache Target</span>
            <span className="metric-value">14 ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};
