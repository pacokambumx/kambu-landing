import { ClipboardCheck, Calculator, ListOrdered, Lightbulb } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    { 
      step: 1, 
      icon: ClipboardCheck,
      title: "Revisamos tu operación actual",
      description: "Analizamos cómo funciona tu cervecería hoy"
    },
    { 
      step: 2, 
      icon: Calculator,
      title: "Calculamos tu rentabilidad real",
      description: "Números claros de cada lote y producto"
    },
    { 
      step: 3, 
      icon: ListOrdered,
      title: "Ordenamos tus números",
      description: "Sistema simple para entender tu situación"
    },
    { 
      step: 4, 
      icon: Lightbulb,
      title: "Te llevas claridad para decidir",
      description: "Acciones concretas basadas en datos"
    },
  ]

  return (
    <section className="px-4 py-20 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
          <span className="text-primary">Cómo funciona</span>
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-border z-0" />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 mb-6 rounded-2xl bg-card border-2 border-primary/30 flex flex-col items-center justify-center">
                  <span className="text-xs text-primary font-bold mb-1">PASO {item.step}</span>
                  <item.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
