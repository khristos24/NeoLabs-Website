import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, Award } from 'lucide-react';

export function ClientSpotlight() {
  const metrics = [
    {
      icon: TrendingUp,
      value: '+250%',
      label: 'LTV Increase',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Users,
      value: '10K+',
      label: 'Active Users',
      color: 'from-[#1f5bff] to-[#00c8ff]',
    },
    {
      icon: Zap,
      value: '3x',
      label: 'Performance Boost',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: Award,
      value: '99.9%',
      label: 'Infrastructure Uptime',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50/40 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #0055FF 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            Flagship <span className="gradient-text">Client Success</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Transforming businesses with measurable results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Metrics */}
          <div className="grid grid-cols-2 gap-6">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="gradient-text mb-1">{metric.value}</div>
                  <div className="text-gray-600">{metric.label}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#0055FF]/10 to-[#00C8FF]/10 border border-[#00C8FF]/30">
              <span className="text-[#0055FF]">Case Study Highlight</span>
            </div>
            
            <h3 className="text-gray-900">
              Revolutionizing E-Commerce Platform Infrastructure
            </h3>
            
            <p className="text-gray-600 text-lg">
              We partnered with a leading e-commerce client to rebuild their entire platform from the ground up. Our team implemented a cloud-native architecture with microservices, AI-powered recommendations, and advanced security measures.
            </p>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] mt-2" />
                <p className="text-gray-700">Migrated legacy infrastructure to AWS with zero downtime</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] mt-2" />
                <p className="text-gray-700">Implemented AI-driven personalization engine</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] mt-2" />
                <p className="text-gray-700">Reduced page load times by 70%</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] mt-2" />
                <p className="text-gray-700">Enhanced security with multi-layer protection</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-[#0055FF] to-[#00C8FF] text-white rounded-full hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
            >
              View Full Case Study
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
