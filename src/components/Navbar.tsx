'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()
  
  const navItems = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '/services/web-design' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-sm bg-background/80 border-b border-white/10">
      <div className="container max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link 
          href="/" 
          className="font-[family-name:var(--font-display)] text-xl tracking-tight hover:opacity-80 transition-opacity"
        >
          RoysCompany
        </Link>
        
        <nav className="flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm transition-colors hover:text-accent ${
                pathname === item.href ? "text-accent" : "text-foreground/80"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
