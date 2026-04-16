import { AlertCircle } from "lucide-react"

export function ProblemSection() {
  const problems = [
    "Sabes cuánto vendes, pero no cuánto te queda",
    "Fijas precios viendo a otros, no tus números",
    "Produces sin saber el margen real por lote",
    "Compras sin entender el impacto en tus costos",
  ]

  return (
    <section className="px-4 py-20 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Estás produciendo, estás vendiendo… pero{" "}
            <span className="text-primary">no sabes si realmente estás ganando dinero.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="w-4 h-4 text-destructive" />
              </span>
              <p className="text-foreground/90 text-lg">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
