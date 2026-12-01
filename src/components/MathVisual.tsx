import React from 'react';
import type { VisualKind } from '../types/assessment';

interface MathVisualProps {
  kind: VisualKind;
  caption?: string;
}

interface CoordTransform {
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
  width: number;
  height: number;
}

function makeTransform(
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  width = 480,
  height = 300,
  pad = 42,
): CoordTransform {
  const plotW = width - 2 * pad;
  const plotH = height - 2 * pad;
  return {
    width,
    height,
    toSvgX: (x: number) => pad + ((x - xMin) / (xMax - xMin)) * plotW,
    toSvgY: (y: number) => height - pad - ((y - yMin) / (yMax - yMin)) * plotH,
  };
}

function samplePath(
  fn: (x: number) => number | null,
  xStart: number,
  xEnd: number,
  steps: number,
  t: CoordTransform,
): string {
  const parts: string[] = [];
  let penDown = false;
  for (let i = 0; i <= steps; i++) {
    const x = xStart + ((xEnd - xStart) * i) / steps;
    const y = fn(x);
    if (y === null || !Number.isFinite(y)) {
      penDown = false;
      continue;
    }
    const sx = t.toSvgX(x).toFixed(2);
    const sy = t.toSvgY(y).toFixed(2);
    parts.push(`${penDown ? 'L' : 'M'}${sx},${sy}`);
    penDown = true;
  }
  return parts.join(' ');
}

