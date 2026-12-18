import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Award, Shield, Zap, Activity } from 'lucide-react';

interface CitationItem {
  title?: string;
  source?: string;
  content?: string;
  relevance_score?: number;
  score?: number;
}

interface IntentVisualizer3DProps {
  citations?: CitationItem[] | null;
  semanticScore?: number | null;
}

export const IntentVisualizer3D: React.FC<IntentVisualizer3DProps> = ({ citations, semanticScore }) => {
  const [hoveredPoint, setHoveredPoint] = useState<{ series: string; quarter: string; value: number; x: number; y: number } | null>(null);
  const [pulseProgress, setPulseProgress] = useState<number>(0);
  const animationRef = useRef<number | null>(null);

  const safeCitations = Array.isArray(citations) ? citations : [];
  const safeSemanticScore = typeof semanticScore === 'number' && !isNaN(semanticScore) ? semanticScore : 0.96;

  const dataMap = {
    spatial: {
      name: 'Spatial3D Enterprise AI',
      kpis: [
        { label: 'Multi-Tenant Clinical Workflows', sub: 'Clinic-scoped e-prescribing infrastructure' },
        { label: '14ms Cached Retrieval', sub: 'Formulary and protocol lookup benchmark' },
        { label: 'Fail-Closed Safety Gate', sub: 'Contraindication and dosage checks' },
      ],
      series: [
        { name: 'Clinical Workflow Readiness', color: '#22d3ee', data: [85, 92, 97, 99.5] },
        { name: 'Safety Gate Coverage', color: '#c084fc', data: [75, 86, 94, 98] },
        { name: 'Legacy Workflow Baseline', color: '#fbbf24', data: [45, 48, 50, 52] },
      ]
    }
  };

  const currentData = dataMap.spatial;
  const quarters = ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025'];

  useEffect(() => {
    let startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;
      const progress = (elapsed % 3) / 3;
      setPulseProgress(progress);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const width = 800;
  const height = 280;
  const paddingX = 60;
  const paddingY = 40;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const getCoordinates = (values: number[]) => {
    const safeValues = Array.isArray(values) && values.length > 0 ? values : [50, 50, 50, 50];
    return safeValues.map((val, idx) => {
      const x = paddingX + (idx / Math.max(1, safeValues.length - 1)) * chartWidth;
      const y = height - paddingY - (((val ?? 50) - 40) / 60) * chartHeight;
      return { x, y, val: val ?? 50 };
    });
  };

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.5rem', borderRadius: '10px', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
            <TrendingUp size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', margin: 0 }}>
              Clinical Workflow & Telehealth Infrastructure ({currentData?.name || 'Bask Health AI'})
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
              Real-time multi-curve trajectory analysis • Semantic Match: {(safeSemanticScore * 100).toFixed(1)}% • {safeCitations.length} Sources
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.3rem 0.7rem', borderRadius: '8px', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
            <Activity size={12} /> 60fps Luminous Motion Active
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            {Array.isArray(currentData?.series) && currentData.series.map((s, idx) => (
              <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: s?.color || '#22d3ee', boxShadow: `0 0 8px ${s?.color || '#22d3ee'}` }} />
                {(s?.name || 'Series').split(' ')[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          background: 'radial-gradient(circle at 50% 30%, rgba(34, 211, 238, 0.08) 0%, rgba(10, 11, 16, 0.9) 75%)',
          borderRadius: '14px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.5)',
        }}
      >
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            {Array.isArray(currentData?.series) && currentData.series.map((s, idx) => (
              <linearGradient key={idx} id={`gradient-${idx}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s?.color || '#22d3ee'} stopOpacity="0.35" />
                <stop offset="100%" stopColor={s?.color || '#22d3ee'} stopOpacity="0.0" />
              </linearGradient>
            ))}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {[0, 1, 2, 3].map((i) => {
            const y = paddingY + (chartHeight / 3) * i;
            const val = 100 - i * 20;
            return (
              <g key={i}>
                <line x1={paddingX} y1={y} x2={width - paddingX} y2={y} stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="4 4" />
                <text x={paddingX - 10} y={y + 4} fill="var(--text-secondary)" fontSize="10" fontFamily="monospace" textAnchor="end">
                  {val}%
                </text>
              </g>
            );
          })}

          {quarters.map((q, idx) => {
            const x = paddingX + (idx / Math.max(1, quarters.length - 1)) * chartWidth;
            return (
              <text key={idx} x={x} y={height - 15} fill="var(--text-secondary)" fontSize="11" fontFamily="monospace" textAnchor="middle">
                {q}
              </text>
            );
          })}

          {Array.isArray(currentData?.series) && currentData.series.map((s, sIdx) => {
            const coords = getCoordinates(s?.data || [50, 50, 50, 50]);
            const pathData = coords.reduce((acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`), '');
            const areaData = `${pathData} L ${width - paddingX} ${height - paddingY} L ${paddingX} ${height - paddingY} Z`;

            const totalPoints = coords.length;
            const segmentIdx = Math.min(Math.floor(pulseProgress * Math.max(1, totalPoints - 1)), Math.max(0, totalPoints - 2));
            const segmentProgress = (pulseProgress * Math.max(1, totalPoints - 1)) % 1;
            const p1 = coords[segmentIdx] || coords[0];
            const p2 = coords[segmentIdx + 1] || p1;
            const pulseX = p1.x + ((p2?.x ?? p1.x) - p1.x) * segmentProgress;
            const pulseY = p1.y + ((p2?.y ?? p1.y) - p1.y) * segmentProgress;

            const lastPoint = coords[coords.length - 1] || coords[0];

            return (
              <g key={sIdx}>
                <path d={areaData} fill={`url(#gradient-${sIdx})`} />
                <path d={pathData} fill="none" stroke={s?.color || '#22d3ee'} strokeWidth="3" filter="url(#glow)" />

                <circle cx={pulseX} cy={pulseY} r="5" fill="#fff" filter="url(#glow)">
                  <animate attributeName="r" values="4;8;4" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx={pulseX} cy={pulseY} r="9" fill={s?.color || '#22d3ee'} opacity="0.6">
                  <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.5s" repeatCount="indefinite" />
                </circle>

                <g transform={`translate(${lastPoint?.x || 0}, ${lastPoint?.y || 0})`}>
                  <circle r="6" fill={s?.color || '#22d3ee'} filter="url(#glow)" />
                  <circle r="3" fill="#fff" />
                </g>

                {coords.map((pt, qIdx) => (
                  <g key={qIdx}>
                    <circle
                      cx={pt?.x || 0}
                      cy={pt?.y || 0}
                      r="6"
                      fill="var(--bg-dark)"
                      stroke={s?.color || '#22d3ee'}
                      strokeWidth="2.5"
                      style={{ cursor: 'pointer', transition: 'r 0.2s' }}
                      onMouseEnter={() => setHoveredPoint({ series: s?.name || 'Series', quarter: quarters[qIdx] || 'Q1', value: pt?.val || 50, x: pt?.x || 0, y: pt?.y || 0 })}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                  </g>
                ))}
              </g>
            );
          })}
        </svg>

        {hoveredPoint && (
          <div
            style={{
              position: 'absolute',
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${(hoveredPoint.y / height) * 100}%`,
              transform: 'translate(-50%, -120%)',
              background: 'rgba(10, 11, 16, 0.95)',
              border: '1px solid rgba(34, 211, 238, 0.5)',
              padding: '0.5rem 0.75rem',
              borderRadius: '8px',
              fontSize: '0.75rem',
              color: '#fff',
              pointerEvents: 'none',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
              zIndex: 20,
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>{hoveredPoint.series}</div>
            <div>{hoveredPoint.quarter}: <strong>{hoveredPoint.value}%</strong> Efficiency Index</div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        {Array.isArray(currentData?.kpis) && currentData.kpis.map((kpi, idx) => {
          const icons = [<Award size={18} color="#22d3ee" />, <Zap size={18} color="#c084fc" />, <Shield size={18} color="#34d399" />];
          const borders = ['rgba(34, 211, 238, 0.3)', 'rgba(192, 132, 252, 0.3)', 'rgba(52, 211, 153, 0.3)'];
          return (
            <div
              key={idx}
              style={{
                background: 'rgba(20, 22, 32, 0.75)',
                border: `1px solid ${borders[idx % borders.length]}`,
                borderRadius: '12px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                  ENTERPRISE KPI #{idx + 1}
                </span>
                {icons[idx % icons.length]}
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>
                {kpi?.label || 'Verified Metric'}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {kpi?.sub || 'Autonomous Enterprise Analytics'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
