"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { CheckCircle, Calculator, Home, Building, Factory, ArrowRight } from "lucide-react"

const pricingPlans = [
  {
    name: "Residential Basic",
    category: "Home",
    icon: <Home className="w-6 h-6" />,
    capacity: "3kW - 5kW",
    price: "₹1,80,000 - ₹3,00,000",
    pricePerWatt: "₹60/Wp",
    monthlyBill: "₹2,000 - ₹4,000",
    savings: "80%",
    features: [
      "Monocrystalline panels",
      "String inverter",
      "25-year warranty",
      "Net metering setup",
      "Installation included",
      "1-year maintenance",
    ],
    popular: false,
  },
  {
    name: "Residential Premium",
    category: "Home",
    icon: <Home className="w-6 h-6" />,
    capacity: "5kW - 10kW",
    price: "₹3,00,000 - ₹5,50,000",
    pricePerWatt: "₹55/Wp",
    monthlyBill: "₹4,000 - ₹8,000",
    savings: "85%",
    features: [
      "High-efficiency panels",
      "Hybrid inverter",
      "Battery backup (optional)",
      "Smart monitoring",
      "25-year warranty",
      "5-year maintenance",
    ],
    popular: true,
  },
  {
    name: "Commercial Standard",
    category: "Business",
    icon: <Building className="w-6 h-6" />,
    capacity: "25kW - 100kW",
    price: "₹12,50,000 - ₹45,00,000",
    pricePerWatt: "₹50/Wp",
    monthlyBill: "₹25,000 - ₹1,00,000",
    savings: "70%",
    features: [
      "Commercial-grade panels",
      "String inverters",
      "Grid synchronization",
      "Performance monitoring",
      "Tax benefits consultation",
      "10-year O&M",
    ],
    popular: false,
  },
  {
    name: "Industrial Scale",
    category: "Industry",
    icon: <Factory className="w-6 h-6" />,
    capacity: "500kW - 5MW",
    price: "₹2,00,00,000 - ₹18,00,00,000",
    pricePerWatt: "₹40/Wp",
    monthlyBill: "₹5,00,000+",
    savings: "65%",
    features: [
      "Utility-scale panels",
      "Central inverters",
      "EPC services",
      "Power purchase agreement",
      "Grid infrastructure",
      "25-year O&M",
    ],
    popular: false,
  },
]

export default function PricingPage() {
  const [monthlyBill, setMonthlyBill] = useState([5000])
  const [systemSize, setSystemSize] = useState(5)
  const [roofArea, setRoofArea] = useState(500)

  // Calculate estimated system details
  const estimatedCost = systemSize * 55000 // ₹55/Wp average
  const annualSavings = monthlyBill[0] * 12 * 0.8 // 80% savings
  const paybackPeriod = Math.round((estimatedCost / annualSavings) * 10) / 10

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Calculator className="w-4 h-4 mr-2" />
              Solar Pricing
            </div>
            <h1 className="font-space-grotesk font-bold text-4xl lg:text-5xl text-foreground mb-6">
              Transparent Solar Pricing
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Get instant pricing for your solar installation with our transparent pricing structure. No hidden costs,
              just honest pricing for quality solar solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Solar Calculator */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="animate-float border-border/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                    Solar Calculator
                  </h2>
                  <p className="text-muted-foreground">
                    Get an instant estimate for your solar installation based on your energy needs
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Calculator Inputs */}
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="monthly-bill" className="text-base font-medium">
                        Monthly Electricity Bill: ₹{monthlyBill[0].toLocaleString()}
                      </Label>
                      <Slider
                        id="monthly-bill"
                        min={1000}
                        max={50000}
                        step={500}
                        value={monthlyBill}
                        onValueChange={setMonthlyBill}
                        className="mt-2"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-1">
                        <span>₹1,000</span>
                        <span>₹50,000</span>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="roof-area" className="text-base font-medium">
                        Available Roof Area (sq ft)
                      </Label>
                      <Input
                        id="roof-area"
                        type="number"
                        value={roofArea}
                        onChange={(e) => setRoofArea(Number(e.target.value))}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="system-size" className="text-base font-medium">
                        Recommended System Size: {systemSize}kW
                      </Label>
                      <Slider
                        id="system-size"
                        min={1}
                        max={20}
                        step={0.5}
                        value={[systemSize]}
                        onValueChange={(value) => setSystemSize(value[0])}
                        className="mt-2"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-1">
                        <span>1kW</span>
                        <span>20kW</span>
                      </div>
                    </div>
                  </div>

                  {/* Calculator Results */}
                  <div className="bg-primary/10 rounded-lg p-6">
                    <h3 className="font-space-grotesk font-semibold text-lg text-foreground mb-4">
                      Your Solar Estimate
                    </h3>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">System Size:</span>
                        <span className="font-medium text-foreground">{systemSize}kW</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Estimated Cost:</span>
                        <span className="font-space-grotesk font-bold text-xl text-primary">
                          ₹{estimatedCost.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Annual Savings:</span>
                        <span className="font-medium text-foreground">₹{annualSavings.toLocaleString()}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Payback Period:</span>
                        <span className="font-medium text-foreground">{paybackPeriod} years</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">25-Year Savings:</span>
                        <span className="font-medium text-primary">₹{(annualSavings * 25).toLocaleString()}</span>
                      </div>
                    </div>

                    <Button className="w-full mt-6 animate-pulse-glow hover:scale-105 transition-all duration-300 group">
                      Get Detailed Quote
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Choose Your Solar Plan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select the perfect solar solution for your needs with our transparent pricing structure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan, index) => (
              <Card
                key={plan.name}
                className={`relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50 ${
                  plan.popular ? "ring-2 ring-primary" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground animate-pulse-glow">Most Popular</Badge>
                  </div>
                )}

                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                      {plan.icon}
                    </div>

                    <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                      {plan.name}
                    </h3>

                    <Badge variant="secondary" className="mb-4">
                      {plan.category}
                    </Badge>

                    <div className="mb-4">
                      <div className="font-space-grotesk font-bold text-2xl text-primary">{plan.pricePerWatt}</div>
                      <div className="text-sm text-muted-foreground">per watt installed</div>
                    </div>

                    <div className="text-sm text-muted-foreground mb-4">
                      <div>System Size: {plan.capacity}</div>
                      <div>Total Cost: {plan.price}</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="bg-muted/50 rounded-lg p-4 mb-6">
                    <div className="text-center">
                      <div className="text-sm text-muted-foreground">Bill Reduction</div>
                      <div className="font-space-grotesk font-bold text-xl text-primary">{plan.savings}</div>
                    </div>
                  </div>

                  <Button
                    className={`w-full transition-all duration-300 ${
                      plan.popular
                        ? "animate-pulse-glow hover:scale-105"
                        : "hover:bg-primary hover:text-primary-foreground"
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Flexible Financing Options
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Make solar affordable with our flexible payment plans and financing options
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Zero Down Payment",
                description: "Start saving from day one with no upfront costs",
                features: ["No initial investment", "Immediate savings", "Flexible EMI options", "Quick approval"],
              },
              {
                title: "Solar Loan",
                description: "Low-interest loans specifically for solar installations",
                features: ["Competitive rates", "Up to 10-year tenure", "Minimal documentation", "Tax benefits"],
              },
              {
                title: "Lease Options",
                description: "Lease solar panels with maintenance included",
                features: ["No ownership hassles", "Maintenance included", "Upgrade options", "Fixed monthly payments"],
              },
            ].map((option, index) => (
              <Card
                key={option.title}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{option.description}</p>
                  <div className="space-y-2">
                    {option.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-primary mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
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
