import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function AboutPreviewSection() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="aspect-[4/5] bg-secondary rounded-lg overflow-hidden relative">
              <Image
                src="/about-profile.jpg"
                alt="Isaías - Designer Gráfico e Videomaker"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-xl font-serif font-bold text-primary-foreground">IM</span>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">Isaías</p>
                    <p className="text-muted-foreground text-sm">Huambo, Angola</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary rounded-lg -z-10" />
          </div>
          
          {/* Content */}
          <div>
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Sobre Mim</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-6">
              Olá, eu sou Isaías
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Designer gráfico e videomaker baseado em Huambo, Angola. Ajudo marcas e empresas a se destacarem através de design criativo e vídeos profissionais que captam atenção e fortalecem a presença digital.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
              Com foco em qualidade e criatividade, meu objetivo é transformar ideias em soluções visuais impactantes que comunicam a essência de cada marca.
            </p>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group">
              <Link href="/sobre">
                Conhecer mais
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
