"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Act-GS.jpg-xeievGssKDvObhdU2zhTJeVIa82i5D.jpeg",
    title: "Act-GS",
    subtitle: "Advanced Gastrointestinal Care",
    description: "Complete solution for digestive health with probiotics and prebiotics",
  },
  {
    id: 2,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Act-G.jpg-dmTF2hKpoIib9WYn3wBbLAZbkSBuor.jpeg",
    title: "Act-G",
    subtitle: "Gut Health Restoration",
    description: "Restore and maintain optimal gut microbiome balance",
  },
  {
    id: 3,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Clo-MD.jpg-E7HW0SYeNThvu1h4WTSfHUafT9lI56.jpeg",
    title: "CLO-MD",
    subtitle: "Mental Health Support",
    description: "Effective treatment for anxiety and related conditions",
  },
  {
    id: 4,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cycus%20Susp..jpg-KHdSHW3kUsVlN7TN0MoBT0iAjvaz4R.jpeg",
    title: "Cycus",
    subtitle: "Pediatric Calcium Supplement",
    description: "Essential calcium support for growing children",
  },
  {
    id: 5,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cetra.jpg-9NWrZhmWvPpKj0YsUULyRXrDFDmaof.jpeg",
    title: "Cetra",
    subtitle: "Allergy Relief",
    description: "Comprehensive antihistamine for allergic conditions",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative h-[70vh] overflow-hidden bg-gradient-to-br from-background to-muted">
      <div
        className="absolute inset-0 flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="w-full flex-shrink-0 relative">
            <div className="container mx-auto px-4 h-full flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h1 className="text-4xl md:text-6xl font-bold text-primary">{slide.title}</h1>
                    <h2 className="text-xl md:text-2xl text-muted-foreground">{slide.subtitle}</h2>
                  </div>
                  <p className="text-lg text-foreground/80 max-w-md">{slide.description}</p>
                  <div className="flex gap-4">
                    <Button size="lg">Learn More</Button>
                    <Button variant="outline" size="lg">
                      Contact Us
                    </Button>
                  </div>
                </div>
                <div className="relative h-96 lg:h-full">
                  <Image
                    src={slide.image || "/placeholder.svg"}
                    alt={slide.title}
                    fill
                    className="object-contain"
                    priority={index === 0}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur"
        onClick={nextSlide}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-primary" : "bg-primary/30"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}
