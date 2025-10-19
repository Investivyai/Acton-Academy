"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface BlueprintCardProps {
  id: string
  title: string
  description: string
  details: string[]
  position: { x: number; y: number }
  size?: "sm" | "md" | "lg"
  variant?: "primary" | "secondary" | "accent"
  isHovered?: boolean
  isFaded?: boolean
  onHoverChange?: (hovered: boolean) => void
}

export function BlueprintCard({
  id,
  title,
  description,
  details,
  position,
  size = "md",
  variant = "primary",
  isHovered = false,
  isFaded = false,
  onHoverChange,
}: BlueprintCardProps) {
  const sizeClasses = {
    sm: "w-32 h-20",
    md: "w-40 h-24",
    lg: "w-48 h-28",
  }

  const variantClasses = {
    primary: "border-primary/50 hover:border-primary hover:bg-primary/5 border-l-4 border-l-primary",
    secondary: "border-border hover:border-primary/70 hover:bg-card border-l-4 border-l-primary",
    accent: "border-accent/50 hover:border-accent hover:bg-accent/5 border-l-4 border-l-accent",
  }

  const isBottomCard = position.y > 85

  return (
    <div
      className="absolute transition-all duration-300"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: "translate(-50%, -50%)",
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
    >
      <Card
        className={cn(
          "relative cursor-pointer border-2 transition-all duration-300 backdrop-blur-sm",
          sizeClasses[size],
          variantClasses[variant],
          isHovered && "scale-105 shadow-lg shadow-primary/20 animate-[glow-pulse_2s_ease-in-out_infinite]",
          isFaded && "opacity-20",
        )}
        style={{
          background: isHovered
            ? "linear-gradient(110deg, rgba(0, 102, 109, 0.05) 0%, rgba(0, 102, 109, 0.1) 50%, rgba(0, 102, 109, 0.05) 100%)"
            : undefined,
          backgroundSize: isHovered ? "200% 100%" : undefined,
          animation: isHovered ? "shimmer 3s linear infinite" : undefined,
        }}
      >
        <div className="flex h-full flex-col items-center justify-center p-3 text-center">
          <h3 className="text-xs font-semibold leading-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] text-muted-foreground line-clamp-2">{description}</p>
        </div>
      </Card>

      {isHovered && (
        <div
          className={cn(
            "absolute z-50 w-72 animate-in fade-in duration-200",
            isBottomCard
              ? "left-full top-1/2 ml-4 -translate-y-1/2 slide-in-from-left-2"
              : "left-1/2 top-full mt-4 -translate-x-1/2 slide-in-from-top-2",
          )}
        >
          <Card className="border-primary/50 bg-card/98 p-5 shadow-2xl backdrop-blur-sm ring-1 ring-primary/20">
            <h4 className="mb-2 text-sm font-bold text-primary">{title}</h4>
            <p className="mb-4 text-xs text-foreground/90">{description}</p>
            <div className="space-y-2">
              {details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary animate-pulse" />
                  <p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
