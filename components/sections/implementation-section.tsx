import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight } from "lucide-react"
import { FloatingElement } from "@/components/ui/floating-element"

export function ImplementationSection() {
  const phases = [
    {
      id: "phase1",
      title: "Phase 1: Getting Started",
      description: "Identify Lead, Assess Context, and Establish Scope to begin your implementation journey.",
      image: "https://thumbs.dreamstime.com/b/lets-get-started-written-blackboard-49967712.jpg",
      imageAlt: "Team planning and initial project setup",
      steps: [
        "Identify project lead and key stakeholders",
        "Assess current context and needs",
        "Establish initial project scope",
      ],
    },
    {
      id: "phase2",
      title: "Phase 2: Ecosystem Engagement",
      description: "Secure Support, Form Implementation Team, and Engage Users to build your network.",
      image: "https://tse2.mm.bing.net/th?id=OIP.CkSlutCAovbRcjEci2F6NQHaGK&pid=Api&P=0&h=220",
      imageAlt: "Team collaboration and stakeholder meetings",
      steps: [
        "Secure leadership support",
        "Form implementation team with diverse stakeholders",
        "Engage end users early in the process",
      ],
    },
    {
      id: "phase3",
      title: "Phase 3: Project Setup",
      description: "Refine Scope, Define Success & Establish Evaluation Plan, and Create Action Plan & Timeline.",
      image: "https://i.pinimg.com/originals/3e/bc/d0/3ebcd0720f6c6f4cad1252f687b14cbf.jpg",
      imageAlt: "Project planning documents and timeline creation",
      steps: [
        "Refine project scope with stakeholder input",
        "Define success metrics and evaluation plan",
        "Create detailed action plan and timeline",
      ],
    },
    {
      id: "phase4",
      title: "Phase 4: Implementing and Piloting",
      description:
        "Develop Programmatic & Technological Foundation, Conduct User Testing, and Complete End-to-End Pilot.",
      image: "https://www.aimcom.com/wp-content/uploads/2019/08/79398147_s.jpg",
      imageAlt: "Technology development and user testing",
      steps: [
        "Develop technological infrastructure",
        "Conduct iterative user testing",
        "Complete end-to-end pilot with real users",
      ],
    },
    {
      id: "phase5",
      title: "Phase 5: Scaling and Iterating",
      description: "Create Continuous Feedback loops, Establish Systems for Sustainability, and Work Toward Scale.",
      image: "https://tse1.mm.bing.net/th?id=OIP.mxCdZO6D08QgT_EPgIHpVQHaE8&pid=Api&P=0&h=220",
      imageAlt: "Growth charts and continuous improvement",
      steps: [
        "Implement continuous feedback mechanisms",
        "Establish systems for long-term sustainability",
        "Develop strategy for scaling implementation",
      ],
    },
  ]

  return (
    <section id="implementation" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <FloatingElement delay={300}>
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Implementation</div>
            </FloatingElement>
            <FloatingElement delay={600}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">LER Implementation Guide</h2>
            </FloatingElement>
            <FloatingElement delay={900}>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-lg">
                This guide outlines phases and details steps and considerations within each to ensure a successful
                implementation and to set the foundation for sustainability.
              </p>
            </FloatingElement>
          </div>
        </div>
        <div className="mx-auto mt-12">
          <Tabs defaultValue="phase1" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              {phases.map((phase) => (
                <TabsTrigger key={phase.id} value={phase.id} className="transition-all duration-300 hover:bg-gray-100">
                  {phase.id.replace("phase", "Phase ")}
                </TabsTrigger>
              ))}
            </TabsList>
            {phases.map((phase) => (
              <TabsContent key={phase.id} value={phase.id} className="p-6 border rounded-lg mt-4">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/2 lg:w-2/5">
                    <div className="relative group overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl">
                      <img
                        src={phase.image || "/placeholder.svg"}
                        alt={phase.imageAlt}
                        className="w-full h-auto object-cover rounded-lg transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end">
                        <div className="p-4 text-white">
                          <p className="font-medium">{phase.title}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2 lg:w-3/5">
                    <h3 className="text-2xl font-bold">{phase.title}</h3>
                    <p className="text-gray-500 mt-2">{phase.description}</p>
                    <ul className="mt-4 space-y-2">
                      {phase.steps.map((step, index) => (
                        <li key={index} className="flex items-center gap-2 group">
                          <div className="rounded-full bg-primary/10 p-1 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                            <ArrowRight className="h-4 w-4 text-primary" />
                          </div>
                          <span className="transition-all duration-300 group-hover:translate-x-1">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
