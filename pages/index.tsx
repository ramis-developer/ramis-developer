import Head from 'next/head'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Head>
        <title>Ramis Sharshenov - Full-Stack Developer</title>
        <meta name="description" content="Ramis Sharshenov - 15-year-old Full-Stack Developer from Bishkek, Kyrgyzstan" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
              👨‍💻 Ramis Sharshenov
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              Full-Stack Developer | Student Developer
            </p>
            <div className="flex justify-center space-x-4 mb-8">
              <a href="https://linkedin.com/in/ramis-sharshenov" 
                 className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
                LinkedIn
              </a>
              <a href="mailto:rsedy28@gmail.com" 
                 className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors">
                Email
              </a>
              <a href="tel:+996508138887" 
                 className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors">
                Phone
              </a>
            </div>
          </header>

          {/* About Section */}
          <section className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">🚀 About Me</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              I'm a <strong>15-year-old passionate programmer</strong> from Bishkek, Kyrgyzstan, 
              dedicated to becoming one of the most influential developers in the tech industry. 
              Currently studying programming through the "OkurMen" course, I'm building a strong 
              foundation in modern web development technologies.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl mb-2">📍</div>
                <div className="font-semibold">Location</div>
                <div className="text-gray-600 dark:text-gray-400">Bishkek, Kyrgyzstan</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🎓</div>
                <div className="font-semibold">Education</div>
                <div className="text-gray-600 dark:text-gray-400">OkurMen Programming Course</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🌍</div>
                <div className="font-semibold">Languages</div>
                <div className="text-gray-600 dark:text-gray-400">English, Kyrgyz, Russian</div>
              </div>
            </div>
          </section>

          {/* Tech Stack */}
          <section className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">🛠️ Tech Stack</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Frontend Development</h3>
                <div className="flex flex-wrap gap-2">
                  {['JavaScript', 'React', 'Redux', 'HTML5', 'CSS3', 'Bootstrap'].map((tech) => (
                    <span key={tech} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Backend Development</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python'].map((tech) => (
                    <span key={tech} className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">🎯 My Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: '🛒 Интернет магазин', type: 'E-commerce' },
                { name: '☕ StarBucks', type: 'Business' },
                { name: '🏥 Healthycarely', type: 'Healthcare' },
                { name: '🚗 Авто покраски', type: 'Automotive' },
                { name: '📚 Comics', type: 'Entertainment' },
                { name: '🎮 Unitidlet', type: 'Gaming' },
                { name: '🎨 Северяночка', type: 'Design' },
                { name: '🔐 Signy', type: 'Security' },
                { name: '🚗 Rolls-Royce', type: 'Luxury' },
                { name: '🧠 Genius', type: 'AI' }
              ].map((project) => (
                <div key={project.name} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <div className="text-lg font-semibold text-gray-800 dark:text-white">{project.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{project.type}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">📞 Contact Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">📧</span>
                  <div>
                    <div className="font-semibold">Email</div>
                    <a href="mailto:rsedy28@gmail.com" className="text-blue-600 hover:underline">rsedy28@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">📱</span>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <a href="tel:+996508138887" className="text-blue-600 hover:underline">+996 508 138 887</a>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">📍</span>
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-gray-600 dark:text-gray-400">st. Sovetsky 29k, Bishkek, Kyrgyzstan</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Quote */}
          <section className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-8 text-center text-white">
            <blockquote className="text-xl md:text-2xl font-semibold mb-4">
              "I can't tell you much about myself in IT, but I know for sure that I am good or will be"
            </blockquote>
            <p className="text-purple-100">- Ramis Sharshenov</p>
          </section>
        </div>
      </main>
    </>
  )
} 