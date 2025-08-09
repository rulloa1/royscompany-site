'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Showreel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const images = [
    {
      src: '/assets/l5yuYqaQGruoJcN2hwcjYXrwh90.png',
      alt: 'Candreva — Portfolio',
      title: 'Candreva — Portfolio'
    },
    {
      src: '/assets/43XHW5XyY6dBILzWPjutTOnr7kI.png',
      alt: 'Watch Face Concept',
      title: 'Watch Face Concept'
    },
    {
      src: '/assets/o6Vhnrg3rBMZBkLPi5U83KCkaqM.png',
      alt: 'Opal',
      title: 'Opal'
    },
    {
      src: '/assets/vNEqyuBem7USu6TBv1i93pQ6A44.png',
      alt: 'Doconomy',
      title: 'Doconomy'
    },
    {
      src: '/assets/UALNPksLDXZ8WkUB3D6HM98VNQs.png',
      alt: 'Hubfolio — Creative Agency',
      title: 'Hubfolio — Creative Agency'
    },
    {
      src: '/assets/FN0Df2KTiMK09tVuITrebK6U.png',
      alt: 'Orange Studio',
      title: 'Orange Studio'
    }
  ]

  // Duplicate images to create a loop effect
  const allImages = [...images, ...images, ...images, ...images]

  useEffect(() => {
    const checkScroll = () => {
      if (!scrollContainerRef.current) return
      
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10) // 10px buffer
    }
    
    const scrollContainer = scrollContainerRef.current
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScroll)
      checkScroll() // Initial check
      
      return () => scrollContainer.removeEventListener('scroll', checkScroll)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return
    
    const container = scrollContainerRef.current
    const scrollAmount = container.clientWidth * 0.8
    
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    })
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-8">
          Showreel
          <span className="text-muted ml-2">(2025)</span>
        </h2>
        
        <div className="relative">
          {/* Carousel container */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {allImages.map((image, index) => (
              <motion.div 
                key={`${image.src}-${index}`}
                className="min-w-[280px] md:min-w-[400px] h-[320px] md:h-[450px] snap-start flex flex-col"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-sm text-center">{image.title}</p>
              </motion.div>
            ))}
          </div>
          
          {/* Navigation arrows */}
          <div className="flex justify-between w-full absolute top-1/2 -translate-y-1/2 pointer-events-none">
            <motion.button
              onClick={() => scroll('left')}
              className={`w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-white/10 flex items-center justify-center pointer-events-auto ${
                !canScrollLeft ? 'opacity-30 cursor-not-allowed' : 'opacity-100 cursor-pointer'
              }`}
              whileHover={canScrollLeft ? { scale: 1.1 } : {}}
              whileTap={canScrollLeft ? { scale: 0.95 } : {}}
              disabled={!canScrollLeft}
            >
              <Image 
                src="/assets/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg" 
                alt="Previous"
                width={24}
                height={24}
              />
            </motion.button>
            
            <motion.button
              onClick={() => scroll('right')}
              className={`w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-white/10 flex items-center justify-center pointer-events-auto ${
                !canScrollRight ? 'opacity-30 cursor-not-allowed' : 'opacity-100 cursor-pointer'
              }`}
              whileHover={canScrollRight ? { scale: 1.1 } : {}}
              whileTap={canScrollRight ? { scale: 0.95 } : {}}
              disabled={!canScrollRight}
            >
              <Image 
                src="/assets/11KSGbIZoRSg4pjdnUoif6MKHI.svg" 
                alt="Next"
                width={24}
                height={24}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
