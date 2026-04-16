import { Search, Calculator, Eye, FileText, Scale } from "lucide-react"

export function SolutionSection() {
  const includes = [
    { icon: Search, text: "Análisis de tu operación" },
    { icon: Calculator, text: "Cálculo de ganancia por lote" },
    { icon: Eye, text: "Identificación de costos ocultos" },
    { icon: FileText, text: "Sistema simple de control" },
    { icon: Scale, text: "Reglas claras de decisión" },
  ]

  return (
    <section className="px-4 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Diagnóstico de Rentabilidad{" "}
            <span className="text-primary">KAMBÚ</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Te ayudamos a entender la rentabilidad real de tu cervecería de forma simple y práctica.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {includes.map((item, index) => (
            <div 
              key={index}
              className="p-6 bg-card border border-border rounded-xl text-center hover:border-primary/40 hover:bg-card/80 transition-all"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-foreground font-medium text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
