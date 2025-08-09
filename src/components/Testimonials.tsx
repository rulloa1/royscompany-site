import Image from 'next/image'

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-12">
          Testimonials
        </h2>
        
        <div className="relative">
          {/* Navigation controls */}
          <div className="flex justify-between mb-8">
            <button 
              className="text-sm font-medium flex items-center gap-2 hover:text-accent transition-colors"
              aria-label="Previous testimonial"
            >
              Prev
            </button>
            
            <button 
              className="text-sm font-medium flex items-center gap-2 hover:text-accent transition-colors"
              aria-label="Next testimonial"
            >
              Next
            </button>
          </div>
          
          {/* Testimonial card */}
          <div className="relative overflow-hidden rounded-xl">
            {/* Background image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/assets/8WqODzAAZn1DyFrHjnZvmccDug.png"
                alt="Testimonial background"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Content overlay */}
            <div className="relative z-10 p-8 md:p-12 lg:p-16">
              <blockquote>
                <p className="text-2xl md:text-3xl lg:text-4xl font-[family-name:var(--font-display)] leading-tight mb-8 max-w-3xl">
                  &ldquo;RoysCompany turned our vision into something clearer, sharper&mdash;and far more exciting.&rdquo;
                </p>
                <p className="text-base md:text-lg text-foreground/80 mb-12 max-w-xl">
                  Every step felt considered. He brought clarity with zero hand-holding.
                </p>
                
                <footer className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src="/assets/lMD5e3ZIQpq0BusF1DcsfxBMg.png"
                      alt="Daniel Ruiz"
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  <div>
                    <p className="font-medium">Daniel Ruiz</p>
                    <p className="text-sm text-muted">Head of Product, Tempo App</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
