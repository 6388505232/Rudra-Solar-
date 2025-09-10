"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Users, Zap, Award, Leaf } from "lucide-react"

interface StatItemProps {
  icon: React.ReactNode
  value: number
  suffix: string
  label: string
  delay?: number
}

function StatItem({ icon, value, suffix, label, delay = 0 }: StatItemProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      const increment = value / 100
      const counter = setInterval(() => {
        setCount((prev) => {
          if (prev >= value) {
            clearInterval(counter)
            return value
          }
          return Math.min(prev + increment, value)
        })
      }, 20)
      return () => clearInterval(counter)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return (
    <div className="text-center group">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-all duration-300 animate-pulse-glow">
        {icon}
      </div>
      <div className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-2">
        {Math.floor(count)}
        {suffix}
      </div>
      <p className="text-muted-foreground">{label}</p>
    </div>
  )
}

export function Stats() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-space-grotesk font-bold text-3xl lg:text-4xl text-foreground mb-4">
            Powering India's Solar Revolution
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who have made the switch to clean, renewable energy
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <StatItem
            icon={<Users className="w-8 h-8 text-primary" />}
            value={5000}
            suffix="+"
            label="Happy Customers"
            delay={0}
          />
          <StatItem
            icon={<Zap className="w-8 h-8 text-primary" />}
            value={50}
            suffix="MW"
            label="Solar Installed"
            delay={200}
          />
          <StatItem
            icon={<Award className="w-8 h-8 text-primary" />}
            value={15}
            suffix="+"
            label="Years Experience"
            delay={400}
          />
          <StatItem
            icon={<Leaf className="w-8 h-8 text-primary" />}
            value={25000}
            suffix="T"
            label="CO₂ Saved"
            delay={600}
          />
        </div>
      </div>
    </section>
  )
}
