"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, Calendar, Zap, ExternalLink, Search, Filter } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Green Valley Residential Complex",
    location: "Mumbai, Maharashtra",
    year: "2024",
    capacity: "500 kW",
    category: "Residential",
    image: "/project-residential-1.jpg",
    description: "Complete solar rooftop solution for 200+ apartments with net metering and battery backup systems.",
    savings: "₹2.5L annually",
    client: "Green Valley Developers",
    features: ["Net Metering", "Battery Backup", "Smart Monitoring", "25-year Warranty"],
  },
  {
    id: 2,
    title: "TechCorp Office Building",
    location: "Bangalore, Karnataka",
    year: "2023",
    capacity: "1.2 MW",
    category: "Commercial",
    image: "/project-commercial-1.jpg",
    description:
      "Large-scale commercial installation with smart monitoring and energy management system for IT campus.",
    savings: "₹8L annually",
    client: "TechCorp Solutions",
    features: ["Smart Grid Integration", "Energy Management", "Load Balancing", "Remote Monitoring"],
  },
  {
    id: 3,
    title: "Industrial Manufacturing Plant",
    location: "Pune, Maharashtra",
    year: "2023",
    capacity: "2.5 MW",
    category: "Industrial",
    image: "/project-industrial-1.jpg",
    description: "Ground-mounted solar farm for heavy industry with 25-year PPA agreement and grid synchronization.",
    savings: "₹15L annually",
    client: "Maharashtra Industries Ltd",
    features: ["Ground Mount", "Grid Synchronization", "PPA Agreement", "High Efficiency Panels"],
  },
  {
    id: 4,
    title: "Sunrise Housing Society",
    location: "Delhi, NCR",
    year: "2024",
    capacity: "300 kW",
    category: "Residential",
    image: "/project-residential-2.jpg",
    description: "Community solar project with shared benefits and individual metering for 150 apartments.",
    savings: "₹1.8L annually",
    client: "Sunrise Housing Society",
    features: ["Community Solar", "Individual Metering", "Shared Benefits", "Maintenance Included"],
  },
  {
    id: 5,
    title: "Metro Shopping Mall",
    location: "Chennai, Tamil Nadu",
    year: "2023",
    capacity: "800 kW",
    category: "Commercial",
    image: "/project-commercial-2.jpg",
    description:
      "Rooftop solar installation with aesthetic integration and maximum space utilization for retail complex.",
    savings: "₹5.2L annually",
    client: "Metro Retail Group",
    features: ["Aesthetic Design", "Space Optimization", "Retail Integration", "Peak Load Management"],
  },
  {
    id: 6,
    title: "Steel Processing Unit",
    location: "Ahmedabad, Gujarat",
    year: "2022",
    capacity: "3.2 MW",
    category: "Industrial",
    image: "/project-industrial-2.jpg",
    description:
      "Hybrid solar-grid system for continuous power supply with energy storage integration for steel plant.",
    savings: "₹20L annually",
    client: "Gujarat Steel Works",
    features: ["Hybrid System", "Energy Storage", "Continuous Power", "Industrial Grade"],
  },
  {
    id: 7,
    title: "Eco Homes Development",
    location: "Jaipur, Rajasthan",
    year: "2024",
    capacity: "750 kW",
    category: "Residential",
    image: "/project-residential-3.jpg",
    description: "Sustainable housing project with integrated solar solutions and smart home automation.",
    savings: "₹4.2L annually",
    client: "Eco Homes Pvt Ltd",
    features: ["Smart Home Integration", "Sustainable Design", "Energy Efficient", "Future Ready"],
  },
  {
    id: 8,
    title: "University Campus",
    location: "Kolkata, West Bengal",
    year: "2023",
    capacity: "1.8 MW",
    category: "Commercial",
    image: "/project-commercial-3.jpg",
    description: "Educational institution solar project with research integration and student learning programs.",
    savings: "₹12L annually",
    client: "Bengal University",
    features: ["Educational Integration", "Research Facility", "Student Programs", "Grid Tie System"],
  },
]

const categories = ["All", "Residential", "Commercial", "Industrial"]
const years = ["All", "2024", "2023", "2022"]
const locations = ["All", "Mumbai", "Bangalore", "Pune", "Delhi", "Chennai", "Ahmedabad", "Jaipur", "Kolkata"]

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [activeYear, setActiveYear] = useState("All")
  const [activeLocation, setActiveLocation] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory
    const matchesYear = activeYear === "All" || project.year === activeYear
    const matchesLocation = activeLocation === "All" || project.location.includes(activeLocation)
    const matchesSearch =
      searchTerm === "" ||
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesYear && matchesLocation && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Zap className="w-4 h-4 mr-2" />
              Our Projects
            </div>
            <h1 className="font-space-grotesk font-bold text-4xl lg:text-5xl text-foreground mb-6">
              Solar Success Stories
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our portfolio of successful solar installations across residential, commercial, and industrial
              sectors. Each project represents our commitment to quality and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-muted/30 sticky top-16 z-40 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className={`transition-all duration-300 ${
                    activeCategory === category
                      ? "animate-pulse-glow"
                      : "hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Year Filter */}
            <div className="flex gap-2">
              {years.map((year) => (
                <Button
                  key={year}
                  variant={activeYear === year ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setActiveYear(year)}
                  className="transition-all duration-300"
                >
                  {year}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>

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
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                      <Button size="sm" variant="secondary" className="animate-pulse-glow">
                        View Details
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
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

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-2">No projects found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-float">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={selectedProject.image || "/placeholder.svg"}
                  alt={selectedProject.title}
                  className="w-full h-64 lg:h-80 object-cover"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute top-4 right-4"
                  onClick={() => setSelectedProject(null)}
                >
                  ✕
                </Button>
                <div className="absolute bottom-4 left-4">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    {selectedProject.category}
                  </Badge>
                </div>
              </div>

              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                      {selectedProject.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{selectedProject.description}</p>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-foreground">Client:</span>
                          <p className="text-muted-foreground">{selectedProject.client}</p>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Location:</span>
                          <p className="text-muted-foreground">{selectedProject.location}</p>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Year:</span>
                          <p className="text-muted-foreground">{selectedProject.year}</p>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Capacity:</span>
                          <p className="text-muted-foreground">{selectedProject.capacity}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-4">Key Features</h3>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {selectedProject.features.map((feature) => (
                        <Badge key={feature} variant="outline" className="justify-start">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <div className="bg-primary/10 rounded-lg p-4 mb-6">
                      <h4 className="font-semibold text-foreground mb-2">Annual Savings</h4>
                      <div className="font-space-grotesk font-bold text-2xl text-primary">
                        {selectedProject.savings}
                      </div>
                    </div>

                    <Button className="w-full animate-pulse-glow">
                      Get Similar Quote
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Footer />
    </div>
  )
}
