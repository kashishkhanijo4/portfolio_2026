import ScrollReveal from './ScrollReveal'

const skillCategories = [
  {
    title: 'Mobile Development',
    icon: '📱',
    color: 'from-indigo-500 to-blue-500',
    skills: [
      'React Native',
      'React Native CLI',
      'iOS (Xcode)',
      'Android Studio',
      'Expo',
      'Native Modules',
      'SSL Pinning',
      'App Store Deployment',
    ],
  },
  {
    title: 'Frontend Development',
    icon: '🌐',
    color: 'from-pink-500 to-rose-500',
    skills: [
      'ReactJS',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Bootstrap',
      'Core UI',
      'Responsive Design',
    ],
  },
  {
    title: 'State & Data',
    icon: '🔄',
    color: 'from-teal-500 to-emerald-500',
    skills: [
      'Redux',
      'Context API',
      'RESTful APIs',
      'Firebase',
      'MongoDB',
      'Axios',
      'AsyncStorage',
      'Real-time Data',
    ],
  },
  {
    title: 'Tools & Practices',
    icon: '⚙️',
    color: 'from-amber-500 to-orange-500',
    skills: [
      'Git & GitHub',
      'Xcode Builds',
      'VS Code',
      'Mobile-First Design',
      'Code Review',
      'CI/CD',
      'Auth Flows',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding section-glow relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-pink-500 mb-10 rounded-full"></div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 150}>
              <div className="glass-card rounded-2xl p-6 card-tilt h-full group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="font-bold text-lg mb-4 text-white">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag text-gray-400 text-sm px-3 py-1.5 rounded-full">
                      {skill}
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
