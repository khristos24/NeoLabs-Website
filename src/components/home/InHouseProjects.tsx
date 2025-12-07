import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Code2, Sparkles } from 'lucide-react';
import vibeCodingLogo from '../../assets/vibe-coding-logo.png';

export function InHouseProjects() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            In-House <span className="gradient-text">Innovation</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We don't just build for clients — we create our own cutting-edge products
          </p>
        </motion.div>

        {/* Vibe_Coding.core Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative group">
            {/* Animated Background Glow */}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-[#8A5CFF] via-purple-500 to-[#8A5CFF] rounded-3xl opacity-50 blur-xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-[#1E1E26] to-[#2A2A35] rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Floating Elements */}
              <div className="absolute top-10 right-10 opacity-20">
                <motion.div
                  animate={{
                    y: [-10, 10, -10],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Code2 className="w-24 h-24 text-[#8A5CFF]" />
                </motion.div>
              </div>

              <div className="absolute bottom-10 left-10 opacity-20">
                <motion.div
                  animate={{
                    y: [10, -10, 10],
                    rotate: [360, 180, 0],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <MessageSquare className="w-20 h-20 text-[#8A5CFF]" />
                </motion.div>
              </div>

              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                {/* Left Side - Content */}
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#8A5CFF]/20 border border-[#8A5CFF]/40"
                  >
                    <Sparkles className="w-4 h-4 text-[#8A5CFF]" />
                    <span className="text-[#8A5CFF]">Featured Product</span>
                  </motion.div>

                  <div>
                    <h3 className="text-white mb-4">
                      Vibe_Coding.core
                    </h3>
                    <p className="text-gray-300 text-lg mb-6">
                      An AI-assisted coding workflow that lets you build apps, games, and systems by talking. Experience the future of software development with conversational AI.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-[#8A5CFF]" />
                      <span className="text-gray-300">Natural language code generation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-[#8A5CFF]" />
                      <span className="text-gray-300">Real-time architecture planning</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-[#8A5CFF]" />
                      <span className="text-gray-300">Multi-platform deployment</span>
                    </div>
                  </div>

                  <Link
                    to="/vibe-coding"
                    className="group inline-flex items-center space-x-2 px-6 py-3 bg-[#8A5CFF] text-white rounded-full hover:bg-[#7A4CEF] transition-all duration-300 hover:shadow-lg hover:shadow-[#8A5CFF]/50"
                  >
                    <span>Explore Vibe Coding</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Side - Logo */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center justify-center"
                >
                  <motion.div
                    animate={{
                      y: [-10, 10, -10],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-[#8A5CFF] blur-3xl opacity-30" />
                    <img 
                      src={vibeCodingLogo} 
                      alt="Vibe_Coding.core" 
                      className="relative w-72 h-auto"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
