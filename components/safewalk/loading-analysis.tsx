"use client"

import { Brain, Shield, MapPin, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function LoadingAnalysis() {
  return (
    <Card className="shadow-lg border-border/50 overflow-hidden">
      <CardContent className="p-8">
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Animated Brain Icon */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Brain className="h-8 w-8 text-primary animate-pulse" />
            </div>
          </div>

          {/* Loading Text */}
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Analyzing route safety using AI...
            </h3>
            <p className="text-sm text-muted-foreground">
              Please wait while we evaluate the safest path for you
            </p>
          </div>

          {/* Analysis Steps */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
            <div className="flex flex-col items-center gap-2 animate-pulse">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground text-center">Crime Data</span>
            </div>
            <div className="flex flex-col items-center gap-2 animate-pulse" style={{ animationDelay: "0.2s" }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground text-center">Lighting</span>
            </div>
            <div className="flex flex-col items-center gap-2 animate-pulse" style={{ animationDelay: "0.4s" }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground text-center">Crowd Density</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-xs h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-[loading_1.5s_ease-in-out_infinite]" 
                 style={{ width: "100%", transformOrigin: "left" }} />
          </div>
        </div>
      </CardContent>

      <style jsx>{`
        @keyframes loading {
          0% {
            transform: scaleX(0);
          }
          50% {
            transform: scaleX(1);
          }
          100% {
            transform: scaleX(0);
            transform-origin: right;
          }
        }
      `}</style>
    </Card>
  )
}
