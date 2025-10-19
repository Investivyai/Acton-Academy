"use client"

import { useState } from "react"
import { BlueprintCard } from "@/components/blueprint-card"
import { ConnectionArrow } from "@/components/connection-arrow"

const blueprintData = [
  {
    id: "interaction",
    title: "Interaction Layer",
    description: "Multi-channel access points",
    details: [
      "Web/App interface for students and teachers",
      "QR codes in library for quick access",
      "LMS sidebar integration (Canvas, Google Classroom)",
      "Kiosk mode for public spaces",
    ],
    position: { x: 50, y: 5 },
    size: "lg" as const,
    variant: "primary" as const,
  },
  {
    id: "voice-io",
    title: "Voice/Text IO",
    description: "Natural language interface",
    details: [
      "Voice input for accessibility",
      "Text-based chat interface",
      "Multi-turn conversation support",
      "Context-aware responses",
    ],
    position: { x: 25, y: 18 },
    size: "md" as const,
    variant: "secondary" as const,
  },
  {
    id: "vision-io",
    title: "Vision IO",
    description: "Visual content processing",
    details: [
      "Worksheet and photo scanning",
      "Diagram interpretation",
      "Handwriting recognition",
      "Math equation parsing",
    ],
    position: { x: 75, y: 18 },
    size: "md" as const,
    variant: "secondary" as const,
  },
  {
    id: "core-engine",
    title: "Core Tutor Engine",
    description: "Orchestration & routing",
    details: [
      "LLM-powered reasoning and responses",
      "Tool selection and routing",
      "Pedagogy enforcement (Socratic method)",
      "Turn-by-turn orchestration",
    ],
    position: { x: 50, y: 32 },
    size: "lg" as const,
    variant: "primary" as const,
  },
  {
    id: "school-brain",
    title: "School Brain",
    description: "Columbus School for Girls-specific knowledge",
    details: [
      "Curriculum and syllabi alignment",
      "Grading rubrics and policies",
      "Reading lists and resources",
      "School tone and values",
    ],
    position: { x: 25, y: 48 },
    size: "md" as const,
    variant: "accent" as const,
  },
  {
    id: "student-twin",
    title: "Student Twin",
    description: "Personalized learner model",
    details: [
      "Individual learning profile and pace",
      "Mastery tracking by concept",
      "Accommodation support (IEP, 504)",
      "Goal setting and progress",
    ],
    position: { x: 75, y: 48 },
    size: "md" as const,
    variant: "accent" as const,
  },
  {
    id: "knowledge-systems",
    title: "Knowledge Systems",
    description: "RAG + Graph + Tools",
    details: [
      "Document index (syllabi, rubrics, readings)",
      "Knowledge graph (concept maps, standards)",
      "Tool APIs: Calculator, Code runner, Wolfram",
      "GeoGebra, Desmos, scoped search",
    ],
    position: { x: 25, y: 64 },
    size: "md" as const,
    variant: "secondary" as const,
  },
  {
    id: "learning-store",
    title: "Learning Record Store",
    description: "Event tracking & analytics",
    details: [
      "Time-stamped learning events",
      "Quiz results and attempts",
      "Mastery level tracking",
      "Engagement and pace signals",
    ],
    position: { x: 75, y: 64 },
    size: "md" as const,
    variant: "secondary" as const,
  },
  {
    id: "lms-connector",
    title: "LMS Connector",
    description: "Canvas/Google integration",
    details: [
      "Roster and assignment sync",
      "Due date integration",
      "Grade write-back (optional)",
      "Class structure import",
    ],
    position: { x: 25, y: 80 },
    size: "sm" as const,
    variant: "secondary" as const,
  },
  {
    id: "sis-connector",
    title: "SIS Connector",
    description: "PowerSchool integration",
    details: [
      "Student roster and demographics",
      "IEP and 504 flags",
      "Grade level and course data",
      "Guardian contact information",
    ],
    position: { x: 75, y: 80 },
    size: "sm" as const,
    variant: "secondary" as const,
  },
  {
    id: "admin-console",
    title: "Admin Console",
    description: "Analytics & management",
    details: [
      "Teacher dashboards and KPIs",
      "Cohort insights and trends",
      "Content authoring tools",
      "A/B testing and pilots",
    ],
    position: { x: 25, y: 93 },
    size: "sm" as const,
    variant: "secondary" as const,
  },
  {
    id: "safety-guardrail",
    title: "Safety/Guardrail",
    description: "Policy & compliance",
    details: [
      "FERPA compliance and data protection",
      "Content filtering and moderation",
      "Academic integrity enforcement",
      "Teacher override controls",
    ],
    position: { x: 75, y: 93 },
    size: "sm" as const,
    variant: "secondary" as const,
  },
]

