import Image from 'next/image'
import Link from 'next/link'

export default function NoirStudioPage() {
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
              <span className="text-sm text-muted">002</span>
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                NOIR Studio®
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div>
                <span className="text-sm text-muted block mb-1">Year</span>
                <span className="text-base">2022</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Brand Design</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Aesthetic</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Creative</span>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-16">
              <Image
                src="/assets/X5CuRCzE5xBU3gMNcET3mM6fRAQ.png"
                alt="NOIR Studio brand design"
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
                    NOIR Studio® is a minimalist brand identity system built to simplify complex workflows and enhance decision-making for creative teams. The design language embraces negative space and high contrast to create a distinctive visual presence that stands out in the competitive creative agency market.
                  </p>
                  
                  <p>
                    Working with the founding team, we developed a comprehensive brand system that balances sophistication with approachability. The monochromatic palette is punctuated with strategic color accents that guide users through different service offerings and content categories.
                  </p>
                  
                  <p>
                    The brand identity extends across digital and physical touchpoints, maintaining consistency while adapting to different contexts. Typography plays a central role in the system, with custom letter spacing and weight combinations that create a recognizable voice across all communications.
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
                    <span>Minimalist visual identity system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Custom typography treatment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Monochromatic palette with accent colors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Brand guidelines and asset library</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Digital and print collateral design</span>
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
