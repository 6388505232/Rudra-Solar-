import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  Building,
  Factory,
  Wrench,
  Battery,
  Users,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Award,
} from "lucide-react"

const services = [
  {
    icon: <Home className="w-8 h-8" />,
    title: "Residential Solar",
    description:
      "Complete solar solutions for homes with premium panels, inverters, and comprehensive warranty coverage.",
    features: [
      "Rooftop solar installation",
      "Net metering setup",
      "Battery backup systems",
      "Smart monitoring",
      "25-year warranty",
      "Maintenance support",
    ],
    benefits: ["80% reduction in electricity bills", "Increase property value", "Government subsidies available"],
    pricing: "Starting from ₹60,000",
    image: "/service-residential.jpg",
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: "Commercial Solar",
    description: "Scalable solar systems for businesses to reduce operational costs and achieve sustainability goals.",
    features: [
      "Custom system design",
      "Load analysis & optimization",
      "Grid-tie solutions",
      "Power purchase agreements",
      "Tax benefit consultation",
      "ROI analysis & reporting",
    ],
    benefits: ["Reduce operational costs by 70%", "Corporate sustainability goals", "Tax depreciation benefits"],
    pricing: "Starting from ₹35/Wp",
    image: "/service-commercial.jpg",
  },
  {
    icon: <Factory className="w-8 h-8" />,
    title: "EPC Services",
    description: "End-to-end Engineering, Procurement, and Construction services for utility-scale solar projects.",
    features: [
      "Project feasibility study",
      "Engineering & design",
      "Equipment procurement",
      "Construction management",
      "Grid synchronization",
      "Performance testing",
    ],
    benefits: ["Turnkey project delivery", "Quality assurance", "Timely completion"],
    pricing: "Custom pricing based on project size",
    image: "/service-epc.jpg",
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "O&M Services",
    description:
      "Comprehensive Operation & Maintenance services to ensure optimal system performance throughout its lifecycle.",
    features: [
      "24/7 system monitoring",
      "Preventive maintenance",
      "Performance optimization",
      "Fault diagnosis & repair",
      "Cleaning & upkeep",
      "Performance reporting",
    ],
    benefits: ["Maximize energy generation", "Extend system life", "Guaranteed uptime"],
    pricing: "₹0.25/Wp per year",
    image: "/service-om.jpg",
  },
  {
    icon: <Battery className="w-8 h-8" />,
    title: "Battery Storage",
    description: "Advanced energy storage solutions for backup power, load shifting, and grid independence.",
    features: [
      "Lithium-ion technology",
      "Smart battery management",
      "Hybrid inverter systems",
      "Load prioritization",
      "Mobile app control",
      "Scalable capacity",
    ],
    benefits: ["Uninterrupted power supply", "Peak shaving capabilities", "Energy independence"],
    pricing: "Starting from ₹80,000",
    image: "/service-battery.jpg",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Solar Consultancy",
    description: "Expert consultation services for solar feasibility, system design, and regulatory compliance.",
    features: [
      "Site assessment & analysis",
      "Financial modeling",
      "Regulatory compliance",
      "Permit assistance",
      "Technology selection",
      "Performance guarantee",
    ],
    benefits: ["Informed decision making", "Optimized system design", "Regulatory compliance"],
    pricing: "₹5,000 - ₹25,000",
    image: "/service-consultancy.jpg",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Zap className="w-4 h-4 mr-2" />
              Our Services
            </div>
            <h1 className="font-space-grotesk font-bold text-4xl lg:text-5xl text-foreground mb-6">
              Comprehensive Solar Solutions
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              From residential rooftops to utility-scale installations, we provide end-to-end solar energy solutions
              tailored to your specific needs and requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                {/* Service Image */}
                <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="relative animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-80 object-cover rounded-2xl shadow-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>

                {/* Service Content */}
                <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-6 text-primary animate-pulse-glow">
                        {service.icon}
                      </div>

                      <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                        {service.title}
                      </h2>

                      <p className="text-muted-foreground mb-6">{service.description}</p>

                      {/* Features */}
                      <div className="mb-6">
                        <h3 className="font-semibold text-foreground mb-3">Key Features:</h3>
                        <div className="grid md:grid-cols-2 gap-2">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center text-sm">
                              <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="mb-6">
                        <h3 className="font-semibold text-foreground mb-3">Benefits:</h3>
                        <div className="space-y-2">
                          {service.benefits.map((benefit) => (
                            <Badge key={benefit} variant="secondary" className="mr-2 mb-2">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <span className="text-sm text-muted-foreground">Starting from</span>
                          <div className="font-space-grotesk font-bold text-xl text-primary">{service.pricing}</div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button className="animate-pulse-glow hover:scale-105 transition-all duration-300 group">
                          Get Quote
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button
                          variant="outline"
                          className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
                        >
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine expertise, quality, and customer service to deliver exceptional solar solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: "15+ Years Experience",
                description: "Proven track record in solar industry",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "25 Year Warranty",
                description: "Comprehensive warranty coverage",
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Quick Installation",
                description: "Fast and efficient project delivery",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Expert Team",
                description: "Certified and experienced professionals",
              },
            ].map((item, index) => (
              <Card
                key={item.title}
                className="text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                    {item.icon}
                  </div>
                  <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
