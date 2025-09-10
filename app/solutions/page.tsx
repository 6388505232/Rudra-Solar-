import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Zap, Battery, Sun, Settings } from "lucide-react"

const solarPanels = [
  {
    name: "Monocrystalline Premium",
    power: "540W - 580W",
    efficiency: "22.1%",
    warranty: "25 Years",
    price: "₹28/Wp",
    features: ["High Efficiency", "Low Light Performance", "Temperature Coefficient: -0.35%/°C", "Tier 1 Manufacturer"],
    image: "/solution-mono-panel.jpg",
  },
  {
    name: "Polycrystalline Standard",
    power: "320W - 400W",
    efficiency: "19.8%",
    warranty: "25 Years",
    price: "₹22/Wp",
    features: ["Cost Effective", "Reliable Performance", "Good Value for Money", "Proven Technology"],
    image: "/solution-poly-panel.jpg",
  },
  {
    name: "Bifacial Glass-Glass",
    power: "450W - 550W",
    efficiency: "21.5%",
    warranty: "30 Years",
    price: "₹32/Wp",
    features: ["Dual-sided Generation", "Enhanced Durability", "Fire Resistant", "Premium Quality"],
    image: "/solution-bifacial-panel.jpg",
  },
]

const inverters = [
  {
    name: "String Inverter",
    capacity: "5kW - 100kW",
    efficiency: "98.2%",
    warranty: "10 Years",
    price: "₹8,000 - ₹80,000",
    features: ["MPPT Technology", "Grid Tie Capability", "Remote Monitoring", "Weather Resistant"],
    image: "/solution-string-inverter.jpg",
  },
  {
    name: "Hybrid Inverter",
    capacity: "3kW - 50kW",
    efficiency: "97.5%",
    warranty: "10 Years",
    price: "₹25,000 - ₹2,50,000",
    features: ["Battery Compatible", "Grid + Off-grid", "Smart Load Management", "Mobile App Control"],
    image: "/solution-hybrid-inverter.jpg",
  },
  {
    name: "Micro Inverter",
    capacity: "300W - 500W",
    efficiency: "96.8%",
    warranty: "25 Years",
    price: "₹4,500 - ₹7,500",
    features: ["Panel Level Optimization", "Individual Monitoring", "Shade Tolerance", "Easy Installation"],
    image: "/solution-micro-inverter.jpg",
  },
]

