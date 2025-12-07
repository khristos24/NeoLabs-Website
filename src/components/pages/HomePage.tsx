import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FloatingCubes } from '../3d/FloatingCubes';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import {
  Globe,
  Smartphone,
  Monitor,
  Cloud,
  Shield,
  Brain,
  Server,
  Zap,
  TrendingUp,
  Users,
  ArrowRight,
} from 'lucide-react';
import vibeCodingLogo from '../../assets/vibe-coding-logo.png';

const services = [
  { icon: Globe, title: 'Websites & Web Apps', color: 'from-blue-500 to-cyan-400' },
  { icon: Cloud, title: 'SaaS Platforms', color: 'from-cyan-500 to-blue-400' },
  { icon: Smartphone, title: 'Mobile/Desktop Software', color: 'from-[#1f5bff] to-[#00c8ff]' },
  { icon: Brain, title: 'AI & LLM Training', color: 'from-purple-500 to-pink-400' },
  { icon: Shield, title: 'Cybersecurity & Docs', color: 'from-red-500 to-orange-400' },
  { icon: Server, title: 'Cloud Infrastructure', color: 'from-indigo-500 to-purple-400' },
];

const metrics = [
  { label: 'LTV Increase', value: '340%', icon: TrendingUp },
  { label: 'Performance Boost', value: '85%', icon: Zap },
  { label: 'Client Satisfaction', value: '99%', icon: Users },
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
          <FloatingCubes />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white" />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-32 pb-20"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="mb-8"
          >
            <h1 className="text-7xl lg:text-8xl mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Software Vendors for the Future.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We build premium SaaS products, AI systems, cybersecurity pipelines, and cloud-native
            apps — for clients and for the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="group px-8 py-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white rounded-full hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/calculator"
              className="px-8 py-4 bg-white text-blue-600 rounded-full border-2 border-blue-600 hover:bg-blue-50 transition-all duration-300"
            >
              Calculate Estimate
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-blue-600 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-blue-600 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Service Highlights */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-gray-600">Comprehensive solutions for modern businesses</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}
                  >
                    <service.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Enterprise-grade solutions built with cutting-edge technology
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-blue-600 hover:gap-4 transition-all"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Flagship Client Spotlight */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4">Flagship Client Success</h2>
            <p className="text-xl text-blue-100">Transforming businesses with measurable results</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20"
              >
                <metric.icon className="mx-auto mb-4" size={48} />
                <div className="text-5xl mb-2">{metric.value}</div>
                <div className="text-blue-100">{metric.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all"
            >
              View Case Studies
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Vibe Coding Teaser */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(138,92,255,0.3),transparent_50%)]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className="inline-block mb-8"
            >
              <img src={vibeCodingLogo} alt="Vibe_Coding.core" className="h-36 mx-auto" />
            </motion.div>

            <h2 className="text-5xl mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Flagship Innovation
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Vibe_Coding.core — An AI-assisted coding workflow that lets you build apps, games, and
              systems by talking. The future of development is here.
            </p>

            <Link
              to="/vibe-coding"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
            >
              Explore Vibe Coding
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Partnership Logos */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-4 text-gray-800">Trusted Technology Partners</h2>
            <p className="text-xl text-gray-600">
              Powered by industry-leading cloud, AI, and DevOps technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {['AWS', 'Google Cloud', 'Azure', 'OpenAI', 'Docker', 'Kubernetes', 'TensorFlow', 'React'].map(
              (partner, index) => (
                <motion.div
                  key={partner}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="text-center p-6 text-2xl text-gray-400"
                >
                  {partner}
                </motion.div>
              )
            )}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/partnerships"
              className="inline-flex items-center gap-2 text-blue-600 hover:gap-4 transition-all"
            >
              View All Partnerships
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-600">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-5xl mb-6">Let's Build Your Next Project</h2>
          <p className="text-xl text-blue-100 mb-8">
            Transform your vision into reality with cutting-edge technology
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all"
          >
            Book a Consultation
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
