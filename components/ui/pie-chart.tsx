"use client";

import { motion } from "framer-motion";

type Slice = {
  label: string;
  percentage: number;
  color: string;
};

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    "M",
    cx,
    cy,
    "L",
    start.x,
    start.y,
    "A",
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
    "Z",
  ].join(" ");
}

export function PieChart({
  data,
  size = 280,
}: {
  data: readonly Slice[];
  size?: number;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 8;
  let cumulative = 0;

  return (
    <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-12">
      <div className="relative shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {data.map((slice, i) => {
            const startAngle = cumulative;
            const sweep = (slice.percentage / 100) * 360;
            cumulative += sweep;
            return (
              <motion.path
                key={slice.label}
                d={describeArc(cx, cy, radius, startAngle, startAngle + sweep)}
                fill={slice.color}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                stroke="#030305"
                strokeWidth={2}
              />
            );
          })}
          <circle cx={cx} cy={cy} r={radius * 0.55} fill="#030305" />
          <text
            x={cx}
            y={cy - 8}
            textAnchor="middle"
            className="fill-white font-display text-lg font-bold"
            style={{ fontSize: 18 }}
          >
            1B
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            className="fill-white/50"
            style={{ fontSize: 11 }}
          >
            Total Supply
          </text>
        </svg>
      </div>

      <ul className="grid w-full gap-3 sm:grid-cols-2">
        {data.map((slice) => (
          <li
            key={slice.label}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: slice.color }}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-white/80">{slice.label}</p>
            </div>
            <span className="font-mono text-sm font-semibold text-neon-cyan">
              {slice.percentage}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
