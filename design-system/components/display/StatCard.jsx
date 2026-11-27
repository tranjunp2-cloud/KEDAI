import React from 'react';
import { DeltaChip } from './DeltaChip.jsx';
/** KPI tile: icon tile + label, big tabular value + delta, comparison caption, optional sparkline (points 0–1). */
export function StatCard({ icon, label, value, delta, up, caption, spark, onClick }) {
  const pts = (spark || []).map((v, i, a) => (a.length > 1 ? (i / (a.length - 1)) * 120 : 0).toFixed(1) + ',' + (30 - v * 28).toFixed(1)).join(' ');
  return <button type="button" onClick={onClick} style={{ display: 'flex', flexDirection: 'column', minWidth: 0, padding: 16, border: '1px solid var(--line)', borderRadius: 14, background: 'var(--surface)', color: 'var(--text)', fontFamily: 'inherit', textAlign: 'left', cursor: onClick ? 'pointer' : 'default' }}>
    <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--muted)' }}><span style={{ width: 26, height: 26, flex: 'none', borderRadius: 8, background: 'var(--surface2)', color: 'var(--text2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ width: 14, height: 14, flex: 'none', backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + icon + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + icon + '.svg) center / contain no-repeat' }} /></span>{label}</span>
    <span style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 8px' }}><span style={{ font: "700 24px/1.1 var(--font-sans)", fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{value}</span>{delta ? <DeltaChip value={delta} up={up} /> : null}</span>
    {caption ? <span style={{ marginTop: 2, fontSize: 11.5, color: 'var(--muted)' }}>{caption}</span> : null}
    {pts ? <svg viewBox="0 0 120 32" preserveAspectRatio="none" aria-hidden="true" style={{ marginTop: 8, display: 'block', width: '100%', height: 32 }}><polyline points={'0,32 ' + pts + ' 120,32'} style={{ fill: 'var(--ch-web)', fillOpacity: 0.08, stroke: 'none' }} /><polyline points={pts} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" style={{ fill: 'none', stroke: 'var(--ch-web)', strokeWidth: 1.6 }} /></svg> : null}
  </button>;
}
