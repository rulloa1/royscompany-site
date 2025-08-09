import React from 'react'

export default function FAQ() {
  const faqItems = [
    {
      question: "What services do you offer?",
      answer: "I focus on digital design and brand identity — including websites, apps, and visual systems. I also offer design direction and consulting when needed."
    },
    {
      question: "Do you work with startups or only big brands?",
      answer: "I work with both startups and established brands. For startups, I offer scalable design systems that can grow with your business. For larger companies, I help refine and evolve existing brand identities."
    },
    {
      question: "What's your typical process like?",
      answer: "My process typically includes discovery, strategy, design concepts, refinement, and delivery. I maintain clear communication throughout, with regular check-ins and collaborative feedback sessions."
    },
    {
      question: "Do you also develop the websites you design?",
      answer: "Yes, I can handle development for most projects or work with your development team. I specialize in creating developer-friendly design systems and can provide technical specifications and assets."
    },
    {
      question: "How can we start working together?",
      answer: "The best way to start is by reaching out through the contact form. We'll schedule an initial consultation to discuss your project needs, timeline, and budget before creating a tailored proposal."
    }
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-4">
          FAQs
        </h2>
        
        <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl mb-12">
          Any questions?
        </h3>
        
        <div className="space-y-12 max-w-3xl">
          {faqItems.map((item, index) => (
            <div key={index} className="border-b border-white/10 pb-8">
              <h4 className="font-[family-name:var(--font-display)] text-xl md:text-2xl mb-4">
                {item.question}
              </h4>
              <p className="text-foreground/80">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
