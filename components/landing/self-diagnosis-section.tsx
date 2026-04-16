"use client"

import { HelpCircle } from "lucide-react"

export function SelfDiagnosisSection() {
  const questions = [
    "¿Sabes cuánto ganas por cada lote?",
    "¿Conoces tu costo real por litro?",
    "¿Tus precios están basados en datos o intuición?",
  ]

  return (
    <section className="px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
          <span className="text-primary">Responde esto:</span>
        </h2>

        <div className="space-y-4 mb-10">
          {questions.map((question, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-colors"
            >
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-primary" />
              </span>
              <p className="text-lg text-foreground">{question}</p>
            </div>
          ))}
        </div>

        <div className="text-center p-8 bg-primary/10 border border-primary/30 rounded-2xl">
          <p className="text-xl md:text-2xl text-foreground font-medium">
            Si dudaste en alguna,{" "}
            <span className="text-primary font-bold">estás perdiendo dinero sin verlo.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
