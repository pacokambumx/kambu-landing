import { Target } from "lucide-react"

export function MentalBreakSection() {
  return (
    <section className="px-4 py-24 bg-gradient-to-b from-secondary/30 to-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center">
          <Target className="w-10 h-10 text-primary" />
        </div>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-balance" style={{ fontFamily: 'var(--font-heading)' }}>
          El problema no es tu cerveza.{" "}
          <span className="text-primary">Es que no estás midiendo lo correcto.</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
          &ldquo;Tu producto puede ser bueno, pero si no entiendes tus números, estás operando a ciegas.&rdquo;
        </p>
      </div>
    </section>
  )
}
