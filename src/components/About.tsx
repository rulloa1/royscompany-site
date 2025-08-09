import Image from 'next/image'
import Link from 'next/link'

export default function About() {
  return (
    <section className="py-16 md:py-24" id="about">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left column - Text content */}
          <div className="lg:w-2/3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl mb-6">
              Multidisciplinary designer based in
            </h2>
            <h3 className="font-[family-name:var(--font-display)] text-xl text-muted mb-8">
              Cupertino, CA and working with global brands.
            </h3>
            
            <p className="text-sm text-muted mb-12 max-w-sm">
              Specialized in translating brands into unique and immersive digital user experiences.
            </p>
            
            <div className="mb-12">
              <Image
                src="/assets/zpR3gZPWGVMUbkcVTyf5mUZln1k.svg"
                alt="RoysCompany logo"
                width={120}
                height={40}
                className="mb-8"
              />
              
              <div className="space-y-4 text-sm md:text-base">
                <p>
                  I&apos;m a multidisciplinary designer based in Cupertino, CA, working with clients worldwide to craft bold digital experiences and distinctive brand identities.
                </p>
                
                <p>
                  I focus on web design, product interfaces, and visual systems — blending clarity, structure, and creative direction to build work that feels both functional and expressive.
                </p>
                
                <p>
                  Outside of design, I explore photography through a separate portfolio, which continues to inform how I think about light, emotion, and visual rhythm.
                </p>
                
                <p>
                  For enquiries, collaboration requests or job opportunities, don&apos;t hesitate to{' '}
                  <Link 
                    href="/contact" 
                    className="border-b border-accent text-accent hover:border-transparent transition-colors"
                  >
                    get in touch
                  </Link>.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {/* Work Experience */}
              <div>
                <h4 className="text-muted text-sm mb-4">001</h4>
                <h5 className="font-[family-name:var(--font-display)] text-lg mb-6">Work Experience</h5>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-sm">2024 - Now</p>
                    <h6 className="font-medium">Independent Digital Designer</h6>
                    <p className="text-sm text-muted">Cupertino, CA / Remote</p>
                  </div>
                  
                  <div>
                    <p className="text-sm">2022 – 2024</p>
                    <h6 className="font-medium">Web Digital Designer</h6>
                    <p className="text-sm text-muted">Studio Orbit, Remote</p>
                  </div>
                  
                  <div>
                    <p className="text-sm">2020 – 2022</p>
                    <h6 className="font-medium">Senior Product Designer</h6>
                    <p className="text-sm text-muted">Northwest® Agency, CA</p>
                  </div>
                  
                  <div>
                    <p className="text-sm">2018 – 2020</p>
                    <h6 className="font-medium">Junior Visual Designer</h6>
                    <p className="text-sm text-muted">Lumo Creative, CA</p>
                  </div>
                </div>
              </div>
              
              {/* Awards & Recognitions */}
              <div>
                <h4 className="text-muted text-sm mb-4">002</h4>
                <h5 className="font-[family-name:var(--font-display)] text-lg mb-6">Awards & Recognitions</h5>
                
                <div className="space-y-6">
                  <div>
                    <h6 className="font-medium">Statera Rebrand</h6>
                    <p className="text-sm text-muted">SOTD – Awwwards</p>
                  </div>
                  
                  <div>
                    <h6 className="font-medium">Kōri Cold Brew Website</h6>
                    <p className="text-sm text-muted">SOTD – CSS Design Awards</p>
                  </div>
                  
                  <div>
                    <h6 className="font-medium">NOIR Studio®</h6>
                    <p className="text-sm text-muted">Mobile of the Day – FWA</p>
                  </div>
                  
                  <div>
                    <h6 className="font-medium">Asterix Dashboard</h6>
                    <p className="text-sm text-muted">SOTD – Awwwards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right column - Profile image */}
          <div className="lg:w-1/3 order-first lg:order-last">
            <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden">
              <Image
                src="/assets/0Ifar4c9S639bk5cUnFpQVLlCJY.png"
                alt="Profile image"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
