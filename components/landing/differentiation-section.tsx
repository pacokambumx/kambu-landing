import { Zap } from "lucide-react"

export function DifferentiationSection() {
  return (
    <section className="px-4 py-20 bg-secondary/30">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-primary font-medium text-sm">Diseñado para cerveceros</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance" style={{ fontFamily: 'var(--font-heading)' }}>
          Esto no es Excel.{" "}
          <span className="text-primary">No es teoría.</span>
        </h2>
        
        <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Es un sistema diseñado específicamente para micro cervecerías artesanales, basado en la realidad del día a día.
        </p>
      </div>
    </section>
  )
}
