"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FloatingElement } from "@/components/ui/floating-element"
import { BookOpen, Users, Award, Target, Lightbulb, BarChart3 } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 overflow-hidden">
      {/* Floating Decorative Elements */}
      <FloatingElement className="absolute top-20 left-10" delay={500} float={true} duration={4}>
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
          <BookOpen className="w-8 h-8 text-blue-600" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute top-32 right-20" delay={1000} float={true} duration={3.5}>
        <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center rotate-12">
          <Users className="w-6 h-6 text-pink-600" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute top-60 left-1/4" delay={1500} float={true} duration={4.5}>
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
          <Award className="w-7 h-7 text-green-600" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute bottom-40 right-10" delay={2000} float={true} duration={3}>
        <div className="w-18 h-18 bg-purple-100 rounded-lg flex items-center justify-center -rotate-12">
          <Target className="w-8 h-8 text-purple-600" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute bottom-60 left-16" delay={2500} float={true} duration={4}>
        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
          <Lightbulb className="w-6 h-6 text-yellow-600" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute top-80 right-1/4" delay={3000} float={true} duration={3.5}>
        <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center rotate-45">
          <BarChart3 className="w-8 h-8 text-indigo-600" />
        </div>
      </FloatingElement>

      {/* Background Geometric Shapes */}
      <FloatingElement className="absolute top-40 left-1/3 opacity-10" delay={800} float={true} duration={5}>
        <div className="w-64 h-64 bg-blue-200 rounded-full"></div>
      </FloatingElement>

      <FloatingElement className="absolute bottom-20 right-1/4 opacity-10" delay={1200} float={true} duration={4.5}>
        <div className="w-48 h-48 bg-pink-200 rounded-lg rotate-12"></div>
      </FloatingElement>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <FloatingElement delay={500}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to the Future of{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Learning & Employment
              </span>
            </h1>
          </FloatingElement>

          <FloatingElement delay={1000}>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              LERs are digital records of learning and employment that help individuals securely communicate their
              skills and experiences in the modern workforce.
            </p>
          </FloatingElement>

          <FloatingElement delay={1500}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-lg transition-transform hover:scale-105"
              >
                <Link href="#getting-started">Get Started</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg transition-transform hover:scale-105"
              >
                <Link href="#resources">Explore Resources</Link>
              </Button>
            </div>
          </FloatingElement>
        </div>
      </div>
    </section>
  )
}
