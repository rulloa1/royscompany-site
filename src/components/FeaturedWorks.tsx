import Image from 'next/image'
import Link from 'next/link'

export default function FeaturedWorks() {
  const works = [
    {
      id: '001',
      title: 'Asterix Platform',
      description: 'A sleek B2B SaaS dashboard built to simplify complex workflows and enhance decision-making for logistics teams.',
      link: '/works/asterix-platform',
      tags: ['Website Design', 'Branding', 'Visual Identity'],
      year: '2025'
    },
    {
      id: '002',
      title: 'NOIR Studio®',
      description: 'Built to simplify complex workflows and enhance decision-making.',
      link: '/works/noir-studio',
      tags: ['Brand Design', 'Aesthetic', 'Creative'],
      year: '2022'
    },
    {
      id: '003',
      title: 'Kōri Cold Brew',
      description: 'A powerful, sleek B2B SaaS dashboard designed for logistics teams to simplify complex workflows.',
      link: '/works/k%C5%8Dri-cold-brew',
      tags: ['Branding', 'Design', 'Photography'],
      year: '2024'
    }
  ]

  return (
    <section className="py-16 md:py-24" id="work">
      <div className="container max-w-6xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-12">
          Featured Works
          <span className="text-muted ml-2">(03)</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <div key={work.id} className={`flex flex-col ${index === 0 ? 'md:col-span-2' : ''}`}>
              <Link href={work.link} className="group">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg mb-6">
                  <Image
                    src="/assets/X5CuRCzE5xBU3gMNcET3mM6fRAQ.png"
                    alt={work.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                
                <div className="mb-3">
                  <span className="text-sm text-muted">{work.id}</span>
                </div>
                
                <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl mb-2">
                  {work.title}
                </h3>
                
                <p className="text-sm text-foreground/80 mb-4 max-w-md">
                  {work.description}
                </p>
                
                <div className="flex items-center mb-6">
                  <Link 
                    href={work.link}
                    className="text-sm font-medium border-b border-accent text-accent hover:border-transparent transition-colors"
                  >
                    Visit Website
                  </Link>
                </div>
                
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-y-2">
                    <div className="w-1/4">
                      <span className="text-xs text-muted">Year</span>
                      <p className="text-sm">{work.year}</p>
                    </div>
                    
                    <div className="w-3/4">
                      <div className="flex flex-col gap-1">
                        {work.tags.map((tag, i) => (
                          <span key={i} className="text-sm">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
