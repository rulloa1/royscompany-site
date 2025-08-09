import Image from 'next/image'

export default function Clients() {
  // Client logo SVGs - using 4 unique logos repeated to create 12 total
  const clientLogos = [
    '/assets/Vgwv1eb7nJDTV04pGs79mAd2U.svg',
    '/assets/LDYyyT6kS9MUKdP1M5pW5Jnh55Y.svg',
    '/assets/P3vx9Et7DSaPNPaRTjMTBEJgnI.svg',
    '/assets/XUsG1Smv6nNIh88BOJ9aFV9IVE.svg',
    '/assets/Vgwv1eb7nJDTV04pGs79mAd2U.svg',
    '/assets/LDYyyT6kS9MUKdP1M5pW5Jnh55Y.svg',
    '/assets/Vgwv1eb7nJDTV04pGs79mAd2U.svg',
    '/assets/LDYyyT6kS9MUKdP1M5pW5Jnh55Y.svg',
    '/assets/P3vx9Et7DSaPNPaRTjMTBEJgnI.svg',
    '/assets/XUsG1Smv6nNIh88BOJ9aFV9IVE.svg',
    '/assets/Vgwv1eb7nJDTV04pGs79mAd2U.svg',
    '/assets/LDYyyT6kS9MUKdP1M5pW5Jnh55Y.svg'
  ]

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="/assets/kuDoRP3rCgx5c6V6s3osLEejDas.png"
          alt="Background texture"
          fill
          className="object-cover"
        />
      </div>
      
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-4">
          Selected Clients
          <span className="text-muted ml-2">(2018-25)</span>
        </h2>
        
        <p className="text-sm md:text-base max-w-2xl mb-12">
          I collaborate with startups and global brands to create design-led digital products — helping them grow through clear, expressive, and scalable design systems.
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {clientLogos.map((logo, index) => (
            <div 
              key={`${logo}-${index}`}
              className="aspect-square bg-background/50 backdrop-blur-sm border border-white/10 rounded-lg flex items-center justify-center p-6 hover:border-accent/30 transition-colors"
            >
              <Image
                src={logo}
                alt={`Client logo ${index + 1}`}
                width={80}
                height={80}
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
