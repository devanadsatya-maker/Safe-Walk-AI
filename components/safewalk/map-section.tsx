import { Map } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MapSectionProps {
  location?: string
}

export default function MapSection({ location }: MapSectionProps) {
  const defaultMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497699.9973874144!2d79.87933225!3d13.047985949999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571a25b!2sChennai%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2s!4v1709800000000!5m2!1sen!2s"
  
  const mapUrl = location 
    ? `https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`
    : defaultMapUrl

  return (
    <Card className="shadow-lg border-border/50 overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Map className="w-5 h-5 text-primary" />
          Route Map
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-[4/3] w-full">
          <iframe
            src={mapUrl}
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={location ? `Google Maps - ${location}` : "Google Maps - Chennai, Tamil Nadu, India"}
          />
        </div>
      </CardContent>
    </Card>
  )
}
