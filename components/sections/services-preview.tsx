import { Palette, Video, Camera, Share2 } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Design Gráfico",
    description: "Criação de flyers, cartazes, identidades visuais e design para redes sociais.",
  },
  {
    icon: Video,
    title: "Edição de Vídeo",
    description: "Edição profissional para conteúdos digitais, publicidade e redes sociais.",
  },
  {
    icon: Camera,
    title: "Filmagem",
    description: "Captação de vídeos para marcas, eventos e projetos criativos.",
  },
  {
    icon: Share2,
    title: "Social Media Design",
    description: "Conteúdo visual estratégico para Instagram e outras plataformas.",
  },
]

export function ServicesPreviewSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Serviços</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            O que eu faço
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Soluções criativas completas para elevar a presença visual da sua marca.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
