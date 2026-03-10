import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactCtaSection } from "@/components/sections/contact-cta"
import { Button } from "@/components/ui/button"
import { Palette, Video, Camera, Share2, Check, ArrowRight } from "lucide-react"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Serviços | I.M CRIATIVE",
  description: "Serviços de design gráfico, edição de vídeo, filmagem e social media design em Huambo, Angola.",
}

const services = [
  {
    icon: Palette,
    title: "Design Gráfico",
    description: "Criação de materiais visuais profissionais para empresas e marcas. Desde identidades visuais completas até peças individuais de comunicação.",
    image: "/services/design.jpg",
    features: [
      "Criação de flyers e cartazes",
      "Design de cartões de visita",
      "Banners e materiais promocionais",
      "Embalagens e rótulos",
      "Materiais para impressão",
    ],
  },
  {
    icon: Video,
    title: "Edição de Vídeo",
    description: "Produção e edição de vídeos criativos para redes sociais e publicidade. Transformo footage bruto em conteúdo profissional e envolvente.",
    image: "/services/video.jpg",
    features: [
      "Edição profissional de vídeos",
      "Correção de cor e grading",
      "Adição de efeitos e transições",
      "Sincronização de áudio",
      "Legendas e gráficos",
    ],
  },
  {
    icon: Camera,
    title: "Filmagem",
    description: "Captação de imagens para conteúdo digital e projetos audiovisuais. Equipamento profissional para resultados de alta qualidade.",
    image: "/services/filming.jpg",
    features: [
      "Vídeos promocionais",
      "Cobertura de eventos",
      "Conteúdo para redes sociais",
      "Entrevistas e depoimentos",
      "Vídeos institucionais",
    ],
  },
  {
    icon: Share2,
    title: "Social Media Design",
    description: "Criação de conteúdo visual estratégico para redes sociais. Design que engaja e converte seguidores em clientes.",
    image: "/services/social.jpg",
    features: [
      "Posts para Instagram e Facebook",
      "Design de Stories e Reels",
      "Templates personalizados",
      "Capas e highlights",
      "Calendário visual de conteúdo",
    ],
  },
]

export default function ServicosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Serviços</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mt-2 mb-6 text-balance">
              Serviços Criativos
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Soluções completas em design e vídeo para elevar a presença visual da sua marca.
            </p>
          </div>
        </div>
      </section>
      
      {/* Services Detail */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image/Visual Side */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-[4/3] bg-secondary rounded-lg overflow-hidden relative">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-background/20 to-transparent" />
                  </div>
                  {/* Decorative border */}
                  <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary/30 rounded-lg -z-10" />
                </div>
                
                {/* Content Side */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
                    <service.icon className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary font-medium">Serviço</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                    <a href="https://wa.me/244900000000?text=Olá! Gostaria de solicitar um orçamento." target="_blank" rel="noopener noreferrer">
                      Solicitar orçamento
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Processo</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
              Como Trabalho
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Um processo simples e eficiente para entregar resultados de qualidade.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Briefing", desc: "Entendo suas necessidades e objetivos" },
              { step: "02", title: "Proposta", desc: "Apresento ideias e orçamento" },
              { step: "03", title: "Execução", desc: "Desenvolvo o projeto com qualidade" },
              { step: "04", title: "Entrega", desc: "Entrego o projeto finalizado" },
            ].map((item, index) => (
              <div key={item.step} className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <span className="text-xl font-serif font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
                
                {/* Connector line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <ContactCtaSection />
      <Footer />
    </main>
  )
}
