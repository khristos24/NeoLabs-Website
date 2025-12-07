import { motion } from 'framer-motion';
import { Globe, Smartphone, Monitor, Code2, Cloud, Gamepad2, Palette, Cpu, Settings, Shield, BarChart3, Brain, Database, GraduationCap } from 'lucide-react';

export default function Services() {
  const coreServices = [
    {
      icon: Globe,
      title: 'Custom Landing Pages & Websites',
      description: 'Stunning, conversion-optimized websites built with modern frameworks',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'CMS Integration'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      features: ['React Native', 'Flutter', 'Native iOS/Android', 'App Store Deployment'],
    },
    {
      icon: Monitor,
      title: 'Desktop Software',
      description: 'Powerful desktop applications for Windows, macOS, and Linux',
      features: ['Electron', 'Native Apps', 'Cross-platform', 'Auto-updates'],
    },
    {
      icon: Code2,
      title: 'SaaS Products',
      description: 'Scalable software-as-a-service platforms with modern architecture',
      features: ['Multi-tenant', 'Subscription Billing', 'Analytics Dashboard', 'API Access'],
    },
    {
      icon: Cloud,
      title: 'Web Applications',
      description: 'Complex web applications with real-time features and integrations',
      features: ['Real-time Updates', 'Third-party APIs', 'Authentication', 'Data Visualization'],
    },
  ];

  const extendedServices = [
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design that delights and converts',
    },
    {
      icon: Cpu,
      title: 'API Development',
      description: 'RESTful and GraphQL APIs with comprehensive documentation',
    },
    {
      icon: Settings,
      title: 'Maintenance & Support',
      description: '24/7 monitoring, updates, and technical support',
    },
    {
      icon: Cloud,
      title: 'Cloud & Infrastructure',
      description: 'Cloud architecture, deployment, and DevOps automation',
    },
    {
      icon: Gamepad2,
      title: 'Game Server Hosting',
      description: 'High-performance game servers with low latency',
    },
  ];

  const advancedServices = [
    {
      icon: Brain,
      title: 'AI LLM Training & Fine-tuning',
      description: 'Custom AI models trained on your data for specific use cases',
      features: ['Model Training', 'Fine-tuning', 'Prompt Engineering', 'AI Integration'],
    },
    {
      icon: Database,
      title: 'Embedding-based Intelligence',
      description: 'Semantic search and intelligent data retrieval systems',
      features: ['Vector Databases', 'Semantic Search', 'RAG Systems', 'Knowledge Bases'],
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions and vulnerability assessment',
      features: ['Security Audits', 'Penetration Testing', 'Secure Hosting', 'Compliance Documentation'],
    },
    {
      icon: BarChart3,
      title: 'Data & Analytics',
      description: 'Business intelligence and data visualization dashboards',
      features: ['Custom Dashboards', 'Real-time Analytics', 'Data Pipeline', 'Reporting'],
    },
    {
      icon: GraduationCap,
      title: 'Tech Consulting & Training',
      description: 'Expert guidance and staff training programs',
      features: ['Technical Consulting', 'Team Training', 'Best Practices', 'Architecture Review'],
    },
  ];

  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-white via-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-gray-600">
              Comprehensive software solutions powered by cutting-edge technology and delivered by expert teams
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Services */}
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
              Core Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our primary offerings that drive digital transformation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2" />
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
              Extended Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Additional capabilities to support your complete digital ecosystem
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {extendedServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-2 text-gray-800">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Services */}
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
              Advanced Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Cutting-edge solutions for complex technical challenges
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advancedServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] p-[1px] rounded-2xl"
              >
                <div className="bg-white p-8 rounded-2xl h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-3 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-gray-600">
                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Ready to Start Your Project?</h2>
            <p className="mb-8 text-blue-100">
              Get a custom quote tailored to your specific needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/calculator"
                className="px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all duration-300"
              >
                Calculate Estimate
              </a>
              <a
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
