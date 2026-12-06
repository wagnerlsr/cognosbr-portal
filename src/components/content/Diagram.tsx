import type { ReactNode } from 'react'

/**
 * Toolkit de desenhos de arquitetura em SVG (vetor temático).
 * Vive no código: edita como texto, versiona no git, acompanha o dark mode e
 * as cores da marca, e fica nítido em qualquer zoom. Compõe-se com <DNode> e
 * <DEdge> dentro de um <Diagram>, usando coordenadas do viewBox.
 */

export function Diagram({
  viewBox,
  label,
  caption,
  maxW = 'max-w-2xl',
  children,
}: {
  /** viewBox do SVG, ex.: "0 0 520 300". */
  viewBox: string
  /** Descrição acessível do desenho (vai no aria-label). */
  label: string
  caption?: ReactNode
  /** Largura máxima (classe Tailwind). */
  maxW?: string
  children: ReactNode
}) {
  return (
    <figure className="my-1 overflow-x-auto rounded-xl border border-white/10 bg-ink-900/50 p-4">
      <svg
        viewBox={viewBox}
        role="img"
        aria-label={label}
        className={`mx-auto block h-auto w-full ${maxW}`}
      >
        <defs>
          <marker
            id="dgm-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" className="fill-brand-400" />
          </marker>
          <marker
            id="dgm-arrow-muted"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" className="fill-slate-500" />
          </marker>
        </defs>
        {children}
      </svg>
      {caption && (
        <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

type Tone = 'brand' | 'accent' | 'neutral'

const toneBox: Record<Tone, string> = {
  brand: 'fill-ink-800 stroke-brand-500',
  accent: 'fill-ink-800 stroke-accent-500',
  neutral: 'fill-ink-800 stroke-white/20',
}

/** Caixa (nó) com título e subtítulo opcional. (x,y) é o canto superior esquerdo. */
export function DNode({
  x,
  y,
  w = 150,
  h = 48,
  tone = 'neutral',
  title,
  sub,
}: {
  x: number
  y: number
  w?: number
  h?: number
  tone?: Tone
  title: string
  sub?: string
}) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} strokeWidth={1.5} className={toneBox[tone]} />
      <text
        x={cx}
        y={sub ? cy - 3 : cy + 4}
        textAnchor="middle"
        className="fill-white text-[13px] font-semibold"
      >
        {title}
      </text>
      {sub && (
        <text x={cx} y={cy + 12} textAnchor="middle" className="fill-slate-400 text-[10px]">
          {sub}
        </text>
      )}
    </g>
  )
}

/** Seta/conexão. `d` é um path SVG (ex.: "M10,10 L90,10" ou com curva Q). */
export function DEdge({
  d,
  label,
  labelX,
  labelY,
  anchor = 'middle',
  muted = false,
  dashed = false,
  biDir = false,
}: {
  d: string
  label?: string
  labelX?: number
  labelY?: number
  anchor?: 'start' | 'middle' | 'end'
  muted?: boolean
  dashed?: boolean
  /** Seta nas duas pontas (ex.: serviço que publica e consome do broker). */
  biDir?: boolean
}) {
  const marker = `url(#${muted ? 'dgm-arrow-muted' : 'dgm-arrow'})`
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeWidth={1.5}
        markerEnd={marker}
        markerStart={biDir ? marker : undefined}
        className={`${muted ? 'stroke-slate-500' : 'stroke-brand-400'} ${
          dashed ? '[stroke-dasharray:5_4]' : ''
        }`}
      />
      {label && (
        <text x={labelX} y={labelY} textAnchor={anchor} className="fill-slate-300 text-[10px]">
          {label}
        </text>
      )}
    </g>
  )
}

/** Rótulo de texto solto no desenho (anotação, legenda interna). */
export function DText({
  x,
  y,
  anchor = 'middle',
  muted = false,
  children,
}: {
  x: number
  y: number
  anchor?: 'start' | 'middle' | 'end'
  muted?: boolean
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className={`${muted ? 'fill-slate-500' : 'fill-slate-300'} text-[10px]`}
    >
      {children}
    </text>
  )
}
