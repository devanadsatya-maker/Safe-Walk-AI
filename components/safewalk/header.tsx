import { Shield, MapPin } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-foreground/10 backdrop-blur">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">SafeWalk AI</h1>
              <MapPin className="w-5 h-5 opacity-80" />
            </div>
            <p className="text-sm opacity-90">AI-Based Safe Route Recommendation System</p>
          </div>
        </div>
      </div>
    </header>
  )
}
