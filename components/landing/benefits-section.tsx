import { Check } from "lucide-react"

export function BenefitsSection() {
  const benefits = [
    "Sabes cuánto ganas por cada cocción",
    "Identificas qué productos son rentables",
    "Tomas mejores decisiones de producción",
    "Ajustas precios con lógica",
    "Dejas de improvisar",
  ]

  return (
    <section className="px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance" style={{ fontFamily: 'var(--font-heading)' }}>
          Lo que cambia cuando entiendes{" "}
          <span className="text-primary">tu rentabilidad por lote</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-primary/40 transition-colors group"
            >
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <Check className="w-5 h-5 text-primary" />
              </span>
              <p className="text-foreground font-medium">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
