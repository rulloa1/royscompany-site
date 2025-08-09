import Image from 'next/image'
import Link from 'next/link'

export default function AsterixPlatformPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation header with back button */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-sm bg-background/80 border-b border-white/10">
        <div className="container max-w-6xl mx-auto px-6 py-4">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-sm hover:text-accent transition-colors w-fit"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to home
          </Link>
        </div>
      </header>

      <main>
        {/* Hero section */}
        <section className="py-12 md:py-16">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="flex flex-col gap-4 mb-8">
              <span className="text-sm text-muted">001</span>
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Asterix Platform
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div>
                <span className="text-sm text-muted block mb-1">Year</span>
                <span className="text-base">2025</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Website Design</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Branding</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Visual Identity</span>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-16">
              <Image
                src="/assets/X5CuRCzE5xBU3gMNcET3mM6fRAQ.png"
                alt="Asterix Platform dashboard"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Project description */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-2">
                <h2 className="font-[family-name:var(--font-display)] text-2xl mb-6">
                  Project Overview
                </h2>
                
                <div className="space-y-4 text-foreground/80">
                  <p>
                    Asterix Platform is a sleek B2B SaaS dashboard built to simplify complex workflows and enhance decision-making for logistics teams. The platform combines powerful data visualization with an intuitive interface that makes complex operations manageable.
                  </p>
                  
                  <p>
                    Working closely with the client&apos;s product team, we developed a comprehensive design system that prioritizes clarity and efficiency while maintaining visual appeal. The result is a platform that reduces cognitive load and increases productivity for logistics professionals.
                  </p>
                  
                  <p>
                    The branding and visual identity were crafted to reflect the platform&apos;s core values: precision, reliability, and innovation. A clean, modern aesthetic with thoughtful color coding helps users navigate complex data structures with ease.
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl mb-6">
                  Key Features
                </h3>
                
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Real-time logistics tracking dashboard</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Customizable workflow management tools</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Advanced data visualization components</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Responsive design for all device types</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Comprehensive design system</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
