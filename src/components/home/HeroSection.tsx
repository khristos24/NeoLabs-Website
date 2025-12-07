import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FloatingCubes } from '../3d/FloatingCubes';
import { DataStreams } from '../3d/DataStreams';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/40">
      {/* 3D Background Elements */}
      <FloatingCubes />
      <DataStreams />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 85, 255, .05) 25%, rgba(0, 85, 255, .05) 26%, transparent 27%, transparent 74%, rgba(0, 85, 255, .05) 75%, rgba(0, 85, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 85, 255, .05) 25%, rgba(0, 85, 255, .05) 26%, transparent 27%, transparent 74%, rgba(0, 85, 255, .05) 75%, rgba(0, 85, 255, .05) 76%, transparent 77%, transparent)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0055FF]/10 to-[#00C8FF]/10 border border-[#00C8FF]/30"
          >
            <Sparkles className="w-4 h-4 text-[#0055FF]" />
            <span className="text-[#0055FF]">Software Vendors for the Future</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="mb-6">
              <span className="block text-gray-900">Build Premium</span>
              <span className="block gradient-text">Digital Solutions</span>
            </h1>
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-3xl mx-auto text-gray-600 text-lg md:text-xl"
          >
            We build premium SaaS products, AI systems, cybersecurity pipelines, and cloud-native apps — for clients and for the world.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link
              to="/contact"
              className="group px-8 py-4 bg-gradient-to-r from-[#0055FF] to-[#00C8FF] text-white rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105 flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/calculator"
              className="px-8 py-4 bg-white border-2 border-[#0055FF] text-[#0055FF] rounded-full transition-all duration-300 hover:bg-[#0055FF] hover:text-white hover:shadow-xl hover:scale-105"
            >
              Calculate Estimate
            </Link>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-4xl mx-auto"
          >
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '30+', label: 'Happy Clients' },
              { value: '99.9%', label: 'Uptime SLA' },
              { value: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="gradient-text group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-gray-600 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
