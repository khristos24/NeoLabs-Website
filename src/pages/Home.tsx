import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Smartphone, Cloud, Brain, Shield, Server, Gamepad2, Code, TrendingUp, Users, Zap } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import vibeCodingLogo from '../assets/vibe-coding-logo.png';
import heroLogo from '../assets/hero-bolt.png';
import vibeCodingTeaserLogo from '../assets/4_20250613_064319_0003.png';

export default function Home() {
  const services = [
    { icon: Globe, title: 'Websites & Web Apps', color: 'from-blue-500 to-cyan-400' },
    { icon: Code, title: 'SaaS Platforms', color: 'from-cyan-500 to-blue-400' },
    { icon: Smartphone, title: 'Mobile/Desktop Software', color: 'from-[#1f5bff] to-[#00c8ff]' },
    { icon: Brain, title: 'AI & LLM Training', color: 'from-cyan-600 to-blue-500' },
    { icon: Shield, title: 'Cybersecurity & Docs', color: 'from-blue-500 to-cyan-600' },
    { icon: Cloud, title: 'Cloud Infrastructure', color: 'from-cyan-400 to-blue-600' },
  ];

  const partners = [
    'AWS', 'Google Cloud', 'Azure', 'OpenAI', 'Docker', 'Kubernetes'
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-[#1f5bff]/20 to-[#00c8ff]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src={heroLogo}
              alt="Neo Labs"
              animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-8 inline-block w-36 h-36 mx-auto drop-shadow-2xl"
            />
            
            <h1 className="mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Software Vendors for the Future
            </h1>
            
            <p className="text-gray-600 max-w-3xl mx-auto mb-12">
              We build premium SaaS products, AI systems, cybersecurity pipelines, and cloud-native apps — for clients and for the world.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white rounded-full hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 inline-flex items-center justify-center group"
              >
                Get Started
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/calculator"
                className="px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-all duration-300"
              >
                Calculate Estimate
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-blue-600 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-blue-600 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Service Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive software solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group relative bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-2 text-gray-800">{service.title}</h3>
                <p className="text-gray-600">Premium solutions built with cutting-edge technology</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Client Spotlight */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Flagship Client Success
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Transforming businesses with measurable results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, metric: '350%', label: 'LTV Increase' },
              { icon: Zap, metric: '10x', label: 'Performance Boost' },
              { icon: Cloud, metric: '99.9%', label: 'Uptime' },
              { icon: Users, metric: '1M+', label: 'Active Users' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="mb-2 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
                  {stat.metric}
                </div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vibe_Coding.core Teaser */}
      <section className="py-24 bg-gradient-to-br from-[#1E1E26] to-[#2a2a35] text-white relative overflow-hidden">
        {/* Animated purple glow */}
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
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-purple-900/40 rounded-full mb-6">
                <span className="text-purple-400">In-House Innovation</span>
              </div>
              <h2 className="mb-6">Introducing Vibe_Coding.core</h2>
              <p className="text-gray-300 mb-8">
                An AI-assisted coding workflow that lets you build apps, games, and systems by talking. Experience the future of software development.
              </p>
              <Link
                to="/vibe-coding"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 group"
              >
                Explore Vibe Coding
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={vibeCodingTeaserLogo} alt="Vibe Coding" className="w-72 h-72 drop-shadow-2xl" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partnership Logos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-gray-800">Trusted Partners</h2>
            <p className="text-gray-600">Powered by industry-leading technologies</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <span className="bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
                  {partner}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Let's Build Your Next Project</h2>
            <p className="mb-8 text-blue-100">
              Transform your ideas into reality with our expert team
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all duration-300 group"
            >
              Book a Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
