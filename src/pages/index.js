import Head from 'next/head';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import { motion } from 'framer-motion';
import { useState } from 'react';

const inter = Inter({ subsets: ['latin'] });

// Personal Data
const personalData = {
  name: 'Sneha',
  role: 'Android Developer (Kotlin & Jetpack) | Flutter Developer | Cross-Platform Mobile Developer | AI/ML Enthusiast',
  tagline: 'Building high-performance mobile applications and intelligent solutions.',
  intro: 'I develop scalable Android and cross-platform applications using Kotlin, Jetpack, and Flutter, with a growing focus on AI-driven solutions.',
  email: 'snehacodes@gmail.com',
  github: 'https://github.com/sneha',
  linkedin: 'https://linkedin.com/in/sneha'
};

// Skills Data
const skills = {
  mobile: ['Android (Kotlin)', 'Jetpack Components (ViewModel, LiveData, Navigation)', 'Flutter (Cross-platform)'],
  programming: ['Python', 'Kotlin', 'Dart'],
  aiMl: ['Machine Learning fundamentals', 'Data preprocessing'],
  tools: ['Git & GitHub', 'Firebase', 'Android Studio', 'VS Code']
};

// Projects Data
const projects = [
  {
    title: 'AI Gesture Recognition',
    description: 'ML-based gesture detection system using Python and Machine Learning to recognize hand gestures in real-time.',
    tech: 'Python, ML, OpenCV',
    github: 'https://github.com/sneha/gesture-recognition'
  },
  {
    title: 'Flutter E-Commerce App',
    description: 'Cross-platform mobile application for e-commerce with beautiful UI and smooth user experience.',
    tech: 'Flutter, Dart, Firebase',
    github: 'https://github.com/sneha/flutter-ecommerce'
  }
];

// Currently Building Data
const currentlyBuilding = [
  'Data Structures & Algorithms',
  'Advanced Android (Jetpack Compose)',
  'Flutter Improvements',
  'Building Proofly'
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <>
      <Head>
        <title>Sneha - Android Developer | Flutter Developer | AI/ML Enthusiast</title>
        <meta name="description" content="Portfolio of Sneha - Final year CS student specializing in Android Development, Flutter, and AI/ML" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={darkMode ? 'dark' : ''}>
        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Sneha
                </span>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">About</a>
                  <a href="#skills" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">Skills</a>
                  <a href="#projects" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">Projects</a>
                  <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">Contact</a>
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
                Hi, I&apos;m <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{personalData.name}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-2 font-medium">
                {personalData.role}
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
                {personalData.tagline}
              </p>
              <p className="text-base text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                {personalData.intro}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl"
                >
                  View Projects
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20"
                >
                  Contact Me
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
                About Me
              </h2>
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  I&apos;m a final-year Computer Science student passionate about building real-world, scalable applications.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  My expertise spans across <strong>Native Android Development (Kotlin + Jetpack)</strong>,  
                  <strong> Flutter cross-platform apps</strong>, and integrating <strong>AI/ML solutions</strong> 
                  into mobile applications.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  My career goal is to work in a high-impact product-based company or innovative startup where I can 
                  contribute my mobile development and AI/ML skills to build products that make a difference.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Skills
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Mobile Development */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                    Mobile Development
                  </h3>
                  <ul className="space-y-2">
                    {skills.mobile.map((skill, index) => (
                      <li key={index} className="text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Programming */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-semibold text-purple-600 dark:text-purple-400 mb-4">
                    Programming
                  </h3>
                  <ul className="space-y-2">
                    {skills.programming.map((skill, index) => (
                      <li key={index} className="text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* AI/ML */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-4">
                    AI/ML
                  </h3>
                  <ul className="space-y-2">
                    {skills.aiMl.map((skill, index) => (
                      <li key={index} className="text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Tools */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-semibold text-orange-600 dark:text-orange-400 mb-4">
                    Tools
                  </h3>
                  <ul className="space-y-2">
                    {skills.tools.map((skill, index) => (
                      <li key={index} className="text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Projects
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 shadow-lg"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.split(', ').map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View on GitHub →
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Proofly Section - Coming Soon */}
        <section id="proofly" className="py-20 bg-gradient-to-r from-blue-900 to-purple-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="inline-block px-4 py-2 bg-yellow-500 text-black rounded-full text-sm font-semibold mb-4">
                🚀 In Progress
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Proofly (Coming Soon)
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Working on something exciting. A platform focused on showcasing real skills and proof of work. Launching soon.
              </p>
              
              {/* Visual Placeholder */}
              <div className="max-w-md mx-auto bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-4xl">🚀</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Something big is brewing...
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Currently Building Section */}
        <section id="building" className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
                Currently Building
              </h2>
              <div className="max-w-3xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentlyBuilding.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md flex items-center"
                    >
                      <span className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></span>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
                Get In Touch
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-8">
                {/* Email */}
                <motion.a
                  href={`mailto:${personalData.email}`}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center gap-3 bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-gray-700 dark:text-gray-200"
                >
                  <span className="text-2xl">📧</span>
                  <span>{personalData.email}</span>
                </motion.a>

                {/* GitHub */}
                <motion.a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center gap-3 bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-gray-700 dark:text-gray-200"
                >
                  <span className="text-2xl">🐙</span>
                  <span>GitHub</span>
                </motion.a>

                {/* LinkedIn */}
                <motion.a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center justify-center gap-3 bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-gray-700 dark:text-gray-200"
                >
                  <span className="text-2xl">💼</span>
                  <span>LinkedIn</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-gray-900 text-gray-400 text-center">
          <p>© {new Date().getFullYear()} {personalData.name}. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
