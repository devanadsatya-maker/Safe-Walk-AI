"use client"

import { useState } from "react"
import { MapPin, Clock, Navigation, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SearchFormProps {
  onSubmit: (source: string, destination: string, travelTime: string) => void
  isLoading: boolean
}

export default function SearchForm({ onSubmit, isLoading }: SearchFormProps) {
  const [source, setSource] = useState("")
  const [destination, setDestination] = useState("")
  const [travelTime, setTravelTime] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(source, destination, travelTime || "now")
  }

  return (
    <Card className="shadow-lg border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Navigation className="w-5 h-5 text-primary" />
          Plan Your Safe Journey
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-success" />
              Source Location
            </label>
            <Input
              placeholder="Enter starting point..."
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="bg-secondary/50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-destructive" />
              Destination
            </label>
            <Input
              placeholder="Enter destination..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="bg-secondary/50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Travel Time
            </label>
            <Select value={travelTime} onValueChange={setTravelTime}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue placeholder="Select travel time..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="now">Now</SelectItem>
                <SelectItem value="morning">Morning (6 AM - 12 PM)</SelectItem>
                <SelectItem value="afternoon">Afternoon (12 PM - 6 PM)</SelectItem>
                <SelectItem value="evening">Evening (6 PM - 10 PM)</SelectItem>
                <SelectItem value="night">Night (10 PM - 6 AM)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyzing Routes...
              </>
            ) : (
              <>
                <Navigation className="w-5 h-5 mr-2" />
                Find Safe Route
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
