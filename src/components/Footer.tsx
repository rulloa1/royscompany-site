import Link from 'next/link'

export default function Footer() {
  const navItems = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '/services/web-design' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '/contact' },
  ]
  
  return (
    <footer className="border-t border-white/10 py-12 md:py-16">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div className="mb-8 md:mb-0">
            <h3 className="font-[family-name:var(--font-display)] text-xl mb-4">
              Ready to work together?
            </h3>
            <a 
              href="mailto:hello@royscompany.com" 
              className="text-accent border-b border-accent hover:border-transparent transition-colors"
            >
              hello@royscompany.com
            </a>
          </div>
          
          <nav className="flex flex-col md:flex-row gap-4 md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm hover:text-accent transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="text-sm text-muted">
          © 2025 RoysCompany
        </div>
      </div>
    </footer>
  )
}
