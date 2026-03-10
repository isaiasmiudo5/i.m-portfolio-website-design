import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { MapPin, MessageCircle, Mail, Instagram, ExternalLink, Send } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contato | Isaias M Studio",
  description: "Entre em contato com Isaias M Studio para serviços de design gráfico e videomaker em Luanda, Angola.",
}

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+244 900 000 000",
    href: "https://wa.me/244900000000",
    description: "Resposta rápida em horário comercial",
  },
  {
    icon: Mail,
    title: "Email",
    value: "contato@isaiasms.com",
    href: "mailto:contato@isaiasms.com",
    description: "Para propostas e orçamentos detalhados",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "@isaiasms",
    href: "https://instagram.com/isaiasms",
    description: "Acompanhe meus trabalhos recentes",
  },
  {
    icon: ExternalLink,
    title: "Behance",
    value: "behance.net/isaiasms",
    href: "https://behance.net/isaiasms",
    description: "Portfólio completo e cases",
  },
]

export default function ContatoPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Contato</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mt-2 mb-6 text-balance">
              Vamos trabalhar juntos
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Se você precisa de design profissional ou edição de vídeo para sua marca, entre em contato comigo.
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Content */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">
                Informações de Contato
              </h2>
              
              {/* Location */}
              <div className="flex items-start gap-4 mb-8 pb-8 border-b border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Localização</h3>
                  <p className="text-muted-foreground">Luanda, Angola</p>
                </div>
              </div>
              
              {/* Contact Methods */}
              <div className="space-y-6">
                {contactMethods.map((method) => (
                  <a
                    key={method.title}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                      <method.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-semibold mb-0.5">{method.title}</h3>
                      <p className="text-primary mb-1">{method.value}</p>
                      <p className="text-muted-foreground text-sm">{method.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-background rounded-2xl p-8 border border-border">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2">
                Enviar Mensagem
              </h2>
              <p className="text-muted-foreground mb-8">
                Preencha o formulário e entrarei em contato em breve.
              </p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                    placeholder="Assunto da mensagem"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Serviço de Interesse
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="design">Design Gráfico</option>
                    <option value="video">Edição de Vídeo</option>
                    <option value="filmagem">Filmagem</option>
                    <option value="social">Social Media Design</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                    placeholder="Descreva seu projeto ou ideia..."
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group">
                  <Send className="mr-2 h-4 w-4" />
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
