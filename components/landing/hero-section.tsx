"use client"

import { Button } from "@/components/ui/button"
import { Beer, TrendingUp, DollarSign, BarChart3 } from "lucide-react"

export function HeroSection() {
  const scrollToCTA = () => {
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Content */}
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="text-foreground">Tu cerveza puede ser buena… pero </span>
            <span className="text-primary">¿sabes si tu cervecería es rentable?</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-pretty">
            Descubre exactamente cuánto ganas (o pierdes) por lote y deja de tomar decisiones a ciegas.
          </p>

          <ul className="space-y-4">
            {[
              { icon: DollarSign, text: "Calcula tu ganancia real por cocción" },
              { icon: TrendingUp, text: "Detecta dónde se te está yendo el dinero" },
              { icon: BarChart3, text: "Toma decisiones con datos, no con intuición" },
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-lg text-foreground/90">
                <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>

          <Button 
            onClick={scrollToCTA}
            size="lg" 
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all hover:scale-105"
          >
            Quiero saber si mi cervecería es rentable
          </Button>
        </div>

        {/* Visual Element */}
        <div className="relative hidden lg:block">
          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* Main beer icon with chart overlay */}
            <div className="absolute inset-0 bg-card border border-border rounded-3xl p-8 flex items-center justify-center">
              <div className="relative">
                <Beer className="w-48 h-48 text-primary/80" strokeWidth={1} />
                {/* Overlay chart element */}
                <div className="absolute -bottom-4 -right-4 bg-secondary border border-border rounded-xl p-4">
                  <BarChart3 className="w-16 h-16 text-primary" />
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-xl px-4 py-2 font-bold text-sm animate-pulse">
              +32% margen
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-4 py-2 text-sm text-muted-foreground">
              Costo real/litro
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
