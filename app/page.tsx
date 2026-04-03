"use client"

import { useState } from "react"
import Header from "@/components/safewalk/header"
import SearchForm from "@/components/safewalk/search-form"
import MapSection from "@/components/safewalk/map-section"
import RouteResults, { type RouteOption } from "@/components/safewalk/route-results"
import AIExplanation from "@/components/safewalk/ai-explanation"
import LoadingAnalysis from "@/components/safewalk/loading-analysis"

function getTimeAdjustment(travelTime: string): number {
  switch (travelTime) {
    case "morning":
      return 20 // Safest - good lighting, more people around
    case "afternoon":
      return 0 // Normal - baseline scores
    case "evening":
      return -10 // Slightly risky - reduced visibility
    case "night":
      return -25 // Most risky - low visibility, fewer people
    case "now":
    default:
      return 0 // Default to normal
  }
}

function clampScore(score: number): number {
  return Math.max(0, Math.min(100, score))
}

function generateRandomRoutes(travelTime: string): RouteOption[] {
  const timeAdjustment = getTimeAdjustment(travelTime)
  
  // Define distinct routes with clear trade-offs
  // Route A: Fastest & Shortest but Less Safe
  const routeA: RouteOption = {
    id: "a",
    name: "Route A",
    distance: 1.2 + Math.random() * 0.3, // 1.2-1.5 km (shortest)
    time: 12 + Math.floor(Math.random() * 3), // 12-14 minutes
    safetyScore: clampScore(30 + Math.floor(Math.random() * 11) + timeAdjustment), // 30-40 base (low)
    recommended: false,
  }
  
  // Route B: Balanced - Medium Distance & Medium Safety
  const routeB: RouteOption = {
    id: "b",
    name: "Route B",
    distance: 1.8 + Math.random() * 0.3, // 1.8-2.1 km (medium)
    time: 16 + Math.floor(Math.random() * 3), // 16-18 minutes
    safetyScore: clampScore(55 + Math.floor(Math.random() * 11) + timeAdjustment), // 55-65 base (medium)
    recommended: false,
  }
  
  // Route C: Longest but Safest
  const routeC: RouteOption = {
    id: "c",
    name: "Route C",
    distance: 2.5 + Math.random() * 0.4, // 2.5-2.9 km (longest)
    time: 20 + Math.floor(Math.random() * 3), // 20-22 minutes
    safetyScore: clampScore(80 + Math.floor(Math.random() * 11) + timeAdjustment), // 80-90 base (high)
    recommended: true, // Route C is always recommended due to highest safety
  }
  
  // Round distances to 1 decimal place for cleaner display
  routeA.distance = Math.round(routeA.distance * 10) / 10
  routeB.distance = Math.round(routeB.distance * 10) / 10
  routeC.distance = Math.round(routeC.distance * 10) / 10
  
  return [routeA, routeB, routeC]
}

export default function Home() {
  const [showRoutes, setShowRoutes] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [mapLocation, setMapLocation] = useState<string>("")
  const [routes, setRoutes] = useState<RouteOption[]>([])
  const [source, setSource] = useState<string>("")
  const [destination, setDestination] = useState<string>("")

  const handleFindRoute = (sourceInput: string, destinationInput: string, travelTime: string) => {
    setShowRoutes(false)
    setIsLoading(true)
    // Append "Tamil Nadu, India" for better location accuracy
    const enhancedSource = `${sourceInput}, Tamil Nadu, India`
    const enhancedDestination = `${destinationInput}, Tamil Nadu, India`
    setMapLocation(enhancedSource)
    setSource(enhancedSource)
    setDestination(enhancedDestination)
    // Simulate AI processing
    setTimeout(() => {
      const newRoutes = generateRandomRoutes(travelTime)
      setRoutes(newRoutes)
      setIsLoading(false)
      setShowRoutes(true)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <SearchForm onSubmit={handleFindRoute} isLoading={isLoading} />
            {isLoading && <LoadingAnalysis />}
            {showRoutes && !isLoading && <RouteResults routes={routes} source={source} destination={destination} />}
          </div>
          <div className="space-y-6">
            <MapSection location={mapLocation} />
            {showRoutes && !isLoading && <AIExplanation />}
          </div>
        </div>
      </div>
    </main>
  )
}
