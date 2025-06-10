import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function EcosystemPartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Key Partners</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">It Takes an Ecosystem</h2>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-lg">
              Successfully implementing LERs requires strong partnerships and strategic coordination. Each stakeholder
              brings a unique and critical perspective.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 mt-12">
          <Card>
            <CardHeader>
              <CardTitle>T3 Ecosystem Map</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-500">
                Provides an overview of the types of key players and the role each of them play in LER implementation,
                adoption and use.
              </p>
              <Button variant="outline" className="mt-4">
                View Ecosystem Map
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Smart Resume Ecosystem Map</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-500">
                Categorizes specific organizations based on the role that they play in the ecosystem.
              </p>
              <Button variant="outline" className="mt-4">
                View Smart Resume Map
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
