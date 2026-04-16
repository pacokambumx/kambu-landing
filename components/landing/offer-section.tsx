"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function OfferSection() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="oferta" className="px-4 py-24 bg-gradient-to-b from-secondary/30 to-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
          Deja de operar{" "}
          <span className="text-primary">a ciegas</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          En una sesión práctica vas a entender si tu cervecería es rentable y qué decisiones tomar.
        </p>

        <Button 
          onClick={scrollToContact}
          size="lg"
          className="text-lg px-10 py-7 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all hover:scale-105 group"
        >
          Quiero entender mi rentabilidad
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </section>
  )
}
