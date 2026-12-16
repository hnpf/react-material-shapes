import React, { useId } from 'react';

export type MaterialShapeName =
  | 'circle'
  | 'square'
  | 'slanted'
  | 'arch'
  | 'semicircle'
  | 'oval'
  | 'pill'
  | 'triangle'
  | 'arrow'
  | 'fan'
  | 'diamond'
  | 'clamshell'
  | 'pentagon'
  | 'gem'
  | 'very-sunny'
  | 'sunny'
  | 'cookie-4'
  | 'cookie-6'
  | 'cookie-7'
  | 'cookie-9'
  | 'cookie-12'
  | 'clover-4'
  | 'clover-8'
  | 'burst'
  | 'soft-burst'
  | 'boom'
  | 'soft-boom'
  | 'flower'
  | 'puffy'
  | 'puffy-diamond'
  | 'ghost-ish'
  | 'pixel-circle'
  | 'pixel-triangle'
  | 'bun'
  | 'heart';

interface Point {
  x: number;
  y: number;
}

function scallopPath(
  lobes: number,
  outerR: number,
  innerR: number,
  options?: { rotateDeg?: number; scaleX?: number; scaleY?: number },
): string {
  const cx = 50;
  const cy = 50;
  const steps = lobes * 2;
  const rotRad = ((options?.rotateDeg ?? 0) * Math.PI) / 180;
  const sx = options?.scaleX ?? 1;
  const sy = options?.scaleY ?? 1;
  const pts: Point[] = [];

  for (let i = 0; i < steps; i++) {
    const angle = (i * Math.PI) / lobes - Math.PI / 2 + rotRad;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push({
      x: cx + r * sx * Math.cos(angle),
      y: cy + r * sy * Math.sin(angle),
    });
  }

  let d = '';
  for (let i = 0; i < pts.length; i++) {
    const prev = pts[(i - 1 + pts.length) % pts.length];
    const curr = pts[i];
    const next = pts[(i + 1) % pts.length];
    const mx1 = (prev.x + curr.x) / 2;
    const my1 = (prev.y + curr.y) / 2;
    const mx2 = (curr.x + next.x) / 2;
    const my2 = (curr.y + next.y) / 2;
    if (i === 0) d += `M ${mx1.toFixed(1)} ${my1.toFixed(1)} `;
    d += `Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${mx2.toFixed(1)} ${my2.toFixed(1)} `;
  }
  return `${d}Z`;
}

function starPath(
  points: number,
  outerR: number,
  innerR: number,
  rotateDeg = 0,
): string {
  const cx = 50;
  const cy = 50;
  const steps = points * 2;
  const rotRad = (rotateDeg * Math.PI) / 180;
  const verts = Array.from({ length: steps }, (_, i) => {
    const a = (i * Math.PI) / points - Math.PI / 2 + rotRad;
    const r = i % 2 === 0 ? outerR : innerR;
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M ${verts.join(' L ')} Z`;
}

function roundedPolyPath(pts: Point[], radius: number): string {
  let d = '';
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const v1x = p0.x - p1.x;
    const v1y = p0.y - p1.y;
    const v2x = p2.x - p1.x;
    const v2y = p2.y - p1.y;
    const l1 = Math.hypot(v1x, v1y);
    const l2 = Math.hypot(v2x, v2y);
    const r = Math.min(radius, l1 * 0.45, l2 * 0.45);
    const ax = p1.x + (v1x / l1) * r;
    const ay = p1.y + (v1y / l1) * r;
    const bx = p1.x + (v2x / l2) * r;
    const by = p1.y + (v2y / l2) * r;
    d += i === 0 ? `M ${ax.toFixed(1)} ${ay.toFixed(1)} ` : `L ${ax.toFixed(1)} ${ay.toFixed(1)} `;
    d += `Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)} `;
  }
  return `${d}Z`;
}

function regularPolyPoints(
  sides: number,
  radius: number,
  cy = 50,
  rotateDeg = 0,
): Point[] {
  const rotRad = (rotateDeg * Math.PI) / 180;
  return Array.from({ length: sides }, (_, i) => {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2 + rotRad;
    return {
      x: 50 + radius * Math.cos(a),
      y: cy + radius * Math.sin(a),
    };
  });
}

function rotatePt(x: number, y: number, deg: number): Point {
  const rad = (deg * Math.PI) / 180;
  const dx = x - 50;
  const dy = y - 50;
  return {
    x: 50 + dx * Math.cos(rad) - dy * Math.sin(rad),
    y: 50 + dx * Math.sin(rad) + dy * Math.cos(rad),
  };
}

function rotatedEllipsePath(rx: number, ry: number, deg: number): string {
  const p1 = rotatePt(50 - rx, 50, deg);
  const p2 = rotatePt(50 + rx, 50, deg);
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${rx} ${ry} ${deg} 1 0 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} A ${rx} ${ry} ${deg} 1 0 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Z`;
}

