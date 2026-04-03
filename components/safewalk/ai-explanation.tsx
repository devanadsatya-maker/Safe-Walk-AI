import { Brain, Sun, Users, ShieldCheck, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const factors = [
  {
    icon: ShieldCheck,
    label: "Crime Data",
    description: "Historical crime reports",
  },
  {
    icon: Sun,
    label: "Lighting",
    description: "Street illumination levels",
  },
  {
    icon: Users,
    label: "Crowd Density",
    description: "Pedestrian activity",
  },
  {
    icon: Clock,
    label: "Time Analysis",
    description: "Time-based safety patterns",
  },
]

export default function AIExplanation() {
  return (
    <Card className="shadow-lg border-border/50 bg-gradient-to-br from-primary/5 to-accent/5">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Brain className="w-5 h-5 text-primary" />
          How SafeWalk AI Works
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          SafeWalk AI analyzes multiple data sources in real-time to calculate a comprehensive safety score for each route, recommending the safest path instead of just the fastest.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {factors.map((factor) => {
            const Icon = factor.icon
            return (
              <div
                key={factor.label}
                className="flex items-start gap-3 p-3 rounded-lg bg-background/80 border border-border/50"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-sm text-foreground">{factor.label}</p>
                  <p className="text-xs text-muted-foreground truncate">{factor.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="pt-2 border-t border-border/50">
          <p className="text-xs text-muted-foreground italic">
            Our AI model processes thousands of data points to ensure your safety is always the priority.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
