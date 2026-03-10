import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram, Mail } from "lucide-react"

const contactLinks = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/244900000000?text=Olá! Gostaria de saber mais sobre os seus serviços.",
    color: "bg-green-600 hover:bg-green-700",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/imcriative",
    color: "bg-pink-600 hover:bg-pink-700",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:contato@imcriative.com",
    color: "bg-primary hover:bg-primary/90",
  },
]

export function ContactCtaSection() {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Content */}
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Contato</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-2 mb-6 text-balance">
            Tem um projeto ou ideia? <br />
            <span className="text-primary">Vamos trabalhar juntos.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Entre em contato e vamos transformar suas ideias em realidade visual.
          </p>

          {/* Contact Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {contactLinks.map((link) => (
              <Button
                key={link.label}
                asChild
                size="lg"
                className={`${link.color} text-white`}
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <link.icon className="mr-2 h-5 w-5" />
                  {link.label}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
