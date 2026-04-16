"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "No soy bueno con números",
      answer: "No necesitas serlo. Te entregamos todo digerido, claro y aplicable. Solo necesitas darnos tu información y nosotros hacemos el trabajo pesado."
    },
    {
      question: "Mi cervecería es muy pequeña",
      answer: "Precisamente por eso necesitas entender tus números. En operaciones pequeñas, cada peso cuenta y pequeños ajustes tienen un gran impacto."
    },
    {
      question: "Ya uso Excel",
      answer: "Excel es una herramienta genérica. Nuestro sistema está diseñado específicamente para cervecerías artesanales, con las métricas que realmente importan para tu negocio."
    },
    {
      question: "No tengo tiempo",
      answer: "Es una sesión práctica y concreta. El tiempo que inviertas hoy te ahorrará horas de decisiones incorrectas en el futuro. Además, producir sin saber si ganas o pierdes es el mayor desperdicio de tiempo."
    },
  ]

  return (
    <section className="px-4 py-20">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
          <span className="text-primary">Preguntas frecuentes</span>
        </h2>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/40"
            >
              <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
