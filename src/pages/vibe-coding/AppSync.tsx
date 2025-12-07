import { motion } from 'framer-motion';
import { Smartphone, Server, Cloud, Shield, CheckCircle, ArrowRight, Lock, Wifi, WifiOff } from 'lucide-react';

export default function AppSync() {
  const syncSteps = [
    {
      step: 1,
      icon: Server,
      title: 'Website Generates Token',
      description: 'After payment, scholarship, or referral approval, the site creates a secure access token.',
      technical: 'JWT token with user ID, access tier, cohort/scholarship tags, expiration.',
    },
    {
      step: 2,
      icon: Cloud,
      title: 'Backend Verification',
      description: 'Token is stored in the learning DB and linked to profile and badge triggers.',
      technical: 'Supabase + encrypted storage with redundancy and backup.',
    },
    {
      step: 3,
      icon: Smartphone,
      title: 'App Verifies Token',
      description: 'Mobile app checks validity, access level, and what to unlock for offline use.',
      technical: 'Secure API call with certificate pinning and refresh logic.',
    },
    {
      step: 4,
      icon: Lock,
      title: 'Content Unlocked',
      description: 'App unlocks Core, Labs, Library, and stores access locally with optional PIN.',
      technical: 'Local encryption with secure key management and expiry checks.',
    },
  ];

  const features = [
    {
      icon: Wifi,
      title: 'Online Sync',
      description: 'Real-time synchronization when connected',
      details: ['Instant access updates', 'Cloud backup', 'Multi-device sync', 'Badge + streak updates'],
    },
    {
      icon: WifiOff,
      title: 'Offline Access',
      description: 'Full functionality without internet',
      details: ['Cached lessons and labs', 'Local storage', 'Works until expiration', 'Auto-sync on reconnect'],
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Enterprise-grade protection',
      details: ['End-to-end encryption', 'Secure token storage', 'Certificate pinning', 'Regular audits'],
    },
  ];

  return (
    <div className="bg-[#1E1E26] text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="mb-6 text-white">App Sync System</h1>
            <p className="text-gray-300">
              Seamless synchronization between website and mobile app for secure access, offline lockers, and badges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How Sync Works */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">How Sync Works</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              A secure, four-step process that ensures your access is always protected
            </p>
          </motion.div>

          <div className="space-y-16">
            {syncSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="inline-block px-4 py-2 bg-purple-900/40 rounded-full mb-6">
                    <span className="text-purple-400">Step {step.step}</span>
                  </div>
                  <h3 className="mb-4 text-white">{step.title}</h3>
                  <p className="text-gray-300 mb-6">{step.description}</p>
                  <div className="bg-[#2a2a35] p-4 rounded-xl border border-purple-500/30">
                    <h4 className="text-purple-400 mb-2">Technical Details</h4>
                    <p className="text-gray-400">{step.technical}</p>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-12 rounded-3xl border border-purple-500/30"
                  >
                    <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-purple-500 rounded-2xl flex items-center justify-center mx-auto">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Flow Diagram */}
      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Sync Flow</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              The complete journey from payment to app unlock
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                { label: 'Website', desc: 'User completes payment or receives access', icon: Server },
                { label: 'Backend', desc: 'Creates encrypted access record', icon: Shield },
                { label: 'API', desc: 'Secure token transmitted to app', icon: Cloud },
                { label: 'Mobile App', desc: 'Verifies and stores access locally', icon: Smartphone },
                { label: 'Unlocked', desc: 'User gains full platform access', icon: CheckCircle },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-[#1E1E26] p-6 rounded-xl border border-purple-500/30 flex items-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white mb-1">{item.label}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                  {index < 4 && (
                    <div className="flex justify-center my-2">
                      <ArrowRight className="w-6 h-6 text-purple-400 rotate-90" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Sync Features</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Built for reliability, security, and seamless user experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 hover:border-purple-500 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-purple-400 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-gray-400">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Technical Specifications</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Built with modern, secure technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30"
            >
              <h3 className="mb-6 text-white">Security</h3>
              <ul className="space-y-3 text-gray-400">
                <li>• AES-256 encryption</li>
                <li>• JWT token authentication</li>
                <li>• Certificate pinning</li>
                <li>• Secure key storage</li>
                <li>• Regular security audits</li>
                <li>• HTTPS only connections</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30"
            >
              <h3 className="mb-6 text-white">Performance</h3>
              <ul className="space-y-3 text-gray-400">
                <li>• &lt; 100ms sync time</li>
                <li>• Optimistic UI updates</li>
                <li>• Background sync</li>
                <li>• Smart caching</li>
                <li>• Minimal battery impact</li>
                <li>• Efficient data usage</li>
              </ul>
            </motion.div>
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
            <h2 className="mb-6 text-white">Experience Seamless Sync</h2>
            <p className="mb-8 text-purple-100">
              Get started with Vibe_Coding.core and experience the magic of instant synchronization
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/vibe-coding/pricing"
                className="px-8 py-4 bg-white text-purple-600 rounded-full hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center group"
              >
                Get Access Now
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/vibe-coding/how-it-works"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
