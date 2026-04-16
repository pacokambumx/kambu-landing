"use client"

import { Button } from "@/components/ui/button"
import { Beer } from "lucide-react"

export function Header() {
  const scrollToCTA = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Beer className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
            KAMBÚ
          </span>
        </div>

        <Button 
          onClick={scrollToCTA}
          variant="outline" 
          className="border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
        >
          Diagnóstico
        </Button>
      </div>
    </header>
  )
}
