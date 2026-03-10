"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactCtaSection } from "@/components/sections/contact-cta"
import { useState } from "react"
import { X } from "lucide-react"
import Image from "next/image"

const categories = [
  { id: "all", name: "Todos" },
  { id: "design", name: "Design Gráfico" },
  { id: "logos", name: "Logos & Branding" },
  { id: "videos", name: "Vídeos" },
]

const projects = [
  {
    id: 1,
    title: "Identidade Visual Café Aurora",
    category: "logos",
    description: "Criação completa de identidade visual para cafeteria premium em Huambo.",
    tags: ["Logo", "Branding", "Papelaria"],
    image: "/portfolio/project-1.jpg",
  },
  {
    id: 2,
    title: "Campanha Digital Tech Solutions",
    category: "design",
    description: "Design de conteúdo para redes sociais e materiais digitais.",
    tags: ["Social Media", "Banners", "Posts"],
    image: "/portfolio/project-2.jpg",
  },
  {
    id: 3,
    title: "Flyer Festival de Música",
    category: "design",
    description: "Design de flyer e cartazes para evento musical em Huambo.",
    tags: ["Flyer", "Cartaz", "Evento"],
    image: "/portfolio/project-3.jpg",
  },
  {
    id: 4,
    title: "Vídeo Promocional Loja Moda",
    category: "videos",
    description: "Edição de vídeo promocional para loja de moda feminina.",
    tags: ["Edição", "Promocional", "Moda"],
    image: "/portfolio/project-4.jpg",
  },
  {
    id: 5,
    title: "Branding Restaurante Sabor",
    category: "logos",
    description: "Desenvolvimento de marca e identidade visual completa.",
    tags: ["Logo", "Menu", "Embalagem"],
    image: "/portfolio/project-5.jpg",
  },
  {
    id: 6,
    title: "Conteúdo Fitness Brand",
    category: "design",
    description: "Criação de conteúdo visual para marca de fitness.",
    tags: ["Stories", "Posts", "Reels"],
    image: "/portfolio/project-6.jpg",
  },
  {
    id: 7,
    title: "Motion Graphics Startup",
    category: "videos",
    description: "Animação e motion design para startup de tecnologia.",
    tags: ["Motion", "Animação", "Intro"],
    image: "/portfolio/project-7.jpg",
  },
  {
    id: 8,
    title: "Logo Academia Força",
    category: "logos",
    description: "Design de logo moderna e dinâmica para academia.",
    tags: ["Logo", "Fitness", "Branding"],
    image: "/portfolio/project-8.jpg",
  },
  {
    id: 9,
    title: "Social Media Clínica Saúde",
    category: "design",
    description: "Design de posts e stories para clínica médica.",
    tags: ["Social Media", "Saúde", "Posts"],
    image: "/portfolio/project-9.jpg",
  },
  {
    id: 10,
    title: "Vídeo Corporativo Empresa X",
    category: "videos",
    description: "Produção e edição de vídeo institucional.",
    tags: ["Corporativo", "Institucional", "Edição"],
    image: "/portfolio/project-10.jpg",
  },
  {
    id: 11,
    title: "Identidade Visual Boutique",
    category: "logos",
    description: "Branding completo para boutique de moda.",
    tags: ["Logo", "Etiquetas", "Sacolas"],
    image: "/portfolio/project-11.jpg",
  },
  {
    id: 12,
    title: "Cartaz Festival Gastronômico",
    category: "design",
    description: "Design de cartaz e materiais para festival de comida.",
    tags: ["Cartaz", "Flyer", "Menu"],
    image: "/portfolio/project-12.jpg",
  },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Portfólio</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mt-2 mb-6 text-balance">
              Meus Trabalhos
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Uma coleção dos meus projetos em design gráfico, identidade visual e produção de vídeo.
            </p>
          </div>
        </div>
      </section>
      
      {/* Portfolio Gallery */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-[4/3] bg-secondary rounded-lg overflow-hidden cursor-pointer"
              >
                {/* Project Image */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary text-xs uppercase tracking-wider mb-2">
                    {categories.find(c => c.id === project.category)?.name}
                  </span>
                  <h3 className="text-foreground font-semibold text-lg mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>
                
                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full">
                  <span className="text-xs text-muted-foreground">
                    {categories.find(c => c.id === project.category)?.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-card border border-border rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <span className="text-primary text-xs uppercase tracking-wider">
                  {categories.find(c => c.id === selectedProject.category)?.name}
                </span>
                <h3 className="text-xl font-serif font-bold text-foreground mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              {/* Project Image */}
              <div className="aspect-video bg-secondary rounded-lg mb-6 overflow-hidden relative">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      
      <ContactCtaSection />
      <Footer />
    </main>
  )
}
