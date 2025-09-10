"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, FileText, Wrench, Zap, Shield, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Site Assessment",
    description: "Our experts evaluate your property for solar potential, energy needs, and optimal system design.",
    duration: "1-2 Days",
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: "Custom Design",
    description: "We create a tailored solar solution with detailed engineering drawings and financial projections.",
    duration: "3-5 Days",
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Permits & Approvals",
    description: "We handle all paperwork, permits, and utility interconnection agreements on your behalf.",
    duration: "2-4 Weeks",
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "Professional Installation",
    description: "Certified technicians install your system with precision, safety, and minimal disruption.",
    duration: "1-3 Days",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "System Activation",
    description: "We test, commission, and activate your system, ensuring optimal performance from day one.",
    duration: "1 Day",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Ongoing Support",
    description: "Enjoy 25-year warranty with monitoring, maintenance, and performance optimization services.",
    duration: "25 Years",
  },
]

export function Process() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
            How Solar Installation Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our streamlined process ensures a smooth transition to solar energy with minimal hassle
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <Card
              key={step.title}
              className="relative group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-6">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm animate-pulse-glow">
                  {index + 1}
                </div>

                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {step.icon}
                </div>

                <h3 className="font-space-grotesk font-semibold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                  {step.title}
                </h3>

                <p className="text-muted-foreground mb-4">{step.description}</p>

                <div className="inline-flex items-center px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                  <Shield className="w-4 h-4 mr-1" />
                  {step.duration}
                </div>
              </CardContent>

              {/* Connecting Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30 transform -translate-y-1/2"></div>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center px-6 py-3 bg-primary/10 rounded-full text-primary font-medium animate-pulse-glow">
            <CheckCircle className="w-5 h-5 mr-2" />
            Average Installation Time: 4-6 Weeks
          </div>
        </div>
      </div>
    </section>
  )
}
