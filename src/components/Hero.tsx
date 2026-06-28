'use client'
import { useEffect, useState } from 'react'

const roles = [
  'React Native Developer',
  'Frontend Engineer',
  'iOS App Developer',
  'Mobile App Developer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? currentRole.substring(0, text.length - 1)
              : currentRole.substring(0, text.length + 1)
          )
        },
        isDeleting ? 50 : 100
      )
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient"></div>

      {/* Floating orbs */}
      <div className="floating-orb"></div>
      <div className="floating-orb"></div>
      <div className="floating-orb"></div>

      {/* Dot grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>
      </div>

      <div className="relative z-10 section-padding pt-32 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </span>
              <span className="text-gray-400 text-sm">Available for opportunities</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up animate-fade-in-up-delay-1">
              Kashish Khanijo
            </h1>

            <div className="h-12 mb-8 animate-fade-in-up animate-fade-in-up-delay-2">
              <h2 className="text-2xl md:text-3xl font-medium">
                <span className="text-gray-400">I&apos;m a </span>
                <span className="animated-gradient-text font-bold">{text}</span>
                <span className="text-accent animate-pulse">|</span>
              </h2>
            </div>

            <p className="text-lg text-gray-400 max-w-2xl mb-10 leading-relaxed animate-fade-in-up animate-fade-in-up-delay-3">
              2.8+ years of experience building &amp; shipping scalable mobile and web apps.
              Currently maintaining a live iOS application on the App Store.
              Specialized in React Native, TypeScript, Redux &amp; secure API integrations.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up animate-fade-in-up-delay-4">
              <a
                href="#projects"
                className="btn-magnetic bg-accent text-white px-8 py-3.5 rounded-full font-medium hover:bg-indigo-500 transition-all hover:shadow-lg hover:shadow-accent/30"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="btn-magnetic border border-white/20 text-white px-8 py-3.5 rounded-full font-medium hover:bg-white/5 transition-all"
              >
                Get In Touch
              </a>
              <a
                href="https://www.linkedin.com/in/kashish-khanijo-a00230240"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic border border-white/20 text-white px-6 py-3.5 rounded-full font-medium hover:bg-white/5 transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-16 animate-fade-in-up animate-fade-in-up-delay-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">2.8+</p>
                <p className="text-gray-500 text-sm mt-1">Years Exp</p>
              </div>
              <div className="w-px bg-white/10"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">3+</p>
                <p className="text-gray-500 text-sm mt-1">Production Apps</p>
              </div>
              <div className="w-px bg-white/10"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">Live</p>
                <p className="text-gray-500 text-sm mt-1">App Store</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-accent/60 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