const batteries = [
  {
    name: "Lithium Iron Phosphate",
    capacity: "5kWh - 20kWh",
    cycles: "6000+ Cycles",
    warranty: "10 Years",
    price: "₹60,000 - ₹2,40,000",
    features: ["Long Lifespan", "Fast Charging", "High Safety", "Maintenance Free"],
    image: "/solution-lithium-battery.jpg",
  },
  {
    name: "Lead Acid Tubular",
    capacity: "100Ah - 200Ah",
    cycles: "1500+ Cycles",
    warranty: "5 Years",
    price: "₹8,000 - ₹25,000",
    features: ["Cost Effective", "Proven Technology", "Easy Maintenance", "Wide Availability"],
    image: "/solution-lead-battery.jpg",
  },
  {
    name: "Gel Battery",
    capacity: "100Ah - 250Ah",
    cycles: "2000+ Cycles",
    warranty: "7 Years",
    price: "₹15,000 - ₹40,000",
    features: ["Deep Discharge", "Temperature Stable", "Maintenance Free", "Long Life"],
    image: "/solution-gel-battery.jpg",
  },
]

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-pulse-glow">
              <Settings className="w-4 h-4 mr-2" />
              Solar Solutions
            </div>
            <h1 className="font-space-grotesk font-bold text-4xl lg:text-5xl text-foreground mb-6">
              Premium Solar Products & Solutions
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover our comprehensive range of high-quality solar panels, inverters, batteries, and hybrid systems
              designed to meet your energy needs with maximum efficiency and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="panels" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="panels" className="flex items-center gap-2">
                <Sun className="w-4 h-4" />
                Solar Panels
              </TabsTrigger>
              <TabsTrigger value="inverters" className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Inverters
              </TabsTrigger>
              <TabsTrigger value="batteries" className="flex items-center gap-2">
                <Battery className="w-4 h-4" />
                Batteries
              </TabsTrigger>
              <TabsTrigger value="systems" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Complete Systems
              </TabsTrigger>
            </TabsList>

            {/* Solar Panels */}
            <TabsContent value="panels">
              <div className="text-center mb-8">
                <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                  High-Efficiency Solar Panels
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Choose from our range of premium solar panels designed for maximum energy generation and long-term
                  reliability
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {solarPanels.map((panel, index) => (
                  <Card
                    key={panel.name}
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <img
                        src={panel.image || "/placeholder.svg"}
                        alt={panel.name}
                        className="w-full h-40 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300"
                      />

                      <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                        {panel.name}
                      </h3>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Power:</span>
                          <div className="font-medium text-foreground">{panel.power}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Efficiency:</span>
                          <div className="font-medium text-primary">{panel.efficiency}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Warranty:</span>
                          <div className="font-medium text-foreground">{panel.warranty}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Price:</span>
                          <div className="font-medium text-primary">{panel.price}</div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {panel.features.map((feature) => (
                          <div key={feature} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <Button className="w-full animate-pulse-glow hover:scale-105 transition-all duration-300">
                        Get Quote
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Inverters */}
            <TabsContent value="inverters">
              <div className="text-center mb-8">
                <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                  Advanced Solar Inverters
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Convert DC to AC power efficiently with our range of string, hybrid, and micro inverters
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inverters.map((inverter, index) => (
                  <Card
                    key={inverter.name}
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <img
                        src={inverter.image || "/placeholder.svg"}
                        alt={inverter.name}
                        className="w-full h-40 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300"
                      />

                      <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                        {inverter.name}
                      </h3>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Capacity:</span>
                          <div className="font-medium text-foreground">{inverter.capacity}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Efficiency:</span>
                          <div className="font-medium text-primary">{inverter.efficiency}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Warranty:</span>
                          <div className="font-medium text-foreground">{inverter.warranty}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Price:</span>
                          <div className="font-medium text-primary">{inverter.price}</div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {inverter.features.map((feature) => (
                          <div key={feature} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <Button className="w-full animate-pulse-glow hover:scale-105 transition-all duration-300">
                        Get Quote
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Batteries */}
            <TabsContent value="batteries">
              <div className="text-center mb-8">
                <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                  Energy Storage Solutions
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Store solar energy for use during night hours and power outages with our battery solutions
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {batteries.map((battery, index) => (
                  <Card
                    key={battery.name}
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <img
                        src={battery.image || "/placeholder.svg"}
                        alt={battery.name}
                        className="w-full h-40 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300"
                      />

                      <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                        {battery.name}
                      </h3>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Capacity:</span>
                          <div className="font-medium text-foreground">{battery.capacity}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Cycles:</span>
                          <div className="font-medium text-primary">{battery.cycles}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Warranty:</span>
                          <div className="font-medium text-foreground">{battery.warranty}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Price:</span>
                          <div className="font-medium text-primary">{battery.price}</div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {battery.features.map((feature) => (
                          <div key={feature} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <Button className="w-full animate-pulse-glow hover:scale-105 transition-all duration-300">
                        Get Quote
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Complete Systems */}
            <TabsContent value="systems">
              <div className="text-center mb-8">
                <h2 className="font-space-grotesk font-bold text-2xl lg:text-3xl text-foreground mb-4">
                  Complete Solar Systems
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Ready-to-install solar systems with all components included for different applications
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    name: "Residential 5kW System",
                    description: "Complete on-grid system for average home",
                    components: ["20x 250W Panels", "5kW String Inverter", "Mounting Structure", "DC/AC Cables"],
                    price: "₹2,50,000",
                    savings: "₹8,000/month",
                  },
                  {
                    name: "Commercial 50kW System",
                    description: "Scalable system for small to medium businesses",
                    components: [
                      "200x 250W Panels",
                      "50kW String Inverter",
                      "Commercial Mounting",
                      "Monitoring System",
                    ],
                    price: "₹22,50,000",
                    savings: "₹75,000/month",
                  },
                  {
                    name: "Hybrid 10kW System",
                    description: "Grid-tie with battery backup for homes",
                    components: ["40x 250W Panels", "10kW Hybrid Inverter", "20kWh Battery Bank", "Smart Controller"],
                    price: "₹7,50,000",
                    savings: "₹15,000/month",
                  },
                ].map((system, index) => (
                  <Card
                    key={system.name}
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-float border-border/50 hover:border-primary/50"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 animate-pulse-glow">
                        <Settings className="w-6 h-6" />
                      </div>

                      <h3 className="font-space-grotesk font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                        {system.name}
                      </h3>

                      <p className="text-muted-foreground mb-4">{system.description}</p>

                      <div className="space-y-2 mb-6">
                        {system.components.map((component) => (
                          <div key={component} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mr-2" />
                            {component}
                          </div>
                        ))}
                      </div>

                      <div className="bg-primary/10 rounded-lg p-4 mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-muted-foreground">System Price:</span>
                          <span className="font-space-grotesk font-bold text-lg text-primary">{system.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Monthly Savings:</span>
                          <span className="font-medium text-foreground">{system.savings}</span>
                        </div>
                      </div>

                      <Button className="w-full animate-pulse-glow hover:scale-105 transition-all duration-300">
                        Get Custom Quote
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}
