"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

const categories = ["Todos", "Logos", "Flyers", "Social Media", "Vídeos"]

const projects = [
  {
    id: 1,
    title: "Identidade Visual - Café Aurora",
    category: "Logos",
    image: "/portfolio/project-1.jpg",
  },
  {
    id: 2,
    title: "Campanha Digital - Tech Solutions",
    category: "Social Media",
    image: "/portfolio/project-2.jpg",
  },
  {
    id: 3,
    title: "Flyer Evento - Music Festival",
    category: "Flyers",
    image: "/portfolio/project-3.jpg",
  },
  {
    id: 4,
    title: "Vídeo Promocional - Loja Moda",
    category: "Vídeos",
    image: "/portfolio/project-4.jpg",
  },
  {
    id: 5,
    title: "Branding - Restaurante Sabor",
    category: "Logos",
    image: "/portfolio/project-5.jpg",
  },
  {
    id: 6,
    title: "Stories - Fitness Brand",
    category: "Social Media",
    image: "/portfolio/project-6.jpg",
  },
]

export function PortfolioPreviewSection() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filteredProjects =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Portfólio</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            Trabalhos Selecionados
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Uma seleção dos meus projetos mais recentes em design e vídeo.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative aspect-[4/3] bg-secondary rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Project Image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6">
                <span className="text-primary text-xs uppercase tracking-wider mb-2">
                  {project.category}
                </span>
                <h3 className="text-foreground font-semibold text-center text-lg">
                  {project.title}
                </h3>
              </div>
              
              {/* Category badge */}
              <div className="absolute top-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full">
                <span className="text-xs text-muted-foreground">{project.category}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 group">
            <Link href="/portfolio">
              Ver portfólio completo
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
