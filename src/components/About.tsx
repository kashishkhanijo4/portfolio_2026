import ScrollReveal from './ScrollReveal'

export default function About() {
  return (
    <section id="about" className="section-padding section-glow relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-pink-500 mb-10 rounded-full"></div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <ScrollReveal delay={100}>
            <div>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                I&apos;m a React Native &amp; Frontend Developer with 2.8+ years of experience building
                and shipping scalable web and mobile applications. Skilled in React, React Native,
                Redux, and Firebase, with strong expertise in cross-platform iOS app development,
                secure API integration, and end-to-end product delivery.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Currently maintaining a live React Native iOS application published on the App Store
                at iDreambiz. Previously led full-cycle development at Innovize Tech Solutions,
                driving key architecture decisions for mobile and web platforms.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                BCA in Software Engineering from Maharshi Dayanand University (2021–2024).
                Based in Noida, open to relocate across NCR or work remotely.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-gray-400 font-medium">Available — 30 days notice period</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="glass-card p-8 rounded-2xl card-tilt">
              <h3 className="font-bold text-xl mb-6 text-white">Quick Facts</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-xl">⚡</span>
                  <span className="text-gray-400">2.8+ years shipping production apps</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl">📱</span>
                  <span className="text-gray-400">Live iOS app on the App Store (OxyMoney)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl">🔒</span>
                  <span className="text-gray-400">Secure API integration with SSL pinning</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl">💳</span>
                  <span className="text-gray-400">Fintech, e-commerce &amp; affiliate domains</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl">🚀</span>
                  <span className="text-gray-400">End-to-end delivery &amp; App Store deployment</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-xl">📍</span>
                  <span className="text-gray-400">Noida — Open to relocate or remote</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
