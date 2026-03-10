import { Sparkles, Target, Award, TrendingUp } from "lucide-react"

const differentials = [
  {
    icon: Sparkles,
    title: "Design criativo e moderno",
    description: "Soluções visuais únicas que se destacam no mercado.",
  },
  {
    icon: Target,
    title: "Comunicação visual estratégica",
    description: "Design pensado para alcançar os objetivos da sua marca.",
  },
  {
    icon: Award,
    title: "Entrega profissional",
    description: "Qualidade premium em cada projeto entregue.",
  },
  {
    icon: TrendingUp,
    title: "Foco em destacar marcas",
    description: "Transformo sua visão em resultados visuais impactantes.",
  },
]

export function DifferentialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Diferenciais</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            Por que trabalhar comigo?
          </h2>
        </div>

        {/* Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentials.map((item, index) => (
            <div key={item.title} className="text-center group">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300">
                <item.icon className="w-9 h-9 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
