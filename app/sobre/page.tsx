import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactCtaSection } from "@/components/sections/contact-cta"
import { Palette, Video, Camera, Share2, Sparkles } from "lucide-react"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sobre | I.M CRIATIVE",
  description: "Conheça Isaías, designer gráfico e videomaker em Huambo, Angola. Transformando ideias em design impactante e vídeos profissionais.",
}

const skills = [
  { icon: Palette, name: "Design gráfico" },
  { icon: Sparkles, name: "Identidade visual" },
  { icon: Video, name: "Edição de vídeo" },
  { icon: Camera, name: "Filmagem" },
  { icon: Share2, name: "Social media design" },
]

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Sobre</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mt-2 mb-6 text-balance">
              Sobre Isaías
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Designer gráfico e videomaker apaixonado por criatividade e comunicação visual.
            </p>
          </div>
        </div>
      </section>
      
      {/* About Content */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[3/4] bg-secondary rounded-lg overflow-hidden relative">
                <Image
                  src="/about-profile.jpg"
                  alt="Isaías - Designer Gráfico e Videomaker"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-2xl font-serif font-bold text-primary-foreground">IM</span>
                  </div>
                </div>
              </div>
              {/* Decorative border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary rounded-lg -z-10" />
            </div>
            
            {/* Content */}
            <div className="lg:py-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                Minha História
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-pretty">
                  Sou designer gráfico e videomaker apaixonado por criatividade e comunicação visual. 
                  Trabalho ajudando marcas, empresas e empreendedores a criar uma presença visual forte 
                  e profissional.
                </p>
                <p className="text-pretty">
                  Meu foco é transformar ideias em designs impactantes e vídeos que contam histórias e 
                  conectam marcas ao seu público. Cada projeto é uma oportunidade de criar algo único 
                  que representa a essência de cada cliente.
                </p>
                <p className="text-pretty">
                  Baseado em Huambo, Angola, tenho o privilégio de trabalhar com clientes locais e 
                  internacionais, sempre buscando entregar resultados que superem expectativas e 
                  ajudem a construir marcas memoráveis.
                </p>
              </div>
              
              {/* Skills */}
              <div className="mt-12">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Habilidades
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full"
                    >
                      <skill.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Projetos Concluídos" },
              { number: "30+", label: "Clientes Satisfeitos" },
              { number: "5+", label: "Anos de Experiência" },
              { number: "100%", label: "Dedicação" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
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
