"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Building, Award, TrendingUp, MapPin, Zap } from "lucide-react"

const clientLogos = [
  { name: "TechCorp Solutions", logo: "/client-techcorp.png" },
  { name: "Green Valley Developers", logo: "/client-greenvalley.png" },
  { name: "Maharashtra Industries", logo: "/client-maharashtra.png" },
  { name: "Metro Retail Group", logo: "/client-metro.png" },
  { name: "Gujarat Steel Works", logo: "/client-gujarat.png" },
  { name: "Sunrise Housing", logo: "/client-sunrise.png" },
  { name: "Bengal University", logo: "/client-bengal.png" },
  { name: "Eco Homes Pvt Ltd", logo: "/client-eco.png" },
]

const caseStudies = [
  {
    id: 1,
    title: "TechCorp IT Campus Solar Transformation",
    client: "TechCorp Solutions Pvt Ltd",
    industry: "Information Technology",
    location: "Bangalore, Karnataka",
    year: "2023",
    capacity: "1.2 MW",
    investment: "₹5.4 Crores",
    annualSavings: "₹96 Lakhs",
    co2Reduction: "1,200 tons/year",
    image: "/case-study-techcorp.jpg",
    challenge:
      "TechCorp's IT campus was facing escalating electricity costs of ₹8 lakhs per month, impacting their operational margins and sustainability goals.",
    solution:
      "We designed and installed a 1.2MW rooftop solar system with smart grid integration and real-time monitoring across their 5-building campus.",
    results: [
      "80% reduction in electricity costs",
      "ROI achieved in 5.5 years",
      "Carbon footprint reduced by 1,200 tons annually",
      "Enhanced corporate sustainability rating",
    ],
  },
  {
    id: 2,
    title: "Green Valley Residential Community Project",
    client: "Green Valley Developers",
    industry: "Real Estate Development",
    location: "Mumbai, Maharashtra",
    year: "2024",
    capacity: "500 kW",
    investment: "₹2.75 Crores",
    annualSavings: "₹30 Lakhs",
    co2Reduction: "500 tons/year",
    image: "/case-study-greenvalley.jpg",
    challenge:
      "Green Valley needed to provide sustainable energy solutions for their 200+ apartment complex while keeping maintenance costs low for residents.",
    solution:
      "Implemented a community solar project with individual metering, battery backup systems, and centralized monitoring for optimal energy distribution.",
    results: [
      "75% reduction in common area electricity costs",
      "Individual apartment savings of ₹1,500/month",
      "Increased property value by 8%",
      "100% resident satisfaction rate",
    ],
  },
  {
    id: 3,
    title: "Industrial Manufacturing Solar Integration",
    client: "Maharashtra Industries Ltd",
    industry: "Manufacturing",
    location: "Pune, Maharashtra",
    year: "2023",
    capacity: "2.5 MW",
    investment: "₹10 Crores",
    annualSavings: "₹1.8 Crores",
    co2Reduction: "2,500 tons/year",
    image: "/case-study-manufacturing.jpg",
    challenge:
      "The manufacturing plant required consistent power supply for heavy machinery while reducing operational costs and meeting environmental compliance.",
    solution:
      "Deployed a ground-mounted solar farm with hybrid grid integration, ensuring uninterrupted power supply and optimal load management.",
    results: [
      "65% reduction in electricity expenses",
      "Improved power reliability to 99.8%",
      "Met all environmental compliance requirements",
      "Payback period of 5.6 years",
    ],
  },
]

const testimonials = [
  {
    name: "Rajesh Kumar",
    designation: "CEO, TechCorp Solutions",
    company: "TechCorp Solutions Pvt Ltd",
    testimonial:
      "Rudra Urja's solar solution has transformed our energy costs. The professional installation and ongoing support have exceeded our expectations.",
    rating: 5,
    image: "/testimonial-rajesh-ceo.jpg",
  },
  {
    name: "Priya Sharma",
    designation: "Project Director",
    company: "Green Valley Developers",
    testimonial:
      "The community solar project was executed flawlessly. Our residents are thrilled with the reduced electricity bills and sustainable living.",
    rating: 5,
    image: "/testimonial-priya-director.jpg",
  },
  {
    name: "Amit Patel",
    designation: "Operations Head",
    company: "Maharashtra Industries Ltd",
    testimonial:
      "The industrial solar installation has significantly improved our bottom line while helping us achieve our sustainability goals.",
    rating: 5,
    image: "/testimonial-amit-ops.jpg",
  },
]

