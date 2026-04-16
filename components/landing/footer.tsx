import { Beer } from "lucide-react"

export function Footer() {
  return (
    <footer className="px-4 py-12 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Beer className="w-4 h-4 text-primary" />
          </div>
          <span className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
            KAMBÚ
          </span>
        </div>

        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} KAMBÚ. Diagnóstico de rentabilidad para cervecerías artesanales.
        </p>
      </div>
    </footer>
  )
}
