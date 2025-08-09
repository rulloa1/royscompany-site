import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="relative z-10">
          <h1 className="font-[family-name:var(--font-display)] text-6xl md:text-8xl font-bold tracking-tight leading-[0.9]">
            <span className="block">Think</span>
            <span className="block">Different</span>
          </h1>
          
          <p className="mt-6 text-xl md:text-2xl max-w-xl">
            Bold digital design and brand identity that sets you apart.
          </p>
          
          <p className="mt-4 text-sm text-muted">
            Available Jun, 2025
          </p>
        </div>
      </div>
      
      {/* Decorative images */}
      <div className="absolute top-12 right-8 md:top-16 md:right-16 xl:right-[15%] z-0 flex flex-col items-end gap-6">
        <div className="relative w-32 h-32 md:w-48 md:h-48">
          <Image 
            src="/assets/no2gOnexmGgvXkFvtdnC3Ramc.png"
            alt="Light"
            fill
            className="object-contain"
            priority
          />
        </div>
        
        <div className="relative w-12 h-12 md:w-16 md:h-16">
          <Image 
            src="/assets/bt2rOtdilzkGjTLG3kInhVJ0.svg"
            alt="Sparkle"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  )
}
