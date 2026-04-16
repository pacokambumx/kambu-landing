"use client"

import { Button } from "@/components/ui/button"
import { Beer, ArrowRight } from "lucide-react"

export function FinalCTASection() {
  return (
    <section id="contacto" className="px-4 py-24 bg-secondary/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center">
          <Beer className="w-10 h-10 text-primary" />
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance" style={{ fontFamily: 'var(--font-heading)' }}>
          Tu cervecería ya está trabajando.{" "}
          <span className="text-primary">La pregunta es: ¿te está dejando dinero?</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Da el primer paso hacia una cervecería rentable.
        </p>

        <Button 
          size="lg"
          className="text-lg px-12 py-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold transition-all hover:scale-105 group"
          asChild
        >
          <a href="mailto:contacto@kambu.com?subject=Quiero%20el%20diagnóstico%20de%20rentabilidad">
            Quiero saberlo ahora
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>

        <p className="mt-8 text-muted-foreground text-sm">
          Sin compromiso. Sin letra pequeña.
        </p>
      </div>
    </section>
  )
}
