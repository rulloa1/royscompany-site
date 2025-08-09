import Link from 'next/link'

export default function ContactPage() {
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
        <section className="py-16 md:py-24">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="max-w-2xl">
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8">
                Contact
              </h1>
              
              <p className="text-xl mb-8 text-foreground/80">
                Ready to discuss your project? I&apos;m always open to new collaborations, 
                inquiries, and conversations about design, branding, and digital experiences.
              </p>
              
              <div className="mt-12">
                <h2 className="font-[family-name:var(--font-display)] text-2xl mb-4">
                  Get in touch
                </h2>
                
                <a 
                  href="mailto:hello@royscompany.com" 
                  className="inline-block text-xl text-accent border-b border-accent hover:border-transparent transition-colors"
                >
                  hello@royscompany.com
                </a>
              </div>
              
              <div className="mt-16 pt-8 border-t border-white/10">
                <p className="text-foreground/60">
                  Based in Cupertino, CA<br />
                  Working with clients worldwide
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
