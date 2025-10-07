import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  ChevronDown, 
  ArrowRight, 
  Send,
  FileText,
  Wrench,
  MessageCircle,
  Phone,
  Users,
  Calendar,
  Linkedin,
  Bot
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="min-h-screen lindy-gradient">
      {/* Header */}
      <header className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-800 rounded-sm flex items-center justify-center">
              <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>
            </div>
            <span className="text-xl font-semibold text-gray-800">Lindy</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-1 text-gray-800 hover:text-gray-600 cursor-pointer">
              <span>Solutions</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="text-gray-800 hover:text-gray-600">Pricing</a>
            <a href="#" className="text-gray-800 hover:text-gray-600">Integrations</a>
            <div className="flex items-center space-x-1 text-gray-800 hover:text-gray-600 cursor-pointer">
              <span>Resources</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-800 hover:text-gray-600">Log in</a>
            <Button variant="outline" className="lindy-gray text-gray-800 border-gray-200 hover:bg-gray-200">
              Talk to sales
            </Button>
            <Button className="lindy-blue text-white hover:bg-blue-700">
              Try for free
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Banner */}
          <div className="flex items-center justify-center mb-8">
            <div className="lindy-pink text-gray-800 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2">
              <span>Introducing Lindy Gaia: the fastest AI phone agent</span>
              <div className="bg-pink-300 text-gray-800 px-3 py-1 rounded-full text-xs flex items-center space-x-1">
                <span>Available now</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Meet your first AI employee.
          </h1>
          
          {/* Sub-headline */}
          <p className="text-xl text-gray-800 mb-12 max-w-2xl mx-auto">
            Lindy is the simplest way for businesses to create, manage, and share agents. Now with just a prompt.
          </p>
          
          {/* Input Field */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <Input 
              type="text" 
              placeholder="How can I help? Describe your agent and I'll build it."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full h-14 text-lg px-6 pr-20 bg-white border-gray-300 rounded-lg"
            />
            <div className="absolute left-4 bottom-2 flex items-center space-x-2">
              <Button size="sm" className="lindy-gray text-gray-800 hover:bg-gray-200 h-8 px-3">
                <FileText className="w-4 h-4 mr-1" />
                Build apps
              </Button>
            </div>
            <Button 
              size="sm" 
              className="absolute right-2 top-2 lindy-blue text-white hover:bg-blue-600 h-10 w-10 rounded-full"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Feature Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <FileText className="w-4 h-4 mr-2" />
              Personal website
            </Button>
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <Wrench className="w-4 h-4 mr-2" />
              Customer Support
            </Button>
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <Wrench className="w-4 h-4 mr-2" />
              Outbound Sales Calls
            </Button>
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <FileText className="w-4 h-4 mr-2" />
              Lead gen
            </Button>
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <Wrench className="w-4 h-4 mr-2" />
              Meeting Recorder
            </Button>
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <FileText className="w-4 h-4 mr-2" />
              LinkedIn outreach
            </Button>
            <Button variant="outline" className="lindy-yellow text-gray-800 border-yellow-200 hover:bg-yellow-200 h-10 px-4">
              <Wrench className="w-4 h-4 mr-2" />
              Support Chatbot
            </Button>
          </div>

          {/* Social Proof */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Your next hire isn't human. These teams know.
            </h2>
            
            {/* Company Logos */}
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-8 items-center justify-items-center">
              <div className="text-gray-600 font-semibold text-sm">APP LOVIN</div>
              <div className="text-gray-600 font-semibold text-sm">ruuster</div>
              <div className="text-gray-600 font-semibold text-sm">TURING</div>
              <div className="text-gray-600 font-semibold text-sm">Thesis</div>
              <div className="text-gray-600 font-semibold text-sm">VCFO</div>
              <div className="text-gray-600 font-semibold text-sm">TERROS</div>
              <div className="text-gray-600 font-semibold text-sm">GC AI</div>
              <div className="text-gray-600 font-semibold text-sm">antidote</div>
              <div className="text-gray-600 font-semibold text-sm">roc</div>
              <div className="text-gray-600 font-semibold text-sm">cilothouse</div>
              <div className="text-gray-600 font-semibold text-sm">THREAT TEC</div>
              <div className="text-gray-600 font-semibold text-sm">BLACKBIRD</div>
              <div className="text-gray-600 font-semibold text-sm">Desquared</div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button 
          size="lg" 
          className="w-14 h-14 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 shadow-lg"
        >
          <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-gray-800 rounded-sm"></div>
          </div>
        </Button>
      </div>
    </div>
  )
}