const connections = [
  // Layer 1: Interaction to IO
  { from: "interaction", to: "voice-io", variant: "primary" as const },
  { from: "interaction", to: "vision-io", variant: "primary" as const },

  // Layer 2: IO to Core Engine
  { from: "voice-io", to: "core-engine", variant: "primary" as const },
  { from: "vision-io", to: "core-engine", variant: "primary" as const },

  // Layer 3: Core Engine to Brain/Twin
  { from: "core-engine", to: "school-brain", variant: "accent" as const },
  { from: "core-engine", to: "student-twin", variant: "accent" as const },

  // Layer 4: Brain/Twin to Systems/Store
  { from: "school-brain", to: "knowledge-systems", variant: "secondary" as const },
  { from: "student-twin", to: "learning-store", variant: "secondary" as const },

  // Layer 5: Systems/Store to Connectors
  { from: "knowledge-systems", to: "lms-connector", variant: "secondary" as const },
  { from: "learning-store", to: "sis-connector", variant: "secondary" as const },

  // Layer 6: Connectors to Console/Guardrail
  { from: "lms-connector", to: "admin-console", variant: "secondary" as const },
  { from: "sis-connector", to: "safety-guardrail", variant: "secondary" as const },
]

export default function BlueprintPage() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  const getCardCenter = (cardId: string) => {
    const card = blueprintData.find((c) => c.id === cardId)
    if (!card) return { x: 0, y: 0 }

    const containerWidth = 1200
    const containerHeight = 1200

    return {
      x: (card.position.x / 100) * containerWidth,
      y: (card.position.y / 100) * containerHeight,
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background p-8">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 animate-pulse rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 animate-pulse rounded-full bg-primary/5 blur-3xl delay-1000" />
        <div className="absolute bottom-20 left-1/2 h-96 w-96 animate-pulse rounded-full bg-primary/5 blur-3xl delay-500" />
      </div>

      {/* Header */}
      <div className="relative z-10 mb-12 text-center">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-foreground">Columbus School for Girls AI Platform</h1>
        <p className="text-lg text-muted-foreground">Two-tier personalization system: The School Brain &amp; The Student Twin.</p>
        <p className="mt-4 text-sm text-primary drop-shadow-[0_0_8px_rgba(0,102,109,0.5)]">
          Hover over components to explore the system
        </p>
      </div>

      {/* Blueprint Container */}
      <div className="relative mx-auto h-[1200px] w-full max-w-7xl">
        {/* Connection Arrows */}
        {connections.map((conn, idx) => {
          const from = getCardCenter(conn.from)
          const to = getCardCenter(conn.to)
          return <ConnectionArrow key={idx} from={from} to={to} variant={conn.variant} />
        })}

        {/* Blueprint Cards */}
        {blueprintData.map((card) => (
          <BlueprintCard
            key={card.id}
            {...card}
            isHovered={hoveredCard === card.id}
            isFaded={hoveredCard !== null && hoveredCard !== card.id}
            onHoverChange={(hovered) => setHoveredCard(hovered ? card.id : null)}
          />
        ))}
      </div>

      {/* Footer Info */}
      <div className="relative z-10 mt-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-primary/30 bg-card/50 p-4 backdrop-blur-sm">
          <h3 className="mb-2 text-sm font-semibold text-primary">Tier 1: School Brain</h3>
          <p className="text-xs text-muted-foreground">
            Columbus School for Girls-specific knowledge: curricula, rubrics, policies, and institutional tone
          </p>
        </div>
        <div className="rounded-lg border border-primary/30 bg-card/50 p-4 backdrop-blur-sm">
          <h3 className="mb-2 text-sm font-semibold text-primary">Tier 2: Student Twin</h3>
          <p className="text-xs text-muted-foreground">
            Personalized learner model: pace, mastery, accommodations, and learning goals
          </p>
        </div>
        <div className="rounded-lg border border-primary/30 bg-card/50 p-4 backdrop-blur-sm">
          <h3 className="mb-2 text-sm font-semibold text-primary">Key Metrics</h3>
          <p className="text-xs text-muted-foreground">
            20-40 min/week teacher time saved • +10-20% mastery lift • FERPA compliant
          </p>
        </div>
      </div>
    </main>
  )
}
