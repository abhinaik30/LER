import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Header() {
  return (
    <header className="w-full py-4 px-6 bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">
          LER Project Showcase
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
            About
          </Link>
          <div className="relative group">
            <button className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              Resources
              <ChevronDown className="ml-1 h-4 w-4" />
            </button>
          </div>
          <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
            Contact
          </Link>
        </nav>

        <Button className="bg-gray-900 hover:bg-gray-800 text-white">Join the Directory</Button>
      </div>
    </header>
  )
}
