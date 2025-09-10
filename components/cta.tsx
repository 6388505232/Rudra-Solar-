import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Phone, Calculator, Zap } from "lucide-react"

export function CTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center">
                {/* Main CTA Content */}
                <div className="mb-8">
                  <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
                    <Zap className="w-4 h-4 mr-2" />
                    Start Your Solar Journey Today
                  </div>

                  <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
                    Ready to Switch to Solar?
                  </h2>

                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Join thousands of satisfied customers and start saving on your electricity bills while contributing
                    to a cleaner environment. Get your free solar assessment today.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Button size="lg" className="animate-pulse-glow hover:scale-105 transition-all duration-300 group">
                    <Calculator className="w-5 h-5 mr-2" />
                    Get Free Quote
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now: +91 98765 43210
                  </Button>
                </div>

                {/* Benefits Grid */}
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="group">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-3 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                      <Calculator className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Free Assessment</h3>
                    <p className="text-sm text-muted-foreground">
                      No obligation site evaluation and custom solar design
                    </p>
                  </div>

                  <div className="group">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-3 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Quick Installation</h3>
                    <p className="text-sm text-muted-foreground">Professional installation in just 1-3 days</p>
                  </div>

                  <div className="group">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-3 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                      <Phone className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">24/7 Support</h3>
                    <p className="text-sm text-muted-foreground">Ongoing maintenance and monitoring services</p>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      25 Year Warranty
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Government Subsidies Available
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Zero Down Payment Options
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Net Metering Support
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
