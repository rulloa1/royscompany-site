import Image from 'next/image'
import Link from 'next/link'

export default function Services() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-8">
          Key Services
        </h2>
        <p className="text-sm text-muted mb-12">
          This is what I focus on. Additional services are available upon request.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
          {/* Left column - Services description */}
          <div className="flex flex-col">
            <div className="mb-6">
              <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl mb-2">Web Design</h3>
              <h4 className="font-[family-name:var(--font-display)] text-xl md:text-2xl text-foreground/80 mb-6">Digital Design</h4>
              <h4 className="font-[family-name:var(--font-display)] text-xl md:text-2xl text-foreground/80 mb-6">Photography</h4>
              <h4 className="font-[family-name:var(--font-display)] text-xl md:text-2xl text-foreground/80 mb-10">Visual Identity</h4>
            </div>

            <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8">
              <Image
                src="/assets/DT95ZIwSs0vpuMpeiBHGtPH5Y0.png"
                alt="cover-image"
                fill
                className="object-cover"
              />
            </div>

            <p className="text-sm md:text-base leading-relaxed mb-8 max-w-md">
              I design responsive and conversion-focused websites that blend visual clarity with seamless user experience—tailored to each brand&apos;s voice and purpose.
            </p>

            <Link 
              href="/services/web-design"
              className="text-sm font-medium border-b border-accent text-accent hover:border-transparent transition-colors"
            >
              Learn More
            </Link>
          </div>

          {/* Right column - Pricing */}
          <div className="flex flex-col">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 lg:mb-12">
              <Image
                src="/assets/z005zQQ5YuYHGGlmUC9ViVISG0.png"
                alt="design-image"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative w-full rounded-lg overflow-hidden mb-8">
              <Image
                src="/assets/3ax2QaUxJAGz5JDqDzkcthOOM.png"
                alt="noise-bg"
                fill
                className="object-cover opacity-20"
              />
              <div className="relative z-10 p-6">
                <p className="text-base md:text-lg mb-8">
                  Our pricing is transparent, just like our process.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Project pricing */}
                  <div className="border border-white/10 rounded-lg p-6 bg-background/50 backdrop-blur-sm">
                    <div className="mb-4">
                      <Image
                        src="/assets/Ny12q73fpRK1uE8xLgQ0bhDEqs.svg"
                        alt="icon"
                        width={32}
                        height={32}
                      />
                    </div>
                    <h5 className="text-lg mb-2">Project</h5>
                    <p className="text-sm text-muted mb-6">For a single one-off design, starting:</p>
                    
                    <div className="mb-6">
                      <span className="text-xl font-[family-name:var(--font-display)]">$</span>
                      <span className="text-4xl font-[family-name:var(--font-display)] font-bold">6,000</span>
                    </div>
                    
                    <ul className="text-sm space-y-2 mb-8">
                      <li>Clear Project Scope</li>
                      <li>Up to 5 round of revisions</li>
                      <li>1-2 days design updates</li>
                      <li>3-4 weeks of delivery</li>
                    </ul>
                    
                    <Link 
                      href="/contact"
                      className="block w-full py-3 px-4 bg-accent text-background text-center rounded-md font-medium hover:bg-accent/90 transition-colors"
                    >
                      Start your project
                    </Link>
                  </div>
                  
                  {/* Subscriptions pricing */}
                  <div className="border border-white/10 rounded-lg p-6 bg-background/50 backdrop-blur-sm">
                    <div className="mb-4">
                      <Image
                        src="/assets/RwfVR45iZYqcz6UEFflHqNO6yo.svg"
                        alt="icon"
                        width={32}
                        height={32}
                      />
                    </div>
                    <h5 className="text-lg mb-2">Subscriptions</h5>
                    <p className="text-sm text-muted mb-6">For an ongoing design and support</p>
                    
                    <div className="mb-6">
                      <span className="text-xl font-[family-name:var(--font-display)]">$</span>
                      <span className="text-4xl font-[family-name:var(--font-display)] font-bold">18,000</span>
                      <span className="text-sm text-muted">/month</span>
                    </div>
                    
                    <ul className="text-sm space-y-2 mb-8">
                      <li>Daily Updates + Priorities</li>
                      <li>Weekly Strategy Sessions</li>
                      <li>Unlimited Revisions</li>
                      <li>Up to 5 request at a time</li>
                    </ul>
                    
                    <Link 
                      href="/contact"
                      className="block w-full py-3 px-4 bg-accent text-background text-center rounded-md font-medium hover:bg-accent/90 transition-colors"
                    >
                      Start your project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
