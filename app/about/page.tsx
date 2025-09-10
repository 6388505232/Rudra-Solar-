import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Award, Calendar, CheckCircle } from "lucide-react"

const teamMembers = [
  {
    name: "Rajesh Gupta",
    role: "CEO & Founder",
    experience: "20+ years",
    image: "/team-rajesh.jpg",
    description: "Visionary leader with extensive experience in renewable energy sector and business development.",
  },
  {
    name: "Dr. Sunita Sharma",
    role: "CTO",
    experience: "15+ years",
    image: "/team-sunita.jpg",
    description: "Technical expert in solar engineering with PhD in Renewable Energy Systems from IIT Delhi.",
  },
  {
    name: "Amit Kumar",
    role: "Head of Operations",
    experience: "12+ years",
    image: "/team-amit.jpg",
    description:
      "Operations specialist ensuring seamless project execution and quality control across all installations.",
  },
  {
    name: "Priya Patel",
    role: "Head of Sales",
    experience: "10+ years",
    image: "/team-priya.jpg",
    description: "Customer-focused sales leader helping clients find the perfect solar solutions for their needs.",
  },
]

const timeline = [
  {
    year: "2009",
    event: "Company Founded",
    description: "Started with a vision to make solar energy accessible to everyone",
  },
  {
    year: "2012",
    event: "First 100 Installations",
    description: "Reached milestone of 100 successful residential installations",
  },
  {
    year: "2015",
    event: "Commercial Expansion",
    description: "Expanded into commercial and industrial solar projects",
  },
  { year: "2018", event: "5MW Milestone", description: "Crossed 5MW of total solar capacity installed" },
  {
    year: "2020",
    event: "EPC Services Launch",
    description: "Launched comprehensive EPC services for large-scale projects",
  },
  { year: "2022", event: "25MW Achievement", description: "Achieved 25MW of cumulative solar installations" },
  { year: "2024", event: "50MW & Beyond", description: "Crossed 50MW milestone and expanding to new states" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Users className="w-4 h-4 mr-2" />
              About Rudra Urja
            </div>
            <h1 className="font-space-grotesk font-bold text-4xl lg:text-5xl text-foreground mb-6">
              Pioneering India's Solar Revolution
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              For over 15 years, we've been at the forefront of India's renewable energy transformation, helping
              thousands of customers harness the power of the sun for a sustainable future.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-6 text-primary animate-pulse-glow">
                    <Target className="w-6 h-6" />
                  </div>
                  <h2 className="font-space-grotesk font-bold text-2xl text-foreground mb-4">Our Mission</h2>
                  <p className="text-muted-foreground mb-6">
                    To accelerate India's transition to clean energy by providing world-class solar solutions that are
                    accessible, affordable, and reliable for every home and business.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Quality installations with 25-year warranty",
                      "Customer-first approach",
                      "Sustainable energy solutions",
                    ].map((item) => (
                      <li key={item} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-primary mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card
                className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: "0.5s" }}
              >
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary/10 rounded-lg mb-6 text-secondary animate-pulse-glow">
                    <Award className="w-6 h-6" />
                  </div>
                  <h2 className="font-space-grotesk font-bold text-2xl text-foreground mb-4">Our Vision</h2>
                  <p className="text-muted-foreground mb-6">
                    To be India's most trusted solar energy partner, powering a billion lives with clean, renewable
                    energy while contributing to a carbon-neutral future.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Leading solar technology adoption",
                      "Environmental sustainability",
                      "Energy independence for all",
                    ].map((item) => (
                      <li key={item} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-secondary mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our experienced professionals are dedicated to delivering exceptional solar solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card
                key={member.name}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <Badge variant="secondary" className="mb-3">
                    {member.experience}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to becoming a leading solar energy provider
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 transform lg:-translate-x-1/2"></div>

              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-primary rounded-full transform lg:-translate-x-1/2 animate-pulse-glow z-10"></div>

                  {/* Content Card */}
                  <div className={`ml-12 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? "lg:pr-8" : "lg:pl-8"}`}>
                    <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-3">
                          <Calendar className="w-5 h-5 text-primary mr-2" />
                          <span className="font-space-grotesk font-bold text-lg text-primary">{item.year}</span>
                        </div>
                        <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-2">{item.event}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
