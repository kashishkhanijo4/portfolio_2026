import ScrollReveal from './ScrollReveal'

const projects = [
  {
    title: 'OxyMoney',
    subtitle: 'Fintech iOS App',
    platform: 'React Native — iOS',
    description:
      'Built and deployed a live fintech iOS app with secure API integration, SSL pinning, and authentication flows. Features instant RuPay prepaid card issuance, digital gold rewards, bill payments across 300+ billers, and smart money management.',
    tech: ['React Native', 'TypeScript', 'Redux', 'SSL Pinning', 'Xcode', 'REST APIs', 'Biometric Auth'],
    highlights: [
      'Live on the App Store with real users',
      'Secure API integration with SSL pinning',
      'App builds and deployments via Xcode',
      'Pixel-perfect UI with 60fps animations',
    ],
    link: 'https://apps.apple.com/in/app/oxymoney/id6745511371',
    linkText: 'App Store',
    gradient: 'from-indigo-500 to-blue-500',
    icon: '💳',
  },
  {
    title: 'Earning Handle',
    subtitle: 'Website & Mobile App',
    platform: 'React Native, React, Redux, Firebase, MongoDB',
    description:
      'Led full-stack development of a cross-platform mobile app (Android & iOS) and responsive website. Integrated APIs and Firebase for real-time data, improving user retention.',
    tech: ['React Native', 'ReactJS', 'Redux', 'Firebase', 'MongoDB', 'REST APIs', 'Push Notifications'],
    highlights: [
      'Full-stack: mobile app + responsive website',
      'Firebase integration for real-time data',
      'Commission dashboard with earnings viz',
      'Cross-platform Android & iOS deployment',
    ],
    link: 'https://www.earninghandle.com',
    linkText: 'Website',
    gradient: 'from-pink-500 to-rose-500',
    icon: '💰',
  },
  {
    title: 'Book My Yagna',
    subtitle: 'Digital Product Website',
    platform: 'ReactJS, Redux, MongoDB',
    description:
      'Led end-to-end development of a digital services website. Integrated APIs via Axios and improved UX, boosting engagement over the prior version.',
    tech: ['ReactJS', 'Redux', 'MongoDB', 'Axios', 'Responsive Design'],
    highlights: [
      'End-to-end development from scratch',
      'API integration via Axios',
      'Improved UX boosting engagement',
      'Mobile-first responsive design',
    ],
    link: '#',
    linkText: '',
    gradient: 'from-teal-500 to-emerald-500',
    icon: '🕉️',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding section-glow relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-pink-500 mb-10 rounded-full"></div>
        </ScrollReveal>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 200}>
              <div className="glass-card rounded-2xl p-8 md:p-10 card-tilt relative overflow-hidden group">
                {/* Top accent line */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}>
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        {project.title}
                        <span className="text-gray-500 font-normal text-lg ml-2">— {project.subtitle}</span>
                      </h3>
                      <p className="text-accent font-medium mt-1 text-sm">{project.platform}</p>
                    </div>
                  </div>
                  {project.link !== '#' && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="btn-magnetic text-accent hover:text-white hover:bg-accent font-medium text-sm border border-accent/30 px-5 py-2.5 rounded-full transition-all duration-300">
                      {project.linkText} ↗
                    </a>
                  )}
                </div>

                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-sm text-gray-300 mb-3">Key Contributions:</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-gray-400 text-sm">
                        <span className="text-accent mt-0.5">●</span>{h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="skill-tag text-accent/80 text-xs font-medium px-3 py-1.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
