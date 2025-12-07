import { motion } from 'framer-motion';
import { Globe, Smartphone, Monitor, Brain, Shield, Cloud, Server, Gamepad2 } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Websites & Web Apps',
    description: 'Custom web solutions built with modern frameworks',
  },
  {
    icon: Smartphone,
    title: 'SaaS Platforms',
    description: 'Scalable software-as-a-service products',
  },
  {
    icon: Monitor,
    title: 'Mobile/Desktop Software',
    description: 'Native and cross-platform applications',
  },
  {
    icon: Brain,
    title: 'AI & LLM Training',
    description: 'Custom AI models and intelligent systems',
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Security audits and documentation',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'AWS, Azure, GCP deployment & management',
  },
  {
    icon: Server,
    title: 'Cloud Hosting',
    description: 'Reliable and scalable hosting solutions',
  },
  {
    icon: Gamepad2,
    title: 'Game Server Hosting',
    description: 'Low-latency multiplayer infrastructure',
  },
];

export function ServiceHighlights() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            End-to-end software development solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group p-6 bg-gradient-to-br from-white to-blue-50/30 rounded-2xl border border-gray-200 hover:border-[#00C8FF] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="mb-4 w-14 h-14 rounded-xl bg-gradient-to-br from-[#0055FF] to-[#00C8FF] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="mb-2 text-gray-900">{service.title}</h4>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