function rotatedPillPath(halfFlatLen: number, r: number, deg: number): string {
  const tl = rotatePt(50 - halfFlatLen, 50 - r, deg);
  const tr = rotatePt(50 + halfFlatLen, 50 - r, deg);
  const br = rotatePt(50 + halfFlatLen, 50 + r, deg);
  const bl = rotatePt(50 - halfFlatLen, 50 + r, deg);
  return `M ${tl.x.toFixed(1)} ${tl.y.toFixed(1)} L ${tr.x.toFixed(1)} ${tr.y.toFixed(1)} A ${r} ${r} ${deg} 0 1 ${br.x.toFixed(1)} ${br.y.toFixed(1)} L ${bl.x.toFixed(1)} ${bl.y.toFixed(1)} A ${r} ${r} ${deg} 0 1 ${tl.x.toFixed(1)} ${tl.y.toFixed(1)} Z`;
}

function steppedPixelCirclePath(): string {
  const rows = [4, 8, 10, 10, 12, 12, 12, 12, 10, 10, 8, 4];
  const cell = 84 / 12;
  const topY = 8;
  const rightPts: Point[] = [];
  const leftPts: Point[] = [];

  rows.forEach((cols, i) => {
    const w = cols * cell;
    const xL = 50 - w / 2;
    const xR = 50 + w / 2;
    const y0 = topY + i * cell;
    const y1 = y0 + cell;
    rightPts.push({ x: xR, y: y0 }, { x: xR, y: y1 });
    leftPts.unshift({ x: xL, y: y0 }, { x: xL, y: y1 });
  });

  const all = [...rightPts, ...leftPts];
  return `M ${all.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')} Z`;
}

function steppedPixelTrianglePath(): string {
  const widths = [2, 4, 6, 8, 10, 8, 6, 4, 2];
  const cell = 80 / 9;
  const xStart = 12;
  const topY = 10;
  const rightPts: Point[] = [];

  widths.forEach((cols, i) => {
    const xR = xStart + cols * (76 / 10);
    const y0 = topY + i * cell;
    const y1 = y0 + cell;
    rightPts.push({ x: xR, y: y0 }, { x: xR, y: y1 });
  });

  return `M ${xStart} ${topY} L ${rightPts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')} L ${xStart} ${(topY + widths.length * cell).toFixed(1)} Z`;
}

export const MATERIAL_SHAPE_PATHS: Record<MaterialShapeName, string> = {
  // Row 1
  circle: 'M 50 4 A 46 46 0 1 1 49.99 4 Z',
  square:
    'M 30 2 H 70 A 28 28 0 0 1 98 30 V 70 A 28 28 0 0 1 70 98 H 30 A 28 28 0 0 1 2 70 V 30 A 28 28 0 0 1 30 2 Z',
  slanted: roundedPolyPath(
    [
      { x: 14, y: 8 },
      { x: 94, y: 8 },
      { x: 86, y: 92 },
      { x: 6, y: 92 },
    ],
    18,
  ),
  arch: 'M 4 50 A 46 46 0 0 1 96 50 V 82 A 14 14 0 0 1 82 96 H 18 A 14 14 0 0 1 4 82 Z',
  semicircle:
    'M 4 70 A 46 46 0 0 1 96 70 V 74 A 12 12 0 0 1 84 86 H 16 A 12 12 0 0 1 4 74 Z',

  // Row 2
  oval: rotatedEllipsePath(47, 29, -45),
  pill: rotatedPillPath(18, 28, -45),
  triangle: roundedPolyPath(
    [
      { x: 50, y: 6 },
      { x: 96, y: 88 },
      { x: 4, y: 88 },
    ],
    16,
  ),
  arrow:
    'M 40 16 Q 50 2 60 16 L 91 66 Q 100 84 82 86 Q 50 76 18 86 Q 0 84 9 66 Z',
  fan: 'M 18 6 H 26 A 68 68 0 0 1 94 74 V 82 A 12 12 0 0 1 82 94 H 18 A 12 12 0 0 1 6 82 V 18 A 12 12 0 0 1 18 6 Z',

  // Row 3
  diamond: roundedPolyPath(
    [
      { x: 50, y: 2 },
      { x: 88, y: 50 },
      { x: 50, y: 98 },
      { x: 12, y: 50 },
    ],
    16,
  ),
  clamshell: roundedPolyPath(
    [
      { x: 26, y: 12 },
      { x: 74, y: 12 },
      { x: 98, y: 50 },
      { x: 74, y: 88 },
      { x: 26, y: 88 },
      { x: 2, y: 50 },
    ],
    14,
  ),
  pentagon: roundedPolyPath(regularPolyPoints(5, 48, 52), 16),
  gem: roundedPolyPath(regularPolyPoints(6, 46, 50), 16),
  'very-sunny': scallopPath(8, 49, 32),

  // Row 4
  sunny: scallopPath(8, 49, 38.5),
  'cookie-4': scallopPath(4, 49, 34, { rotateDeg: 45 }),
  'cookie-6': scallopPath(6, 49, 41.5),
  'cookie-7': scallopPath(7, 49, 40.5),
  'cookie-9': scallopPath(9, 49, 42),

  // Row 5
  'cookie-12': scallopPath(12, 49, 43.5),
  'clover-4': scallopPath(4, 52, 26, { rotateDeg: 45 }),
  'clover-8': scallopPath(8, 49, 37.5, { rotateDeg: 22.5 }),
  burst: starPath(10, 49, 27, 18),
  'soft-burst': scallopPath(10, 49, 32),

  // Row 6
  boom: starPath(16, 49, 15, 11.25),
  'soft-boom': scallopPath(16, 49, 17, { rotateDeg: 11.25 }),
  flower: scallopPath(6, 49, 20, { scaleX: 0.92 }),
  puffy: scallopPath(10, 49, 38, { scaleX: 1, scaleY: 0.76, rotateDeg: 18 }),
  'puffy-diamond':
    'M 50 4 A 18 18 0 0 1 68 24 A 8 8 0 0 0 76 32 A 18 18 0 0 1 96 50 A 18 18 0 0 1 76 68 A 8 8 0 0 0 68 76 A 18 18 0 0 1 50 96 A 18 18 0 0 1 32 76 A 8 8 0 0 0 24 68 A 18 18 0 0 1 4 50 A 18 18 0 0 1 24 32 A 8 8 0 0 0 32 24 A 18 18 0 0 1 50 4 Z',

  // Row 7
  'ghost-ish':
    'M 4 48 A 46 46 0 0 1 96 48 V 80 C 96 95 78 98 66 91 C 56 85 44 85 34 91 C 22 98 4 95 4 80 Z',
  'pixel-circle': steppedPixelCirclePath(),
  'pixel-triangle': steppedPixelTrianglePath(),
  bun: 'M 28 8 H 72 A 21 21 0 0 1 72 50 A 21 21 0 0 1 72 92 H 28 A 21 21 0 0 1 28 50 A 21 21 0 0 1 28 8 Z',
  heart:
    'M 50 93 C 24 72 4 56 4 32 A 23 23 0 0 1 50 24 A 23 23 0 0 1 96 32 C 96 56 76 72 50 93 Z',
};

