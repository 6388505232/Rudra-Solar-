import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Building, Factory, Wrench, Battery, Sun, Users } from "lucide-react"

const services = [
  {
    icon: <Home className="w-8 h-8" />,
    title: "Residential Solar",
    description: "Complete solar solutions for homes with premium panels, inverters, and 25-year warranty.",
    features: ["Rooftop Installation", "Net Metering", "Maintenance Support"],
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: "Commercial Solar",
    description: "Scalable solar systems for businesses to reduce electricity costs and carbon footprint.",
    features: ["Custom Design", "Tax Benefits", "ROI Analysis"],
  },
  {
    icon: <Factory className="w-8 h-8" />,
    title: "EPC Services",
    description: "End-to-end Engineering, Procurement, and Construction services for large-scale projects.",
    features: ["Project Management", "Quality Assurance", "Timely Delivery"],
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "O&M Services",
    description: "Comprehensive Operation & Maintenance services to ensure optimal system performance.",
    features: ["24/7 Monitoring", "Preventive Care", "Performance Reports"],
  },
  {
    icon: <Battery className="w-8 h-8" />,
    title: "Battery Storage",
    description: "Advanced energy storage solutions for backup power and grid independence.",
    features: ["Lithium Technology", "Smart Management", "Backup Power"],
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Solar Consultancy",
    description: "Expert consultation for solar feasibility, design optimization, and regulatory compliance.",
    features: ["Site Assessment", "Financial Analysis", "Permit Support"],
  },
]

export function Services() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
            Comprehensive Solar Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From residential rooftops to large-scale commercial installations, we provide end-to-end solar solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                  {service.icon}
                </div>
                <h3 className="font-space-grotesk font-semibold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <Sun className="w-4 h-4 text-primary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
