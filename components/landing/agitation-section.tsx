import { TrendingDown, AlertTriangle, HelpCircle } from "lucide-react"

export function AgitationSection() {
  const agitations = [
    { icon: TrendingDown, text: "Un lote puede venderse bien y aún así dejarte poco margen" },
    { icon: AlertTriangle, text: "Estás perdiendo dinero sin darte cuenta" },
    { icon: HelpCircle, text: "Cada decisión sin datos es una apuesta" },
  ]

  return (
    <section className="px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-balance" style={{ fontFamily: 'var(--font-heading)' }}>
          Puedes estar trabajando más…{" "}
          <span className="text-primary">para ganar menos.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {agitations.map((item, index) => (
            <div 
              key={index}
              className="p-8 bg-card border border-border rounded-2xl hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="text-foreground/90 text-lg leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
