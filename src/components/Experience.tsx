import ScrollReveal from './ScrollReveal'

const experiences = [
  {
    role: 'iOS Developer (React Native)',
    company: 'iDreambiz',
    website: 'https://idreambiz.com',
    period: 'Nov 2025 — Present',
    points: [
      'Developing and maintaining the OxyMoney iOS app using React Native with high performance and smooth UX',
      'Integrating secure APIs with SSL pinning and authentication flows; managing app builds via Xcode',
      'Building and maintaining company admin panel in ReactJS with API integration and data management',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Innovize Tech Solutions',
    website: 'https://innovizetechsolution.com',
    period: 'Oct 2024 — Oct 2025',
    points: [
      'Led full-cycle development of scalable web and mobile applications using React Native',
      'Optimised performance using React, Redux; managed state, auth flows, and third-party integrations',
      'Maintained high code quality and improved development processes across the team',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Growwlancer Private Limited',
    website: 'https://growwlancer.com',
    period: 'Jun 2024 — Sep 2024',
    remote: true,
    points: [
      'Built and delivered responsive websites and admin panels using HTML, CSS, and JavaScript',
      'Collaborated using Git for version control and maintained clean, structured codebases',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding section-glow relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-pink-500 mb-10 rounded-full"></div>
          <p className="text-gray-400 text-lg mb-10">2.8+ years of professional experience</p>
        </ScrollReveal>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <ScrollReveal key={exp.role + exp.company} delay={index * 200}>
              <div className="relative pl-8 border-l-2 border-white/10">
                {/* Timeline dot */}
                <div className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-gradient-to-br from-accent to-pink-500">
                  {index === 0 && (
                    <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-30"></span>
                  )}
                </div>

                <div className="glass-card rounded-2xl p-8 card-tilt">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent font-medium hover:underline text-sm"
                      >
                        {exp.company}
                      </a>
                      {exp.remote && (
                        <span className="ml-2 text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20">
                          Remote
                        </span>
                      )}
                    </div>
                    <span className="text-gray-500 text-sm bg-white/5 px-4 py-1.5 rounded-full border border-white/10 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-gray-400 text-sm">
                        <span className="text-accent mt-0.5">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Education */}
        <ScrollReveal delay={600}>
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-white mb-6">Education</h3>
            <div className="glass-card p-6 rounded-2xl card-tilt">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white">Bachelor of Computer Applications (BCA)</h4>
                  <p className="text-gray-400">Software Engineering — Maharshi Dayanand University</p>
                </div>
                <span className="text-gray-500 text-sm bg-white/5 px-4 py-1.5 rounded-full border border-white/10 font-medium">
                  2021 — 2024
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
