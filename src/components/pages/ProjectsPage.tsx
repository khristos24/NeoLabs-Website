import { motion } from 'framer-motion';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ExternalLink, TrendingUp, Users, Zap, Shield, CheckCircle } from 'lucide-react';

const projects = [
  {
    title: 'Enterprise SaaS Platform',
    category: 'Flagship Client',
    description:
      'Complete platform transformation including cloud migration, AI-powered analytics, and cybersecurity overhaul',
    image: 'https://images.unsplash.com/photo-1762279388957-c6ed514d3353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBkYXRhfGVufDF8fHx8MTc2NDU3NTEyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    metrics: [
      { icon: TrendingUp, label: 'LTV Increase', value: '340%' },
      { icon: Zap, label: 'Performance', value: '85% faster' },
      { icon: Users, label: 'User Growth', value: '250%' },
    ],
    tech: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Vibe_Coding.core',
    category: 'Internal Project',
    description:
      'AI-assisted coding workflow platform that revolutionizes software development through conversational interfaces',
    image: 'https://images.unsplash.com/photo-1618758992242-2d4bc63a1be7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2V8ZW58MXx8fHwxNzY0NTYzNDc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    metrics: [
      { icon: Users, label: 'Active Users', value: '10K+' },
      { icon: Zap, label: 'Code Gen Speed', value: '10x faster' },
      { icon: CheckCircle, label: 'Accuracy', value: '95%' },
    ],
    tech: ['React Native', 'Python', 'OpenAI', 'Firebase', 'FastAPI'],
  },
  {
    title: 'SecureCloud Infrastructure',
    category: 'Case Study',
    description:
      'Complete cybersecurity overhaul with vulnerability scanning, secure hosting, and compliance documentation',
    image: 'https://images.unsplash.com/photo-1758983308742-f4ba1f8c8cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwbG9ja3xlbnwxfHx8fDE3NjQ1NzA5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    metrics: [
      { icon: Shield, label: 'Security Score', value: 'A+' },
      { icon: TrendingUp, label: 'Uptime', value: '99.99%' },
      { icon: Zap, label: 'Response Time', value: '< 100ms' },
    ],
    tech: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'Vault'],
  },
];

const caseStudy = {
  title: 'Enterprise SaaS Transformation',
  challenge:
    'A mid-sized enterprise struggled with legacy infrastructure, slow performance, and security vulnerabilities. They needed a complete digital transformation to stay competitive.',
  solution:
    'We architected a cloud-native platform with microservices, implemented AI-powered analytics, and established comprehensive cybersecurity protocols including automated vulnerability scanning and compliance documentation.',
  results: [
    '340% increase in customer lifetime value',
    '85% improvement in application performance',
    '250% growth in active users within 6 months',
    'Zero security incidents post-implementation',
    '99.99% uptime with auto-scaling infrastructure',
  ],
};

export function ProjectsPage() {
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
            Our Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing innovation, excellence, and measurable impact across client and internal
            projects
          </p>
        </motion.div>
      </section>

      {/* Project Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`relative overflow-hidden rounded-2xl shadow-2xl group-hover:shadow-blue-500/20 transition-all ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-96 object-cover"
                    />
                  </motion.div>
                  <div className="absolute top-4 left-4 px-4 py-2 bg-blue-600 text-white rounded-full">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-4xl mb-4">{project.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{project.description}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl"
                      >
                        <metric.icon className="mb-2 text-blue-600" size={24} />
                        <div className="text-2xl mb-1 text-blue-600">{metric.value}</div>
                        <div className="text-sm text-gray-600">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-5xl mb-4">{caseStudy.title}</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto" />
            </div>

            <div className="space-y-12">
              {/* Challenge */}
              <div>
                <h3 className="text-2xl mb-4 text-cyan-400">The Challenge</h3>
                <p className="text-lg text-gray-300 leading-relaxed">{caseStudy.challenge}</p>
              </div>

              {/* Solution */}
              <div>
                <h3 className="text-2xl mb-4 text-cyan-400">Our Solution</h3>
                <p className="text-lg text-gray-300 leading-relaxed">{caseStudy.solution}</p>
              </div>

              {/* Results */}
              <div>
                <h3 className="text-2xl mb-6 text-cyan-400">The Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {caseStudy.results.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-white/5 rounded-lg"
                    >
                      <CheckCircle className="text-green-400 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-300">{result}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl mb-6">Let's Create Your Success Story</h2>
          <p className="text-xl mb-8 text-blue-100">
            Transform your business with proven technology solutions
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all"
          >
            Start Your Project
          </a>
        </motion.div>
      </section>
    </div>
  );
}
