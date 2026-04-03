"use client"

import { Route, Clock, Shield, CheckCircle2, AlertTriangle, AlertCircle, Brain } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export interface RouteOption {
  id: string
  name: string
  distance: number
  time: number
  safetyScore: number
  recommended: boolean
}

interface RouteResultsProps {
  routes: RouteOption[]
  source: string
  destination: string
}

function getSafetyLabel(score: number): "Low" | "Medium" | "High" {
  if (score <= 40) return "Low"
  if (score <= 70) return "Medium"
  return "High"
}

function getSafetyConfig(score: number) {
  const label = getSafetyLabel(score)
  switch (label) {
    case "High":
      return {
        label,
        icon: CheckCircle2,
        color: "text-success",
        bgColor: "bg-success/10",
        borderColor: "border-success/30",
        badgeVariant: "default" as const,
        badgeClass: "bg-success text-success-foreground hover:bg-success/90",
      }
    case "Medium":
      return {
        label,
        icon: AlertTriangle,
        color: "text-warning",
        bgColor: "bg-warning/10",
        borderColor: "border-warning/30",
        badgeVariant: "secondary" as const,
        badgeClass: "bg-warning text-warning-foreground hover:bg-warning/90",
      }
    case "Low":
      return {
        label,
        icon: AlertCircle,
        color: "text-destructive",
        bgColor: "bg-destructive/10",
        borderColor: "border-destructive/30",
        badgeVariant: "destructive" as const,
        badgeClass: "",
      }
  }
}

export default function RouteResults({ routes, source, destination }: RouteResultsProps) {
  const handleRouteClick = () => {
    const mapsUrl = `https://www.google.com/maps/dir/${encodeURIComponent(source)}/${encodeURIComponent(destination)}`
    window.open(mapsUrl, "_blank")
  }

  return (
    <Card className="shadow-lg border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Brain className="w-5 h-5 text-primary" />
          AI Safety Analysis Results
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {routes.map((route) => {
          const config = getSafetyConfig(route.safetyScore)
          const SafetyIcon = config.icon

          return (
            <div
              key={route.id}
              onClick={handleRouteClick}
              className={cn(
                "relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:shadow-md",
                route.recommended
                  ? "bg-success/5 border-success shadow-sm"
                  : "bg-card border-border hover:border-primary/30"
              )}
            >
              {route.recommended && (
                <Badge className="absolute -top-2 right-3 bg-success text-success-foreground shadow-sm">
                  Recommended
                </Badge>
              )}

              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-lg text-card-foreground">
                    {route.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Route className="w-4 h-4" />
                      {route.distance.toFixed(1)} km
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {route.time} min
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium",
                      config.bgColor,
                      config.color
                    )}
                  >
                    <SafetyIcon className="w-4 h-4" />
                    <span>{route.safetyScore} ({config.label})</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Shield className="w-3 h-3" />
                    Safety Score
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
      <CardFooter className="pt-2 pb-4">
        <p className="text-xs text-muted-foreground">
          Safety scores are calculated using crime data, lighting conditions, crowd density, and time analysis.
        </p>
      </CardFooter>
    </Card>
  )
}
