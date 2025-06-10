"use client"

import { FloatingElement } from "@/components/ui/floating-element"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Book, Users, FileText, BarChart3, Lightbulb, Target } from "lucide-react"

export function ResourcesSection() {
  const resources = [
    {
      title: "Implementation Guides",
      description: "Step-by-step guides for implementing LER systems in your organization",
      icon: Book,
      color: "bg-blue-100 text-blue-600",
      hoverColor: "group-hover:bg-blue-200",
      cardHover: "hover:bg-blue-50",
      titleHover: "group-hover:text-blue-900",
    },
    {
      title: "Community Forums",
      description: "Connect with other LER implementers and share experiences",
      icon: Users,
      color: "bg-green-100 text-green-600",
      hoverColor: "group-hover:bg-green-200",
      cardHover: "hover:bg-green-50",
      titleHover: "group-hover:text-green-900",
    },
    {
      title: "Technical Documentation",
      description: "Comprehensive technical resources for developers and IT teams",
      icon: FileText,
      color: "bg-purple-100 text-purple-600",
      hoverColor: "group-hover:bg-purple-200",
      cardHover: "hover:bg-purple-50",
      titleHover: "group-hover:text-purple-900",
    },
    {
      title: "Case Studies",
      description: "Real-world examples of successful LER implementations",
      icon: BarChart3,
      color: "bg-orange-100 text-orange-600",
      hoverColor: "group-hover:bg-orange-200",
      cardHover: "hover:bg-orange-50",
      titleHover: "group-hover:text-orange-900",
    },
    {
      title: "Best Practices",
      description: "Proven strategies and methodologies for LER success",
      icon: Lightbulb,
      color: "bg-yellow-100 text-yellow-600",
      hoverColor: "group-hover:bg-yellow-200",
      cardHover: "hover:bg-yellow-50",
      titleHover: "group-hover:text-yellow-900",
    },
    {
      title: "Standards & Compliance",
      description: "Information about LER standards and compliance requirements",
      icon: Target,
      color: "bg-pink-100 text-pink-600",
      hoverColor: "group-hover:bg-pink-200",
      cardHover: "hover:bg-pink-50",
      titleHover: "group-hover:text-pink-900",
    },
  ]

  return (
    <section id="resources" className="relative w-full py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <FloatingElement delay={300}>
            <p className="text-sm font-medium text-blue-600 mb-4 tracking-wide uppercase">Essential Destinations</p>
          </FloatingElement>

          <FloatingElement delay={600}>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Essential Resources Hub</h2>
          </FloatingElement>

          <FloatingElement delay={900}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover curated collections of the most valuable websites, tools, and platforms to accelerate your
              learning and career growth.
            </p>
          </FloatingElement>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {resources.map((resource, index) => (
            <FloatingElement key={resource.title} delay={1200 + index * 200}>
              <Card
                className={`h-full transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 hover:scale-105 border-0 shadow-md cursor-pointer group ${resource.cardHover}`}
              >
                <CardHeader className="pb-4 transition-all duration-300">
                  <div
                    className={`w-12 h-12 rounded-lg ${resource.color} ${resource.hoverColor} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <resource.icon className="w-6 h-6 transition-all duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle
                    className={`text-xl font-semibold text-gray-900 transition-all duration-300 ${resource.titleHover}`}
                  >
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-gray-600 mb-4 leading-relaxed flex-1 transition-all duration-300 group-hover:text-gray-800">
                    {resource.description}
                  </p>
                  <Button
                    variant="ghost"
                    className="p-0 h-auto text-blue-600 hover:text-blue-700 transition-all duration-300 group-hover:translate-x-2 self-start"
                  >
                    Learn More
                    <ExternalLink className="ml-2 w-4 h-4 transition-all duration-300 group-hover:scale-110" />
                  </Button>
                </CardContent>
              </Card>
            </FloatingElement>
          ))}
        </div>

        {/* Glossary Section */}
        <div className="text-center">
          <FloatingElement delay={2000}>
            <p className="text-sm font-medium text-purple-600 mb-4 tracking-wide uppercase">Essential Definitions</p>
          </FloatingElement>

          <FloatingElement delay={2300}>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Glossary</h3>
          </FloatingElement>

          <FloatingElement delay={2600}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
              Define essential terms and jargon specific to this site and to the LER Ecosystem.
            </p>
          </FloatingElement>

          <FloatingElement delay={2900}>
            <Button
              size="lg"
              className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              View Glossary
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </FloatingElement>
        </div>
      </div>
    </section>
  )
}
