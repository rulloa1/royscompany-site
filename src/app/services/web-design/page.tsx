import Image from 'next/image'
import Link from 'next/link'

export default function WebDesignPage() {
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
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Web Design
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div>
                <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-8">
                  <Image
                    src="/assets/DT95ZIwSs0vpuMpeiBHGtPH5Y0.png"
                    alt="Web design showcase"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                
                <div className="space-y-4 text-foreground/80">
                  <p>
                    At RoysCompany, we design responsive and conversion-focused websites that blend visual clarity with seamless user experience—tailored to each brand&apos;s voice and purpose.
                  </p>
                  
                  <p>
                    Our web design approach combines strategic thinking with creative execution, ensuring that every element serves both aesthetic and functional purposes. We believe that great design should not only look beautiful but also drive results.
                  </p>
                </div>
              </div>
              
              <div>
                <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-8">
                  <Image
                    src="/assets/z005zQQ5YuYHGGlmUC9ViVISG0.png"
                    alt="Design process visualization"
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="space-y-4 text-foreground/80">
                  <p>
                    Our web design services include comprehensive UX research, wireframing, prototyping, visual design, and development-ready handoff. We work closely with clients throughout the process to ensure that the final product exceeds expectations.
                  </p>
                  
                  <p>
                    Whether you need a complete website redesign, a new product landing page, or an e-commerce platform, our team brings expertise and attention to detail to every project.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Service details section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl mb-4">
                  Research & Strategy
                </h3>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• User research and persona development</li>
                  <li>• Competitive analysis</li>
                  <li>• Information architecture</li>
                  <li>• Content strategy</li>
                  <li>• SEO optimization planning</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl mb-4">
                  Design & Development
                </h3>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• Wireframing and prototyping</li>
                  <li>• Responsive UI design</li>
                  <li>• Interactive elements and animations</li>
                  <li>• Design systems creation</li>
                  <li>• Developer handoff and support</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl mb-4">
                  Testing & Optimization
                </h3>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• Usability testing</li>
                  <li>• Performance optimization</li>
                  <li>• A/B testing</li>
                  <li>• Analytics implementation</li>
                  <li>• Post-launch support</li>
                </ul>
              </div>
            </div>
            
            {/* CTA section */}
            <div className="bg-background/30 border border-white/10 rounded-lg p-8 md:p-12">
              <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl mb-4">
                Ready to elevate your digital presence?
              </h2>
              
              <p className="text-foreground/80 mb-8 max-w-xl">
                Let&apos;s discuss how our web design services can help your brand stand out and achieve your business goals. From concept to launch, we&apos;ll be your partner every step of the way.
              </p>
              
              <Link 
                href="/contact"
                className="inline-block py-3 px-6 bg-accent text-background rounded-md font-medium hover:bg-accent/90 transition-colors"
              >
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
