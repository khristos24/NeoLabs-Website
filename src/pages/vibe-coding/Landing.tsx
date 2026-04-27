import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Code, Sparkles, Zap, Brain } from 'lucide-react';
import vibeCodingLogo from '../../assets/main-vcc-logo.png';

export default function VibeCodingLanding() {
  const features = [
    {
      icon: MessageSquare,
      title: 'Home',
      description: 'AI-curated “what to build today” feed, daily prompt challenges, and streaks to keep you shipping.',
    },
    {
      icon: Sparkles,
      title: 'Core',
      description: 'AI-assisted lessons, write-ups, practice prompts, mid-quizzes, and exams to unlock the next module.',
    },
    {
      icon: Code,
      title: 'Labs',
      description: 'AI-scaffolded projects and rotating challenges—the same workflow we used to code this product.',
    },
    {
      icon: Zap,
      title: 'Library',
      description: 'Glossary, prompt packs, and reusable snippets authored and refreshed by AI.',
    },
    {
      icon: Brain,
      title: 'Profile',
      description: 'Scholarship codes, offline locker, badges, and unified access across devices.',
    },
  ];

  return (
    <div className="bg-[#1E1E26] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
          />
        </div>

        {/* Floating Code Brackets */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-20 text-purple-400/30 text-6xl"
        >
          &lt;
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-32 right-20 text-purple-400/30 text-6xl"
        >
          /&gt;
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-8 inline-block"
            >
              <img
                src={vibeCodingLogo}
                alt="Vibe_Coding.core"
                className="w-[448px] h-[448px] mx-auto drop-shadow-2xl"
              />
            </motion.div>
            
            <h1 className="mb-6 text-white">
              Built by AI, for learning with AI
            </h1>
            
            <p className="text-gray-300 max-w-3xl mx-auto mb-12">
              Vibe_Coding.core is a learning toolkit for AI-assisted coding—built as a stunt with AI doing most of the work. Learn how to ship software with plain language, guided by the same AI patterns used to create it.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/vibe-coding/pricing"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 inline-flex items-center justify-center group"
              >
                Explore Access
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/vibe-coding/how-it-works"
                className="px-8 py-4 bg-transparent border-2 border-purple-500 text-purple-400 rounded-full hover:bg-purple-900/30 transition-all duration-300"
              >
                See the System
              </Link>
              <button className="px-8 py-4 bg-purple-900/40 text-white rounded-full hover:bg-purple-900/60 transition-all duration-300">
                Continue in App
              </button>
            </div>

            {/* Typing Animation Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="bg-[#2a2a35] border border-purple-500/30 rounded-xl p-6 max-w-2xl mx-auto text-left"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <code className="text-purple-400">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.1 }}
                >
                  {'>'}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.7, duration: 2 }}
                  className="text-gray-300"
                >
                  {' "Ship a mobile-first course app with offline lessons and weekly labs."'}
                </motion.span>
              </code>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-purple-500 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-purple-500 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">How It Works</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              How this AI-built toolkit teaches you to build with AI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 hover:border-purple-500 transition-all duration-300"
              >
                <div className="absolute -top-4 left-8 w-8 h-8 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full flex items-center justify-center text-white">
                  {index + 1}
                </div>
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Build */}
      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">What Can You Build?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              From simple apps to complex systems
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Mobile Apps', desc: 'iOS and Android applications', examples: 'Todo apps, Social media, E-commerce' },
              { title: 'Web Applications', desc: 'Full-stack web experiences', examples: 'Dashboards, SaaS platforms, Admin panels' },
              { title: 'Games & Interactive', desc: 'Engaging interactive experiences', examples: '2D games, Simulations, Educational tools' },
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 hover:border-purple-500 transition-all duration-300"
              >
                <h3 className="mb-3 text-white">{category.title}</h3>
                <p className="text-gray-400 mb-4">{category.desc}</p>
                <p className="text-purple-400">{category.examples}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { metric: '90%', label: 'Code Auto-Generated' },
              { metric: '70%', label: 'Faster Development' },
              { metric: '95%', label: 'Accuracy Rate' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-600 to-purple-500 p-8 rounded-2xl text-center"
              >
                <div className="mb-2 text-white">{stat.metric}</div>
                <p className="text-purple-100">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-purple-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Ready to Experience the Future?</h2>
            <p className="mb-8 text-purple-100">
              Join thousands of developers already building with Vibe_Coding.core
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/vibe-coding/pricing"
                className="px-8 py-4 bg-white text-purple-600 rounded-full hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center group"
              >
                Get Started Free
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/vibe-coding/how-it-works"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                See How It Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
