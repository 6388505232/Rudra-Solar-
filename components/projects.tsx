"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Zap, ExternalLink } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Green Valley Residential Complex",
    location: "Mumbai, Maharashtra",
    year: "2024",
    capacity: "500 kW",
    category: "Residential",
    image: "/project-residential-1.jpg",
    description: "Complete solar rooftop solution for 200+ apartments with net metering and battery backup.",
    savings: "₹2.5L annually",
  },
  {
    id: 2,
    title: "TechCorp Office Building",
    location: "Bangalore, Karnataka",
    year: "2023",
    capacity: "1.2 MW",
    category: "Commercial",
    image: "/project-commercial-1.jpg",
    description: "Large-scale commercial installation with smart monitoring and energy management system.",
    savings: "₹8L annually",
  },
  {
    id: 3,
    title: "Industrial Manufacturing Plant",
    location: "Pune, Maharashtra",
    year: "2023",
    capacity: "2.5 MW",
    category: "Industrial",
    image: "/project-industrial-1.jpg",
    description: "Ground-mounted solar farm for heavy industry with 25-year PPA agreement.",
    savings: "₹15L annually",
  },
  {
    id: 4,
    title: "Sunrise Housing Society",
    location: "Delhi, NCR",
    year: "2024",
    capacity: "300 kW",
    category: "Residential",
    image: "/project-residential-2.jpg",
    description: "Community solar project with shared benefits and individual metering.",
    savings: "₹1.8L annually",
  },
  {
    id: 5,
    title: "Metro Shopping Mall",
    location: "Chennai, Tamil Nadu",
    year: "2023",
    capacity: "800 kW",
    category: "Commercial",
    image: "/project-commercial-2.jpg",
    description: "Rooftop solar installation with aesthetic integration and maximum space utilization.",
    savings: "₹5.2L annually",
  },
  {
    id: 6,
    title: "Steel Processing Unit",
    location: "Ahmedabad, Gujarat",
    year: "2022",
    capacity: "3.2 MW",
    category: "Industrial",
    image: "/project-industrial-2.jpg",
    description: "Hybrid solar-grid system for continuous power supply with energy storage integration.",
    savings: "₹20L annually",
  },
]

const categories = ["All", "Residential", "Commercial", "Industrial"]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
            Our Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our portfolio of successful solar installations across residential, commercial, and industrial
            sectors
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`transition-all duration-300 ${
                activeCategory === category ? "animate-pulse-glow" : "hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float cursor-pointer border-border/50 hover:border-primary/50"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-background/90 backdrop-blur-sm rounded-full p-2">
                      <Zap className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-space-grotesk font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {project.year}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 mr-2 text-primary" />
                      {project.capacity}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-primary">Saves {project.savings}</div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Modal/Lightbox would go here */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-space-grotesk font-bold text-2xl text-foreground">{selectedProject.title}</h3>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedProject(null)}>
                    ✕
                  </Button>
                </div>
                <img
                  src={selectedProject.image || "/placeholder.svg"}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <p className="text-muted-foreground mb-4">{selectedProject.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Location:</strong> {selectedProject.location}
                  </div>
                  <div>
                    <strong>Year:</strong> {selectedProject.year}
                  </div>
                  <div>
                    <strong>Capacity:</strong> {selectedProject.capacity}
                  </div>
                  <div>
                    <strong>Annual Savings:</strong> {selectedProject.savings}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}
