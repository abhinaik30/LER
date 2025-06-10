"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FloatingElement } from "@/components/ui/floating-element"
import { Users, FileText, BarChart3 } from "lucide-react"

export function WhatIsLerSection() {
  return (
    <section id="what-is-ler" className="relative w-full py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <FloatingElement delay={300}>
            <div className="space-y-6">
              <div className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
                Understanding LERs
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">What is an LER?</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Simply, LERs are a digital record of an individual's learning and employment experience. They are
                  intended to be a tool to help people better understand their skills and communicate them in a secure,
                  verifiable way.
                </p>
                <p>
                  Education Design Lab defines LERs as "digital records of learning and experience that are linked to
                  and controlled by learners and earners. An interoperable, well-governed LER ecosystem has the
                  potential to transform the future of work so that it is more equitable, efficient, and effective for
                  everyone involved."
                </p>
              </div>
            </div>
          </FloatingElement>

          <FloatingElement delay={600}>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Who uses an LER?</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4 p-4 rounded-lg transition-all duration-300 hover:bg-blue-50 hover:shadow-md hover:translate-x-2 cursor-pointer group">
                    <div className="rounded-full bg-blue-100 p-3 flex-shrink-0 transition-all duration-300 group-hover:bg-blue-200 group-hover:scale-110 group-hover:rotate-3">
                      <Users className="h-6 w-6 text-blue-600 transition-all duration-300 group-hover:text-blue-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2 transition-all duration-300 group-hover:text-blue-900">
                        Learners/Earners
                      </h3>
                      <p className="text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-800">
                        Can use their verified, digital credentials to better understand and communicate their skills as
                        well as share verified experiences with employers and training institutions.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-lg transition-all duration-300 hover:bg-green-50 hover:shadow-md hover:translate-x-2 cursor-pointer group">
                    <div className="rounded-full bg-green-100 p-3 flex-shrink-0 transition-all duration-300 group-hover:bg-green-200 group-hover:scale-110 group-hover:rotate-3">
                      <FileText className="h-6 w-6 text-green-600 transition-all duration-300 group-hover:text-green-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2 transition-all duration-300 group-hover:text-green-900">
                        Issuers
                      </h3>
                      <p className="text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-800">
                        Entities including institutions, organizations, individuals, or training providers that provide
                        evidence of skills or achievements for a learner.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-lg transition-all duration-300 hover:bg-purple-50 hover:shadow-md hover:translate-x-2 cursor-pointer group">
                    <div className="rounded-full bg-purple-100 p-3 flex-shrink-0 transition-all duration-300 group-hover:bg-purple-200 group-hover:scale-110 group-hover:rotate-3">
                      <BarChart3 className="h-6 w-6 text-purple-600 transition-all duration-300 group-hover:text-purple-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2 transition-all duration-300 group-hover:text-purple-900">
                        Relying Parties
                      </h3>
                      <p className="text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-800">
                        Those that can use information contained in LERs to make decisions, such as employers
                        determining if a candidate has desired skills.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </FloatingElement>
        </div>
      </div>
    </section>
  )
}
