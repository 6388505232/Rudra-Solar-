"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Leaf } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted/30 to-primary/10">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-40 h-40 bg-primary/5 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Zap className="w-4 h-4 mr-2" />
              Leading Solar Energy Solutions
            </div>

            <h1 className="font-space-grotesk font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
              Power Your Future with
              <span className="text-primary animate-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {" "}
                Clean Energy
              </span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-2xl">
              Transform your home or business with our premium solar solutions. Expert installation, maintenance, and
              consultancy services backed by 15+ years of industry experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="animate-pulse-glow hover:scale-105 transition-all duration-300 group">
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
              >
                View Projects
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-2 text-primary" />
                25 Year Warranty
              </div>
              <div className="flex items-center">
                <Leaf className="w-4 h-4 mr-2 text-primary" />
                100% Clean Energy
              </div>
              <div className="flex items-center">
                <Zap className="w-4 h-4 mr-2 text-primary" />
                Expert Installation
              </div>
            </div>
          </div>

          {/* Hero Image/Illustration */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/modern-solar-panels.png"
                alt="Solar panels installation"
                className="w-full h-auto rounded-2xl shadow-2xl animate-float"
              />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full animate-pulse-glow"></div>
            <div
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary/20 rounded-full animate-float"
              style={{ animationDelay: "1.5s" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  )
}
