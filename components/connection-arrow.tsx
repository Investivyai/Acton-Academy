"use client"

interface ConnectionArrowProps {
  from: { x: number; y: number }
  to: { x: number; y: number }
  variant?: "primary" | "secondary" | "accent"
}

export function ConnectionArrow({ from, to, variant = "primary" }: ConnectionArrowProps) {
  const variantColors = {
    primary: "#00666d",
    secondary: "#ffffff40",
    accent: "#00666d80",
  }

  const color = variantColors[variant]

  const isVertical = Math.abs(from.x - to.x) < 50

  let pathD: string

  if (isVertical) {
    // Straight vertical line
    pathD = `M ${from.x} ${from.y} L ${to.x} ${to.y}`
  } else {
    // Gentle S-curve for non-vertical connections
    const midY = (from.y + to.y) / 2
    pathD = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`
  }

  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }}>
      <defs>
        <marker id={`arrowhead-${variant}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill={color} />
        </marker>
      </defs>
      <path
        d={pathD}
        stroke={color}
        strokeWidth="2"
        fill="none"
        markerEnd={`url(#arrowhead-${variant})`}
        className="animate-in fade-in duration-1000"
        style={{
          strokeDasharray: "5,5",
          animation: "dash 20s linear infinite",
        }}
      />
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
      `}</style>
    </svg>
  )
}