export const MathVisual: React.FC<MathVisualProps> = ({ kind }) => {
  if (kind === 'q1_processor_limit') {
    const t = makeTransform(0, 6, 0, 2.5, 480, 280, 44);
    const fn = (x: number) =>
      (Math.sqrt(x * x + 9) + 2 * x - 1) / (x * x - x + 2);
    const d = samplePath(fn, 0, 6, 140, t);
    const x4 = t.toSvgX(4);
    const y0 = t.toSvgY(0);
    const yTop = t.toSvgY(2.5);

    return (
      <svg
        viewBox={`0 0 ${t.width} ${t.height}`}
        className="w-full max-w-[520px] h-auto mx-auto block"
        role="img"
        aria-label="Grafik fungsi f(x) pada selang 0 hingga 6 dengan garis acuan di x = 4"
      >
        <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
        {[0.5, 1.0, 1.5, 2.0, 2.5].map((y) => (
          <g key={`yg-${y}`}>
            <line
              x1={t.toSvgX(0)}
              y1={t.toSvgY(y)}
              x2={t.toSvgX(6)}
              y2={t.toSvgY(y)}
              stroke="#e2f1ef"
              strokeWidth="1"
            />
            <text
              x={t.toSvgX(0) - 8}
              y={t.toSvgY(y) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#64748b"
            >
              {y.toFixed(1)}
            </text>
          </g>
        ))}
        {[1, 2, 3, 4, 5, 6].map((x) => (
          <g key={`xg-${x}`}>
            <line
              x1={t.toSvgX(x)}
              y1={t.toSvgY(0)}
              x2={t.toSvgX(x)}
              y2={t.toSvgY(2.5)}
              stroke="#e2f1ef"
              strokeWidth="1"
            />
            <text
              x={t.toSvgX(x)}
              y={y0 + 18}
              textAnchor="middle"
              fontSize="11"
              fill="#475569"
            >
              {x}
            </text>
          </g>
        ))}
        {/* Axes */}
        <line x1={t.toSvgX(0)} y1={y0} x2={t.toSvgX(6) + 12} y2={y0} stroke="#334155" strokeWidth="1.6" />
        <line x1={t.toSvgX(0)} y1={y0} x2={t.toSvgX(0)} y2={yTop - 10} stroke="#334155" strokeWidth="1.6" />
        <text x={t.toSvgX(6) + 14} y={y0 + 4} fontSize="12" fontWeight="600" fill="#0f172a">
          x
        </text>
        <text x={t.toSvgX(0) - 6} y={yTop - 14} fontSize="12" fontWeight="600" fill="#0f172a">
          f(x)
        </text>
        {/* Reference line at x=4 without revealing y value */}
        <line
          x1={x4}
          y1={y0}
          x2={x4}
          y2={t.toSvgY(fn(4))}
          stroke="#0d9488"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <path d={d} fill="none" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx={x4} cy={t.toSvgY(fn(4))} r="4.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
        <text x={x4 + 8} y={t.toSvgY(fn(4)) - 10} fontSize="11" fontWeight="600" fill="#0f766e">
          x = 4
        </text>
      </svg>
    );
  }

  if (kind === 'q2_two_curves_hole') {
    const t = makeTransform(0, 6, -4, 6, 480, 300, 44);
    // f(x) approaches 4 at x=3, smooth curve y = 4 - 0.35*(x-3)^2 with hole at x=3 and filled dot at (3,1)
    const fCurve = (x: number) => (Math.abs(x - 3) < 0.04 ? null : 4 - 0.32 * (x - 3) ** 2);
    const gCurve = (x: number) => -2 + 0.65 * (x - 3);
    const dF1 = samplePath(fCurve, 0.2, 2.92, 60, t);
    const dF2 = samplePath(fCurve, 3.08, 5.8, 60, t);
    const dG = samplePath(gCurve, 0.2, 5.8, 60, t);

    return (
      <svg
        viewBox={`0 0 ${t.width} ${t.height}`}
        className="w-full max-w-[520px] h-auto mx-auto block"
        role="img"
        aria-label="Grafik fungsi f(x) dengan lubang di (3, 4) serta titik penuh di (3, 1), dan fungsi g(x) melalui (3, -2)"
      >
        <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((y) => (
          <g key={`y-${y}`}>
            <line
              x1={t.toSvgX(0)}
              y1={t.toSvgY(y)}
              x2={t.toSvgX(6)}
              y2={t.toSvgY(y)}
              stroke={y === 0 ? '#334155' : '#e2f1ef'}
              strokeWidth={y === 0 ? 1.5 : 1}
            />
            <text x={t.toSvgX(0) - 8} y={t.toSvgY(y) + 4} textAnchor="end" fontSize="11" fill="#475569">
              {y}
            </text>
          </g>
        ))}
        {[1, 2, 3, 4, 5].map((x) => (
          <g key={`x-${x}`}>
            <line
              x1={t.toSvgX(x)}
              y1={t.toSvgY(-4)}
              x2={t.toSvgX(x)}
              y2={t.toSvgY(6)}
              stroke="#e2f1ef"
              strokeWidth="1"
            />
            <text x={t.toSvgX(x)} y={t.toSvgY(0) + 15} textAnchor="middle" fontSize="11" fill="#475569">
              {x}
            </text>
          </g>
        ))}
        <line x1={t.toSvgX(0)} y1={t.toSvgY(-4)} x2={t.toSvgX(0)} y2={t.toSvgY(6) - 8} stroke="#334155" strokeWidth="1.6" />
        <text x={t.toSvgX(6) + 6} y={t.toSvgY(0) + 4} fontSize="12" fontWeight="600" fill="#0f172a">
          x
        </text>
        <text x={t.toSvgX(0) - 6} y={t.toSvgY(6) - 12} fontSize="12" fontWeight="600" fill="#0f172a">
          y
        </text>

        {/* Dashed guidelines at x=3 */}
        <line x1={t.toSvgX(3)} y1={t.toSvgY(-2)} x2={t.toSvgX(3)} y2={t.toSvgY(4)} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
        <line x1={t.toSvgX(0)} y1={t.toSvgY(4)} x2={t.toSvgX(3)} y2={t.toSvgY(4)} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
        <line x1={t.toSvgX(0)} y1={t.toSvgY(-2)} x2={t.toSvgX(3)} y2={t.toSvgY(-2)} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />

        {/* Curves */}
        <path d={dF1} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <path d={dF2} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <path d={dG} fill="none" stroke="#2563eb" strokeWidth="2.4" />

        {/* Open & closed markers */}
        <circle cx={t.toSvgX(3)} cy={t.toSvgY(4)} r="5" fill="#ffffff" stroke="#0d9488" strokeWidth="2.4" />
        <circle cx={t.toSvgX(3)} cy={t.toSvgY(1)} r="4.5" fill="#0d9488" />
        <circle cx={t.toSvgX(3)} cy={t.toSvgY(-2)} r="4.5" fill="#2563eb" />

        {/* Curve labels */}
        <text x={t.toSvgX(5.2)} y={t.toSvgY(fCurve(5.2) ?? 2) - 10} fontSize="12" fontWeight="700" fill="#0f766e">
          y = f(x)
        </text>
        <text x={t.toSvgX(5.1)} y={t.toSvgY(gCurve(5.1)) + 16} fontSize="12" fontWeight="700" fill="#1d4ed8">
          y = g(x)
        </text>
      </svg>
    );
  }

  if (kind === 'q8_trig_pi4') {
    const t = makeTransform(0, Math.PI / 2, 0, 1.8, 480, 270, 44);
    const fn = (x: number) => {
      if (Math.abs(x - Math.PI / 4) < 0.015) return null;
      return Math.cos(2 * x) / (Math.cos(x) - Math.sin(x));
    };
    const d1 = samplePath(fn, 0, Math.PI / 4 - 0.02, 50, t);
    const d2 = samplePath(fn, Math.PI / 4 + 0.02, Math.PI / 2, 50, t);

    return (
      <svg
        viewBox={`0 0 ${t.width} ${t.height}`}
        className="w-full max-w-[520px] h-auto mx-auto block"
        role="img"
        aria-label="Grafik fungsi cos(2x)/(cos x - sin x) dengan titik berlubang pada x = pi/4"
      >
        <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
        {[0.5, 1.0, 1.5].map((y) => (
          <g key={`y-${y}`}>
            <line x1={t.toSvgX(0)} y1={t.toSvgY(y)} x2={t.toSvgX(Math.PI / 2)} y2={t.toSvgY(y)} stroke="#e2f1ef" strokeWidth="1" />
            <text x={t.toSvgX(0) - 8} y={t.toSvgY(y) + 4} textAnchor="end" fontSize="11" fill="#475569">
              {y.toFixed(1)}
            </text>
          </g>
        ))}
        {[
          { val: 0, label: '0' },
          { val: Math.PI / 4, label: 'π/4' },
          { val: Math.PI / 2, label: 'π/2' },
        ].map((tick) => (
          <g key={tick.label}>
            <line x1={t.toSvgX(tick.val)} y1={t.toSvgY(0)} x2={t.toSvgX(tick.val)} y2={t.toSvgY(1.8)} stroke="#e2f1ef" strokeWidth="1" />
            <text x={t.toSvgX(tick.val)} y={t.toSvgY(0) + 17} textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
              {tick.label}
            </text>
          </g>
        ))}
        <line x1={t.toSvgX(0)} y1={t.toSvgY(0)} x2={t.toSvgX(Math.PI / 2) + 10} y2={t.toSvgY(0)} stroke="#334155" strokeWidth="1.6" />
        <line x1={t.toSvgX(0)} y1={t.toSvgY(0)} x2={t.toSvgX(0)} y2={t.toSvgY(1.8) - 10} stroke="#334155" strokeWidth="1.6" />
        <line x1={t.toSvgX(Math.PI / 4)} y1={t.toSvgY(0)} x2={t.toSvgX(Math.PI / 4)} y2={t.toSvgY(Math.SQRT2)} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
        <path d={d1} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <path d={d2} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <circle cx={t.toSvgX(Math.PI / 4)} cy={t.toSvgY(Math.SQRT2)} r="5" fill="#ffffff" stroke="#0d9488" strokeWidth="2.4" />
        <text x={t.toSvgX(Math.PI / 4) + 10} y={t.toSvgY(Math.SQRT2) - 8} fontSize="11" fontWeight="600" fill="#0f766e">
          Lubang di x = π/4
        </text>
      </svg>
    );
  }

  if (kind === 'q13_trig_hole_zero') {
    const t = makeTransform(-Math.PI / 2, Math.PI / 2, 0, 2.5, 480, 270, 44);
    const fn = (x: number) => {
      if (Math.abs(x) < 0.03) return null;
      return (1 - Math.cos(2 * x)) / (x * Math.sin(x));
    };
    const d1 = samplePath(fn, -Math.PI / 2, -0.04, 55, t);
    const d2 = samplePath(fn, 0.04, Math.PI / 2, 55, t);

    return (
      <svg
        viewBox={`0 0 ${t.width} ${t.height}`}
        className="w-full max-w-[520px] h-auto mx-auto block"
        role="img"
        aria-label="Grafik fungsi (1 - cos 2x)/(x sin x) memiliki lubang pada titik (0, 2)"
      >
        <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
        {[0.5, 1.0, 1.5, 2.0].map((y) => (
          <g key={`y-${y}`}>
            <line x1={t.toSvgX(-Math.PI / 2)} y1={t.toSvgY(y)} x2={t.toSvgX(Math.PI / 2)} y2={t.toSvgY(y)} stroke="#e2f1ef" strokeWidth="1" />
            <text x={t.toSvgX(0) - 8} y={t.toSvgY(y) + 4} textAnchor="end" fontSize="11" fill="#475569">
              {y % 1 === 0 ? y.toFixed(0) : y.toFixed(1)}
            </text>
          </g>
        ))}
        {[
          { val: -Math.PI / 2, label: '-π/2' },
          { val: -Math.PI / 4, label: '-π/4' },
          { val: Math.PI / 4, label: 'π/4' },
          { val: Math.PI / 2, label: 'π/2' },
        ].map((tick) => (
          <g key={tick.label}>
            <line x1={t.toSvgX(tick.val)} y1={t.toSvgY(0)} x2={t.toSvgX(tick.val)} y2={t.toSvgY(2.5)} stroke="#e2f1ef" strokeWidth="1" />
            <text x={t.toSvgX(tick.val)} y={t.toSvgY(0) + 17} textAnchor="middle" fontSize="11" fill="#475569">
              {tick.label}
            </text>
          </g>
        ))}
        <line x1={t.toSvgX(-Math.PI / 2)} y1={t.toSvgY(0)} x2={t.toSvgX(Math.PI / 2) + 8} y2={t.toSvgY(0)} stroke="#334155" strokeWidth="1.6" />
        <line x1={t.toSvgX(0)} y1={t.toSvgY(0)} x2={t.toSvgX(0)} y2={t.toSvgY(2.5) - 10} stroke="#334155" strokeWidth="1.6" />
        <path d={d1} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <path d={d2} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <circle cx={t.toSvgX(0)} cy={t.toSvgY(2)} r="5" fill="#ffffff" stroke="#0d9488" strokeWidth="2.4" />
        <text x={t.toSvgX(0) + 12} y={t.toSvgY(2) - 8} fontSize="11" fontWeight="600" fill="#0f766e">
          (0, 2) tak terdefinisi
        </text>
      </svg>
    );
  }

  if (kind === 'q17_tank_asymptote') {
    const t = makeTransform(0, 30, 0, 10, 480, 270, 44);
    const fn = (x: number) => (24 * x * x + 15 * x + 80) / (3 * x * x + 10 * x + 20);
    const d = samplePath(fn, 0, 30, 120, t);

    return (
      <svg
        viewBox={`0 0 ${t.width} ${t.height}`}
        className="w-full max-w-[520px] h-auto mx-auto block"
        role="img"
        aria-label="Grafik konsentrasi garam C(t) dari t = 0 sampai t = 30 menit"
      >
        <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
        {[0, 2, 4, 6, 8, 10].map((y) => (
          <g key={`y-${y}`}>
            <line x1={t.toSvgX(0)} y1={t.toSvgY(y)} x2={t.toSvgX(30)} y2={t.toSvgY(y)} stroke="#e2f1ef" strokeWidth="1" />
            <text x={t.toSvgX(0) - 8} y={t.toSvgY(y) + 4} textAnchor="end" fontSize="11" fill="#475569">
              {y}
            </text>
          </g>
        ))}
        {[5, 10, 15, 20, 25, 30].map((x) => (
          <g key={`x-${x}`}>
            <line x1={t.toSvgX(x)} y1={t.toSvgY(0)} x2={t.toSvgX(x)} y2={t.toSvgY(10)} stroke="#e2f1ef" strokeWidth="1" />
            <text x={t.toSvgX(x)} y={t.toSvgY(0) + 17} textAnchor="middle" fontSize="11" fill="#475569">
              {x}
            </text>
          </g>
        ))}
        <line x1={t.toSvgX(0)} y1={t.toSvgY(0)} x2={t.toSvgX(30) + 10} y2={t.toSvgY(0)} stroke="#334155" strokeWidth="1.6" />
        <line x1={t.toSvgX(0)} y1={t.toSvgY(0)} x2={t.toSvgX(0)} y2={t.toSvgY(10) - 10} stroke="#334155" strokeWidth="1.6" />
        <text x={t.toSvgX(30) + 6} y={t.toSvgY(0) + 4} fontSize="11" fontWeight="600" fill="#0f172a">
          t (mnt)
        </text>
        <text x={t.toSvgX(0) - 6} y={t.toSvgY(10) - 14} fontSize="11" fontWeight="600" fill="#0f172a">
          C(t) (g/L)
        </text>
        <path d={d} fill="none" stroke="#0d9488" strokeWidth="2.6" />
        <circle cx={t.toSvgX(0)} cy={t.toSvgY(4)} r="4" fill="#0d9488" />
        <text x={t.toSvgX(0) + 8} y={t.toSvgY(4) + 14} fontSize="11" fontWeight="600" fill="#0f766e">
          C(0) = 4
        </text>
      </svg>
    );
  }

  if (kind === 'q21_circle_center_point') {
    // Center P(-3, 2), passes through Q(1, 5), radius r=5 -> x in [-9, 3], y in [-4, 8]
    const t = makeTransform(-9, 3, -4, 8, 360, 360, 34);
    const cx = t.toSvgX(-3);
    const cy = t.toSvgY(2);
    const rPx = t.toSvgX(2) - t.toSvgX(-3);
    const qx = t.toSvgX(1);
    const qy = t.toSvgY(5);

    return (
      <svg
        viewBox={`0 0 ${t.width} ${t.height}`}
        className="w-full max-w-[380px] h-auto mx-auto block"
        role="img"
        aria-label="Lingkaran pada koordinat Kartesius dengan pusat P(-3, 2) dan melalui titik Q(1, 5)"
      >
        <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
        {[-8, -6, -4, -2, 0, 2].map((x) => (
          <g key={`gx-${x}`}>
            <line x1={t.toSvgX(x)} y1={t.toSvgY(-4)} x2={t.toSvgX(x)} y2={t.toSvgY(8)} stroke={x === 0 ? '#334155' : '#e2f1ef'} strokeWidth={x === 0 ? 1.5 : 1} />
            {x !== 0 && (
              <text x={t.toSvgX(x)} y={t.toSvgY(0) + 14} textAnchor="middle" fontSize="10" fill="#475569">
                {x}
              </text>
            )}
          </g>
        ))}
        {[-2, 0, 2, 4, 6].map((y) => (
          <g key={`gy-${y}`}>
            <line x1={t.toSvgX(-9)} y1={t.toSvgY(y)} x2={t.toSvgX(3)} y2={t.toSvgY(y)} stroke={y === 0 ? '#334155' : '#e2f1ef'} strokeWidth={y === 0 ? 1.5 : 1} />
            {y !== 0 && (
              <text x={t.toSvgX(0) + 10} y={t.toSvgY(y) + 4} textAnchor="start" fontSize="10" fill="#475569">
                {y}
              </text>
            )}
          </g>
        ))}
        <text x={t.toSvgX(3) + 6} y={t.toSvgY(0) + 4} fontSize="11" fontWeight="600" fill="#0f172a">
          x
        </text>
        <text x={t.toSvgX(0) + 4} y={t.toSvgY(8) - 6} fontSize="11" fontWeight="600" fill="#0f172a">
          y
        </text>

        <circle cx={cx} cy={cy} r={rPx} fill="rgba(13, 148, 136, 0.08)" stroke="#0d9488" strokeWidth="2.4" />
        <line x1={cx} y1={cy} x2={qx} y2={qy} stroke="#0f766e" strokeWidth="1.6" strokeDasharray="5 4" />
        <circle cx={cx} cy={cy} r="4.5" fill="#0f172a" />
        <circle cx={qx} cy={qy} r="4.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
        <text x={cx - 8} y={cy + 16} textAnchor="end" fontSize="11" fontWeight="700" fill="#0f172a">
          P(-3, 2)
        </text>
        <text x={qx + 7} y={qy - 7} fontSize="11" fontWeight="700" fill="#0f766e">
          Q(1, 5)
        </text>
      </svg>
    );
  }

  // q29_circle_origin: Center P(3, -4), r=5 -> passes O(0,0), Q(6,0), R(0,-8). x in [-3, 9], y in [-10, 2]
  const t = makeTransform(-3, 9, -10, 2, 360, 360, 34);
  const cx = t.toSvgX(3);
  const cy = t.toSvgY(-4);
  const rPx = t.toSvgX(8) - t.toSvgX(3);

  return (
    <svg
      viewBox={`0 0 ${t.width} ${t.height}`}
      className="w-full max-w-[380px] h-auto mx-auto block"
      role="img"
      aria-label="Lingkaran pada bidang Kartesius berpusat di P(3, -4) melewati O(0, 0), Q(6, 0), dan R(0, -8)"
    >
      <rect x="0" y="0" width={t.width} height={t.height} rx="12" fill="#fbfefe" />
      {[-2, 0, 2, 4, 6, 8].map((x) => (
        <g key={`gx-${x}`}>
          <line x1={t.toSvgX(x)} y1={t.toSvgY(-10)} x2={t.toSvgX(x)} y2={t.toSvgY(2)} stroke={x === 0 ? '#334155' : '#e2f1ef'} strokeWidth={x === 0 ? 1.5 : 1} />
          {x !== 0 && (
            <text x={t.toSvgX(x)} y={t.toSvgY(0) - 6} textAnchor="middle" fontSize="10" fill="#475569">
              {x}
            </text>
          )}
        </g>
      ))}
      {[-8, -6, -4, -2, 0].map((y) => (
        <g key={`gy-${y}`}>
          <line x1={t.toSvgX(-3)} y1={t.toSvgY(y)} x2={t.toSvgX(9)} y2={t.toSvgY(y)} stroke={y === 0 ? '#334155' : '#e2f1ef'} strokeWidth={y === 0 ? 1.5 : 1} />
          {y !== 0 && (
            <text x={t.toSvgX(0) - 6} y={t.toSvgY(y) + 4} textAnchor="end" fontSize="10" fill="#475569">
              {y}
            </text>
          )}
        </g>
      ))}
      <text x={t.toSvgX(9) + 6} y={t.toSvgY(0) + 4} fontSize="11" fontWeight="600" fill="#0f172a">
        x
      </text>
      <text x={t.toSvgX(0) + 6} y={t.toSvgY(2) - 4} fontSize="11" fontWeight="600" fill="#0f172a">
        y
      </text>

      <circle cx={cx} cy={cy} r={rPx} fill="rgba(13, 148, 136, 0.08)" stroke="#0d9488" strokeWidth="2.4" />
      <line x1={cx} y1={cy} x2={t.toSvgX(0)} y2={t.toSvgY(0)} stroke="#0f766e" strokeWidth="1.6" strokeDasharray="5 4" />
      <circle cx={cx} cy={cy} r="4.5" fill="#0f172a" />
      <circle cx={t.toSvgX(0)} cy={t.toSvgY(0)} r="4.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx={t.toSvgX(6)} cy={t.toSvgY(0)} r="4" fill="#0d9488" />
      <circle cx={t.toSvgX(0)} cy={t.toSvgY(-8)} r="4" fill="#0d9488" />

      <text x={cx + 8} y={cy + 4} fontSize="11" fontWeight="700" fill="#0f172a">
        P(3, -4)
      </text>
      <text x={t.toSvgX(0) - 8} y={t.toSvgY(0) - 8} textAnchor="end" fontSize="11" fontWeight="700" fill="#0f766e">
        O(0, 0)
      </text>
      <text x={t.toSvgX(6) + 6} y={t.toSvgY(0) + 14} fontSize="11" fontWeight="600" fill="#0f766e">
        Q(6, 0)
      </text>
      <text x={t.toSvgX(0) + 8} y={t.toSvgY(-8) + 12} fontSize="11" fontWeight="600" fill="#0f766e">
        R(0, -8)
      </text>
    </svg>
  );
};