export default function ClientsPage() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<(typeof caseStudies)[0] | null>(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Users className="w-4 h-4 mr-2" />
              Our Clients
            </div>
            <h1 className="font-space-grotesk font-bold text-4xl lg:text-5xl text-foreground mb-6">
              Trusted by Leading Organizations
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of satisfied customers who have transformed their energy consumption with our solar
              solutions. From startups to Fortune 500 companies, we power success stories across industries.
            </p>
          </div>
        </div>
      </section>

      {/* Client Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { icon: <Users className="w-8 h-8" />, value: "5000+", label: "Happy Clients" },
              { icon: <Building className="w-8 h-8" />, value: "500+", label: "Commercial Projects" },
              { icon: <Award className="w-8 h-8" />, value: "99%", label: "Satisfaction Rate" },
              { icon: <TrendingUp className="w-8 h-8" />, value: "₹500Cr+", label: "Client Savings" },
            ].map((stat, index) => (
              <Card
                key={stat.label}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                    {stat.icon}
                  </div>
                  <div className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-2">
                    {stat.value}
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Carousel */}
      <section className="py-16 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Trusted Partners & Clients
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're proud to work with industry leaders across various sectors
            </p>
          </div>

          <div className="relative">
            <div className="flex animate-marquee space-x-12">
              {[...clientLogos, ...clientLogos].map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="flex-shrink-0 w-32 h-20 bg-muted/50 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
                >
                  <img
                    src={client.logo || "/placeholder.svg"}
                    alt={client.name}
                    className="max-w-24 max-h-12 object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Success Stories & Case Studies
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how we've helped organizations achieve their sustainability and cost-saving goals
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float cursor-pointer border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedCaseStudy(study)}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-primary text-primary-foreground">
                        {study.industry}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-space-grotesk font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {study.title}
                    </h3>

                    <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-2 text-primary" />
                        {study.client}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-primary" />
                        {study.location}
                      </div>
                      <div className="flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-primary" />
                        {study.capacity}
                      </div>
                    </div>

                    <div className="bg-primary/10 rounded-lg p-3 mb-4">
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Annual Savings</div>
                        <div className="font-space-grotesk font-bold text-lg text-primary">{study.annualSavings}</div>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 bg-transparent"
                    >
                      Read Full Case Study
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear directly from our satisfied clients about their solar journey with us
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <img
                      src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                      alt={testimonials[currentTestimonial].name}
                      className="w-24 h-24 lg:w-32 lg:h-32 rounded-full object-cover animate-pulse-glow"
                    />
                  </div>

                  <div className="flex-1 text-center lg:text-left">
                    <blockquote className="text-lg lg:text-xl text-foreground mb-6 italic">
                      "{testimonials[currentTestimonial].testimonial}"
                    </blockquote>

                    <div className="space-y-2">
                      <div className="font-space-grotesk font-semibold text-lg text-foreground">
                        {testimonials[currentTestimonial].name}
                      </div>
                      <div className="text-primary font-medium">{testimonials[currentTestimonial].designation}</div>
                      <div className="text-muted-foreground">{testimonials[currentTestimonial].company}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? "bg-primary w-8" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCaseStudy(null)}
        >
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-float">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={selectedCaseStudy.image || "/placeholder.svg"}
                  alt={selectedCaseStudy.title}
                  className="w-full h-64 lg:h-80 object-cover"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute top-4 right-4"
                  onClick={() => setSelectedCaseStudy(null)}
                >
                  ✕
                </Button>
              </div>

              <div className="p-6 lg:p-8">
                <div className="mb-6">
                  <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                    {selectedCaseStudy.title}
                  </h2>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div>
                      <span className="text-sm text-muted-foreground">Client:</span>
                      <p className="font-medium text-foreground">{selectedCaseStudy.client}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Industry:</span>
                      <p className="font-medium text-foreground">{selectedCaseStudy.industry}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Capacity:</span>
                      <p className="font-medium text-primary">{selectedCaseStudy.capacity}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Year:</span>
                      <p className="font-medium text-foreground">{selectedCaseStudy.year}</p>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-3">Challenge</h3>
                      <p className="text-muted-foreground">{selectedCaseStudy.challenge}</p>
                    </div>

                    <div>
                      <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-3">Solution</h3>
                      <p className="text-muted-foreground">{selectedCaseStudy.solution}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-3">Key Results</h3>
                      <div className="space-y-2">
                        {selectedCaseStudy.results.map((result) => (
                          <div key={result} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mr-2" />
                            {result}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-primary/10 rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-3">Project Impact</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Investment:</span>
                          <div className="font-medium text-foreground">{selectedCaseStudy.investment}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Annual Savings:</span>
                          <div className="font-medium text-primary">{selectedCaseStudy.annualSavings}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">CO₂ Reduction:</span>
                          <div className="font-medium text-foreground">{selectedCaseStudy.co2Reduction}</div>
                        </div>
                      </div>
                    </div>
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
