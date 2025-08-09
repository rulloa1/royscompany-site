import Image from 'next/image'
import Link from 'next/link'

export default function KoriColdBrewPage() {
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
              <span className="text-sm text-muted">003</span>
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Kōri Cold Brew
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div>
                <span className="text-sm text-muted block mb-1">Year</span>
                <span className="text-base">2024</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Branding</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Design</span>
              </div>
              
              <div>
                <span className="text-sm text-muted block mb-1">Photography</span>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-16">
              <Image
                src="/assets/X5CuRCzE5xBU3gMNcET3mM6fRAQ.png"
                alt="Kōri Cold Brew product showcase"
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
                    Kōri Cold Brew is a premium beverage brand that needed a complete identity system and packaging design to stand out in the competitive ready-to-drink coffee market. The brand aims to balance Japanese-inspired minimalism with bold, contemporary design elements.
                  </p>
                  
                  <p>
                    We developed a comprehensive brand strategy and visual language that communicates the product&apos;s key differentiators: its unique brewing process, premium ingredients, and refreshing taste profile. The design system emphasizes clean lines, thoughtful typography, and a distinctive color palette that stands out on retail shelves.
                  </p>
                  
                  <p>
                    The photography direction captures the product in aspirational yet authentic settings, highlighting the lifestyle associated with the brand while showcasing the product details. Custom product photography emphasizes texture, condensation, and the rich color of the brew.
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
                    <span>Complete brand identity system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Packaging design for retail</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Custom product photography</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Marketing collateral design</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>E-commerce website design</span>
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
