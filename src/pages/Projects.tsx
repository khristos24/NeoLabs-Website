import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, Users, Zap, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Projects() {
  const projects = [
    {
      title: 'Enterprise SaaS Platform',
      category: 'Flagship Client',
      description: 'Transformed a traditional business model into a modern SaaS platform serving 1M+ users',
      metrics: [
        { label: 'LTV Increase', value: '350%' },
        { label: 'Performance', value: '10x Faster' },
        { label: 'Uptime', value: '99.9%' },
      ],
      tech: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
      image: 'saas platform',
    },
    {
      title: 'AI-Powered Analytics Dashboard',
      category: 'Internal Project',
      description: 'Real-time business intelligence platform with predictive analytics and custom visualizations',
      metrics: [
        { label: 'Data Points', value: '10M+' },
        { label: 'Response Time', value: '<100ms' },
        { label: 'Accuracy', value: '97%' },
      ],
      tech: ['Python', 'TensorFlow', 'React', 'MongoDB'],
      image: 'analytics dashboard',
    },
    {
      title: 'Mobile Banking Application',
      category: 'Client Project',
      description: 'Secure, user-friendly mobile banking app with biometric authentication and real-time transactions',
      metrics: [
        { label: 'Active Users', value: '500K+' },
        { label: 'Transactions', value: '2M/month' },
        { label: 'Rating', value: '4.8/5' },
      ],
      tech: ['React Native', 'Node.js', 'AWS', 'Redis'],
      image: 'mobile banking',
    },
    {
      title: 'E-Commerce Platform',
      category: 'Client Project',
      description: 'Multi-vendor marketplace with AI-powered recommendations and seamless checkout',
      metrics: [
        { label: 'GMV', value: '$10M+' },
        { label: 'Conversion', value: '+45%' },
        { label: 'Vendors', value: '1000+' },
      ],
      tech: ['Next.js', 'GraphQL', 'Stripe', 'Shopify'],
      image: 'ecommerce marketplace',
    },
    {
      title: 'Healthcare Management System',
      category: 'Client Project',
      description: 'HIPAA-compliant platform for patient management, appointments, and telemedicine',
      metrics: [
        { label: 'Patients', value: '250K+' },
        { label: 'Providers', value: '5000+' },
        { label: 'Compliance', value: '100%' },
      ],
      tech: ['Vue.js', 'Django', 'PostgreSQL', 'WebRTC'],
      image: 'healthcare technology',
    },
    {
      title: 'Vibe_Coding.core',
      category: 'Internal Innovation',
      description: 'AI-assisted coding workflow that enables building apps through conversational interfaces',
      metrics: [
        { label: 'Code Gen', value: '90% Auto' },
        { label: 'Dev Time', value: '-70%' },
        { label: 'Accuracy', value: '95%' },
      ],
      tech: ['AI/ML', 'React Native', 'Node.js', 'OpenAI'],
      image: 'ai coding assistant',
    },
  ];

  const caseStudies = [
    {
      client: 'FinTech Startup',
      challenge: 'Legacy system unable to scale with rapid user growth',
      solution: 'Migrated to cloud-native microservices architecture',
      results: ['10x performance improvement', '99.99% uptime', '$2M cost savings'],
      icon: TrendingUp,
    },
    {
      client: 'E-Learning Platform',
      challenge: 'Poor user engagement and high dropout rates',
      solution: 'UX redesign with gamification and personalized learning paths',
      results: ['65% increase in engagement', '40% reduction in dropouts', '4.7/5 satisfaction'],
      icon: Users,
    },
    {
      client: 'Logistics Company',
      challenge: 'Manual processes causing delays and errors',
      solution: 'Custom automation platform with real-time tracking',
      results: ['80% faster processing', '95% error reduction', '$5M annual savings'],
      icon: Zap,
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
              Our Projects
            </h1>
            <p className="text-gray-600">
              Showcasing innovative solutions that drive real business results
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-white to-blue-50 rounded-2xl overflow-hidden border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-64 bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] overflow-hidden">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80`}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                      <ExternalLink className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="mb-3 text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 mb-6">{project.description}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="text-center">
                        <div className="bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent mb-1">
                          {metric.value}
                        </div>
                        <p className="text-gray-500">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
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
              Case Studies
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Deep dives into how we solve complex challenges
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.client}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-xl flex items-center justify-center mb-6">
                  <study.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-gray-800">{study.client}</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-gray-800 mb-2">Challenge</h4>
                    <p className="text-gray-600">{study.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-gray-800 mb-2">Solution</h4>
                    <p className="text-gray-600">{study.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-gray-800 mb-2">Results</h4>
                    <ul className="space-y-2">
                      {study.results.map((result) => (
                        <li key={result} className="flex items-start text-gray-600">
                          <Award className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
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
            <h2 className="mb-6 text-white">Let's Create Your Success Story</h2>
            <p className="mb-8 text-blue-100">
              Partner with us to transform your business with cutting-edge technology
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all duration-300"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
