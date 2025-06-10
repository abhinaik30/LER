import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FloatingElement } from "@/components/ui/floating-element"
import { Network, RefreshCw, Cog } from "lucide-react"

export function GettingStartedSection() {
  const cards = [
    {
      title: "LER Ecosystem",
      description:
        "The LER ecosystem encompasses all entities that have an interest in or stand to benefit from the adoption of LERs, including organizations, partners, learners, employers, and educational institutions.",
      icon: Network,
      color: "bg-blue-100 text-blue-600",
      hoverColor: "group-hover:bg-blue-200",
      cardHover: "hover:bg-blue-50",
      titleHover: "group-hover:text-blue-900",
    },
    {
      title: "LER Lifecycle",
      description:
        "Full lifecycle implementations enable critical stages: credentials being issued, received and stored by learners, and verified for learning and employment opportunities.",
      icon: RefreshCw,
      color: "bg-green-100 text-green-600",
      hoverColor: "group-hover:bg-green-200",
      cardHover: "hover:bg-green-50",
      titleHover: "group-hover:text-green-900",
    },
    {
      title: "Technology",
      description:
        "LERs are open standards-based, machine-actionable, digital records constructed as verifiable credentials that meet industry standards and support education and employment.",
      icon: Cog,
      color: "bg-purple-100 text-purple-600",
      hoverColor: "group-hover:bg-purple-200",
      cardHover: "hover:bg-purple-50",
      titleHover: "group-hover:text-purple-900",
    },
  ]

  return (
    <section id="getting-started" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <FloatingElement delay={300}>
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                Getting Started
              </div>
            </FloatingElement>
            <FloatingElement delay={600}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">LERs for Beginners</h2>
            </FloatingElement>
            <FloatingElement delay={900}>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-lg">
                Before you get started with LER implementation, it is helpful to grow your understanding of the purpose
                of LERs, what the ecosystem looks like and what the implementation process entails.
              </p>
            </FloatingElement>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {cards.map((card, index) => (
            <FloatingElement key={card.title} delay={1200 + index * 200}>
              <Card
                className={`h-full transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:scale-105 shadow-lg cursor-pointer group ${card.cardHover} border-0`}
              >
                <CardHeader className="pb-4 transition-all duration-300">
                  <div
                    className={`w-14 h-14 rounded-xl ${card.color} ${card.hoverColor} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-md group-hover:shadow-lg`}
                  >
                    <card.icon className="w-7 h-7 transition-all duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle className={`text-xl font-bold transition-all duration-300 ${card.titleHover}`}>
                    {card.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 leading-relaxed transition-all duration-300 group-hover:text-gray-700">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            </FloatingElement>
          ))}
        </div>
      </div>
    </section>
  )
}
