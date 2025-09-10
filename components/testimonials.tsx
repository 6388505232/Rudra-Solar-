"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Homeowner",
    location: "Mumbai, Maharashtra",
    rating: 5,
    content:
      "Rudra Urja transformed our home with a seamless solar installation. Our electricity bills have dropped by 80% and the system has been running flawlessly for 2 years.",
    image: "/testimonial-1.jpg",
    savings: "₹15,000/month",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Business Owner",
    location: "Bangalore, Karnataka",
    content:
      "The commercial solar solution for our office building exceeded expectations. Professional installation, excellent support, and significant cost savings make this a great investment.",
    image: "/testimonial-2.jpg",
    savings: "₹45,000/month",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Factory Owner",
    location: "Ahmedabad, Gujarat",
    content:
      "Our manufacturing unit's energy costs were killing our margins. Rudra Urja's industrial solar solution has been a game-changer with 70% reduction in electricity expenses.",
    image: "/testimonial-3.jpg",
    savings: "₹2,50,000/month",
  },
  {
    id: 4,
    name: "Sunita Reddy",
    role: "Society Secretary",
    location: "Hyderabad, Telangana",
    content:
      "The community solar project for our housing society was handled professionally. All residents are happy with the reduced common area electricity costs and transparent billing.",
    image: "/testimonial-4.jpg",
    savings: "₹25,000/month",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from satisfied customers who have made the switch to solar energy
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                {/* Customer Image */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={testimonials[currentIndex].image || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                      className="w-24 h-24 lg:w-32 lg:h-32 rounded-full object-cover animate-pulse-glow"
                    />
                    <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-2">
                      <Quote className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="flex-1 text-center lg:text-left">
                  {/* Rating */}
                  <div className="flex justify-center lg:justify-start mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-primary fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg lg:text-xl text-foreground mb-6 italic">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  {/* Customer Info */}
                  <div className="space-y-2">
                    <div className="font-space-grotesk font-semibold text-lg text-foreground">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-muted-foreground">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].location}
                    </div>
                    <div className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      Saves {testimonials[currentIndex].savings}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 text-center">
          <div className="animate-float" style={{ animationDelay: "0s" }}>
            <div className="text-2xl font-bold text-primary">4.9/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="animate-float" style={{ animationDelay: "0.5s" }}>
            <div className="text-2xl font-bold text-primary">5000+</div>
            <div className="text-sm text-muted-foreground">Happy Customers</div>
          </div>
          <div className="animate-float" style={{ animationDelay: "1s" }}>
            <div className="text-2xl font-bold text-primary">99%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="animate-float" style={{ animationDelay: "1.5s" }}>
            <div className="text-2xl font-bold text-primary">25 Years</div>
            <div className="text-sm text-muted-foreground">Warranty Period</div>
          </div>
        </div>
      </div>
    </section>
  )
}
