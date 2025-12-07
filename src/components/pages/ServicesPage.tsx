import { motion } from 'framer-motion';
import {
  Globe,
  Smartphone,
  Monitor,
  Cloud,
  Palette,
  Code,
  HeadphonesIcon,
  Server,
  Gamepad2,
  Brain,
  Shield,
  Database,
  BarChart,
  Users,
} from 'lucide-react';

const coreServices = [
  {
    icon: Globe,
    title: 'Custom Landing Pages & Websites',
    description: 'Beautiful, responsive websites optimized for conversions and SEO',
    features: ['SEO Optimized', 'Responsive Design', 'Fast Loading', 'Analytics Integration'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android',
    features: ['iOS & Android', 'Cross-Platform', 'Push Notifications', 'Offline Support'],
  },
  {
    icon: Monitor,
    title: 'Desktop Software',
    description: 'Powerful desktop applications for Windows, macOS, and Linux',
    features: ['Multi-Platform', 'Native Performance', 'Auto Updates', 'Secure Storage'],
  },
  {
    icon: Cloud,
    title: 'SaaS Products',
    description: 'Scalable software-as-a-service platforms with subscription management',
    features: ['Multi-Tenancy', 'Subscription Billing', 'Admin Dashboard', 'API Access'],
  },
  {
    icon: Code,
    title: 'Web Applications',
    description: 'Complex web apps with real-time features and advanced functionality',
    features: ['Real-Time Data', 'WebSockets', 'Progressive Web App', 'Offline First'],
  },
];

const extendedServices = [
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-centered design that delights and converts',
  },
  {
    icon: Code,
    title: 'API Development',
    description: 'RESTful and GraphQL APIs for seamless integrations',
  },
  {
    icon: HeadphonesIcon,
    title: 'Maintenance & Support',
    description: '24/7 monitoring, updates, and technical support',
  },
  {
    icon: Server,
    title: 'Cloud & Infrastructure',
    description: 'Scalable cloud architecture and DevOps solutions',
  },
  {
    icon: Gamepad2,
    title: 'Game Server Hosting',
    description: 'Low-latency game servers with DDoS protection',
  },
];

const advancedServices = [
  {
    icon: Brain,
    title: 'AI LLM Training & Fine-tuning',
    description: 'Custom AI models trained on your specific data and use cases',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Database,
    title: 'Embedding-Based Intelligence',
    description: 'Semantic search and intelligent data retrieval systems',
    gradient: 'from-blue-500 to-purple-500',
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Vulnerability scanning, secure hosting, and comprehensive documentation',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    icon: BarChart,
    title: 'Data & Analytics',
    description: 'Business intelligence, data pipelines, and predictive analytics',
    gradient: 'from-green-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Tech Consulting & Training',
    description: 'Strategic consulting and staff training programs',
    gradient: 'from-indigo-500 to-blue-500',
  },
];

export function ServicesPage() {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto text-center"
        >
          <h1 className="text-6xl mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From web development to AI systems, we offer comprehensive technology solutions that
            drive business growth
          </p>
        </motion.div>
      </section>

      {/* Core Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl mb-4 text-center">Core Services</h2>
            <p className="text-center text-gray-600 text-lg">
              Foundation services for modern digital products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] flex items-center justify-center">
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Services */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl mb-4 text-center">Extended Services</h2>
            <p className="text-center text-gray-600 text-lg">
              Additional capabilities to enhance your digital presence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extendedServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all"
              >
                <service.icon className="mb-4 text-blue-600" size={40} />
                <h3 className="text-xl mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Services */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl mb-4">Advanced Services</h2>
            <p className="text-gray-300 text-lg">
              Cutting-edge AI, security, and enterprise solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advancedServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-8 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-white/30 transition-all overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                />
                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center`}
                  >
                    <service.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl mb-3">{service.title}</h3>
                  <p className="text-gray-300">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Let's discuss how our services can transform your business
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all"
            >
              Contact Us
            </a>
            <a
              href="/calculator"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white hover:text-blue-600 transition-all"
            >
              Get an Estimate
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
