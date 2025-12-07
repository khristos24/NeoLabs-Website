import { motion } from 'framer-motion';
import { Wrench, Cpu, Database, Network, ArrowRight } from 'lucide-react';

export default function Partnerships() {
  const tools = [
    { name: 'React + TypeScript', category: 'Frontend', logo: 'React' },
    { name: 'Next.js / Vite', category: 'Frontend Tooling', logo: 'Next/Vite' },
    { name: 'Tailwind CSS', category: 'Styling', logo: 'Tailwind' },
    { name: 'Framer Motion', category: 'Animations', logo: 'Framer' },
    { name: 'Node.js', category: 'Runtime', logo: 'Node' },
    { name: 'NestJS / Express', category: 'Backend', logo: 'Nest/Express' },
    { name: 'PostgreSQL', category: 'Database', logo: 'Postgres' },
    { name: 'MongoDB', category: 'Database', logo: 'Mongo' },
    { name: 'Redis', category: 'Cache', logo: 'Redis' },
    { name: 'AWS / GCP / Azure', category: 'Cloud', logo: 'Cloud' },
    { name: 'Docker & Kubernetes', category: 'DevOps', logo: 'K8s' },
    { name: 'GitHub Actions', category: 'CI/CD', logo: 'CI/CD' },
    { name: 'OpenAI / Anthropic', category: 'AI', logo: 'LLM' },
    { name: 'Stripe / Paystack', category: 'Payments', logo: 'Payments' },
    { name: 'Supabase / Firebase', category: 'BaaS', logo: 'BaaS' },
    { name: 'Sentry / Logtail', category: 'Observability', logo: 'Monitoring' },
  ];

  const strengths = [
    {
      icon: Wrench,
      title: 'Production-Ready Stacks',
      description: 'Reference architectures for SaaS, AI, and mobile with security, auth, and observability baked in.',
    },
    {
      icon: Cpu,
      title: 'AI-Native Builds',
      description: 'Prompt engineering, vector stores, RAG pipelines, and model orchestration tuned for scale.',
    },
    {
      icon: Network,
      title: 'Cloud & DevOps',
      description: 'Infra as code, containerized workloads, autoscaling, and resilient deployments across clouds.',
    },
    {
      icon: Database,
      title: 'Data Layer Expertise',
      description: 'Relational + NoSQL design, caching strategies, and streaming pipelines for real-time products.',
    },
  ];

  const stacks = [
    {
      title: 'AI & Product Layer',
      description: 'LLMs, embeddings, prompt tooling, and analytics for intelligent experiences.',
      examples: ['OpenAI / Anthropic', 'LangChain', 'Pinecone / Redis', 'Mixpanel / Amplitude'],
    },
    {
      title: 'Application Layer',
      description: 'Modern web/mobile, backend APIs, and real-time features built on proven frameworks.',
      examples: ['React + TypeScript', 'Next.js / Vite', 'NestJS / Express', 'GraphQL / REST'],
    },
    {
      title: 'Platform & DevOps',
      description: 'Cloud, security, CI/CD, and observability to keep products fast and reliable.',
      examples: ['AWS / GCP / Azure', 'Docker / Kubernetes', 'GitHub Actions', 'Sentry / Logtail'],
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
            <div className="w-20 h-20 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Wrench className="w-10 h-10 text-white" />
            </div>
            <h1 className="mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Tech Stack
            </h1>
            <p className="text-gray-600">
              Proven stacks we trust to build secure, scalable products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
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
              Core Tools & Platforms
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The battle-tested technologies behind our products
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl border border-blue-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">{tool.logo}</span>
                </div>
                <h3 className="mb-2 text-gray-800">{tool.name}</h3>
                <p className="text-gray-600">{tool.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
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
              How We Apply These Stacks
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Opinionated playbooks for building secure, scalable products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {strengths.map((strength, index) => (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-full flex items-center justify-center mx-auto mb-6">
                  <strength.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-gray-800">{strength.title}</h3>
                <p className="text-gray-600">{strength.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stacks */}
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
              End-to-End Stacks
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Composable layers we assemble for client solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stacks.map((stack, index) => (
              <motion.div
                key={stack.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] p-[1px] rounded-2xl"
              >
                <div className="bg-white p-8 rounded-2xl h-full">
                  <h3 className="mb-4 text-gray-800">{stack.title}</h3>
                  <p className="text-gray-600 mb-6">{stack.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {stack.examples.map((example) => (
                      <span
                        key={example}
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Need a specific stack?</h2>
            <p className="mb-8 text-blue-100">
              Tell us your product goals and we’ll assemble the right tools for performance, security, and scale.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all duration-300 group"
            >
              Talk About Your Stack
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
