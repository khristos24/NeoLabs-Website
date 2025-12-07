import { motion } from 'framer-motion';
import { Cloud, Code, Database, Shield, Cpu, Zap, Mail } from 'lucide-react';

const partnerCategories = [
  {
    category: 'Cloud Infrastructure',
    icon: Cloud,
    partners: [
      { name: 'Amazon Web Services', description: 'Cloud computing and infrastructure' },
      { name: 'Google Cloud Platform', description: 'Scalable cloud solutions' },
      { name: 'Microsoft Azure', description: 'Enterprise cloud services' },
      { name: 'DigitalOcean', description: 'Developer-friendly cloud hosting' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: Cpu,
    partners: [
      { name: 'OpenAI', description: 'Advanced AI and language models' },
      { name: 'Google AI', description: 'TensorFlow and ML tools' },
      { name: 'Anthropic', description: 'Constitutional AI systems' },
      { name: 'Hugging Face', description: 'Open-source AI models' },
    ],
  },
  {
    category: 'DevOps & Development',
    icon: Code,
    partners: [
      { name: 'Docker', description: 'Containerization platform' },
      { name: 'Kubernetes', description: 'Container orchestration' },
      { name: 'GitHub', description: 'Version control and CI/CD' },
      { name: 'Vercel', description: 'Frontend deployment platform' },
    ],
  },
  {
    category: 'Database & Storage',
    icon: Database,
    partners: [
      { name: 'PostgreSQL', description: 'Advanced relational database' },
      { name: 'MongoDB', description: 'NoSQL document database' },
      { name: 'Redis', description: 'In-memory data structure store' },
      { name: 'Supabase', description: 'Open-source Firebase alternative' },
    ],
  },
  {
    category: 'Security',
    icon: Shield,
    partners: [
      { name: 'Cloudflare', description: 'DDoS protection and CDN' },
      { name: 'Let\'s Encrypt', description: 'Free SSL/TLS certificates' },
      { name: 'Auth0', description: 'Authentication and authorization' },
      { name: 'HashiCorp Vault', description: 'Secrets management' },
    ],
  },
  {
    category: 'Development Tools',
    icon: Zap,
    partners: [
      { name: 'React', description: 'UI component library' },
      { name: 'Next.js', description: 'React framework' },
      { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
      { name: 'TypeScript', description: 'Typed JavaScript' },
    ],
  },
];

export function PartnershipsPage() {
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
            Our Partnerships
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powered by industry-leading technologies and strategic partnerships that enable us to
            deliver world-class solutions
          </p>
        </motion.div>
      </section>

      {/* Partner Categories */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          {partnerCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] flex items-center justify-center">
                  <category.icon className="text-white" size={32} />
                </div>
                <h2 className="text-4xl">{category.category}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.partners.map((partner, index) => (
                  <motion.div
                    key={partner.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="p-6 bg-white rounded-xl border-2 border-gray-100 hover:border-blue-500 hover:shadow-lg transition-all"
                  >
                    <h3 className="text-xl mb-2">{partner.name}</h3>
                    <p className="text-gray-600 text-sm">{partner.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4">Why Our Partnerships Matter</h2>
            <p className="text-xl text-blue-100">
              Strategic alliances that deliver superior value to our clients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Cutting-Edge Technology',
                description:
                  'Access to the latest tools and platforms ensures we deliver modern, scalable solutions',
              },
              {
                title: 'Proven Reliability',
                description:
                  'Industry-leading partners provide enterprise-grade reliability and support',
              },
              {
                title: 'Cost Efficiency',
                description:
                  'Strategic partnerships allow us to offer premium solutions at competitive prices',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20"
              >
                <h3 className="text-2xl mb-4">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-5xl mb-6">Become a Partner</h2>
          <p className="text-xl text-gray-300 mb-8">
            Interested in partnering with Neo Labs? We're always looking for strategic alliances
            that can benefit our clients and the tech community.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white rounded-full hover:shadow-2xl transition-all"
            >
              <Mail size={20} />
              Contact Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
