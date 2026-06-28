import ScrollReveal from './ScrollReveal'

export default function Contact() {
  return (
    <section id="contact" className="section-padding section-glow relative">
      <div className="max-w-7xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Build Something{' '}
            <span className="animated-gradient-text">Amazing</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-pink-500 mb-8 rounded-full mx-auto"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
            I&apos;m open to new opportunities in React Native and Frontend Development.
            Whether you have a project in mind or just want to connect — let&apos;s talk.
          </p>
          <p className="text-gray-500 text-sm mb-10">
            📍 Noida (Open to relocate – NCR) &nbsp;|&nbsp; 📅 30 days notice &nbsp;|&nbsp; 💬 Flexible for interviews
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="mailto:kashishkhanijo28@gmail.com"
              className="btn-magnetic group bg-accent hover:bg-indigo-500 text-white px-7 py-3.5 rounded-full font-medium transition-all duration-300 flex items-center gap-3 hover:shadow-lg hover:shadow-accent/30"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              kashishkhanijo28@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/kashish-khanijo-a00230240"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic group bg-white/5 hover:bg-accent border border-white/10 hover:border-accent text-white px-7 py-3.5 rounded-full font-medium transition-all duration-300 flex items-center gap-3"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          <a
            href="tel:+918708352706"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +91 8708352706
          </a>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="border-t border-white/5 pt-8 mt-16">
            <p className="text-gray-600 text-sm">
              Designed &amp; Built by Kashish Khanijo © {new Date().getFullYear()}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