export const MATERIAL_SHAPE_LIST: Array<{
  id: MaterialShapeName;
  label: string;
}> = [
  { id: 'circle', label: 'Circle' },
  { id: 'square', label: 'Square' },
  { id: 'slanted', label: 'Slanted' },
  { id: 'arch', label: 'Arch' },
  { id: 'semicircle', label: 'Semicircle' },
  { id: 'oval', label: 'Oval' },
  { id: 'pill', label: 'Pill' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'arrow', label: 'Arrow' },
  { id: 'fan', label: 'Fan' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'clamshell', label: 'Clamshell' },
  { id: 'pentagon', label: 'Pentagon' },
  { id: 'gem', label: 'Gem' },
  { id: 'very-sunny', label: 'Very sunny' },
  { id: 'sunny', label: 'Sunny' },
  { id: 'cookie-4', label: '4-sided cookie' },
  { id: 'cookie-6', label: '6-sided cookie' },
  { id: 'cookie-7', label: '7-sided cookie' },
  { id: 'cookie-9', label: '9-sided cookie' },
  { id: 'cookie-12', label: '12-sided cookie' },
  { id: 'clover-4', label: '4-leaf clover' },
  { id: 'clover-8', label: '8-leaf clover' },
  { id: 'burst', label: 'Burst' },
  { id: 'soft-burst', label: 'Soft burst' },
  { id: 'boom', label: 'Boom' },
  { id: 'soft-boom', label: 'Soft boom' },
  { id: 'flower', label: 'Flower' },
  { id: 'puffy', label: 'Puffy' },
  { id: 'puffy-diamond', label: 'Puffy diamond' },
  { id: 'ghost-ish', label: 'Ghost-ish' },
  { id: 'pixel-circle', label: 'Pixel circle' },
  { id: 'pixel-triangle', label: 'Pixel triangle' },
  { id: 'bun', label: 'Bun' },
  { id: 'heart', label: 'Heart' },
];

export interface MaterialShapeProps {
  shape: MaterialShapeName;
  size?: number;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function MaterialShape({
  shape,
  size = 84,
  className = 'text-zinc-900 dark:text-pink-300',
  imageSrc,
  imageAlt = shape,
}: MaterialShapeProps) {
  const clipId = useId();
  const path = MATERIAL_SHAPE_PATHS[shape];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`shrink-0 overflow-visible ${className}`}
      aria-hidden={imageSrc ? undefined : true}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={path} />
        </clipPath>
      </defs>

      <path d={path} fill="currentColor" />

      {imageSrc && (
        <image
          href={imageSrc}
          x="0"
          y="0"
          width="100"
          height="100"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
      )}
    </svg>
  );
}

export function MaterialShapeShowcase() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 bg-indigo-100/70 dark:bg-zinc-950 rounded-3xl overflow-hidden">
      {MATERIAL_SHAPE_LIST.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center justify-center gap-4 p-6 transition-transform duration-200 hover:scale-105"
        >
          <MaterialShape
            shape={item.id}
            size={84}
            className="text-zinc-900 dark:text-zinc-100"
          />
          <span className="text-xs font-medium tracking-tight text-zinc-700 dark:text-zinc-300 text-center">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
