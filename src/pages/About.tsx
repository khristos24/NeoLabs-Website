import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Award, Rocket, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'Building software that creates real value and drives meaningful change',
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Constantly exploring cutting-edge technologies to stay ahead',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our success. We partner with you every step',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Premium quality in every line of code and every pixel',
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Agile workflows that deliver results without compromising quality',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do, and it shows in everything we build',
    },
  ];

  const timeline = [
    { year: '2020', event: 'Neo Labs Founded', desc: 'Started with a vision to transform software development' },
    { year: '2021', event: 'First Major Client', desc: 'Landed flagship enterprise SaaS project' },
    { year: '2022', event: 'Team Expansion', desc: 'Grew to 20+ developers and designers' },
    { year: '2023', event: 'AI Innovation', desc: 'Launched internal AI research division' },
    { year: '2024', event: 'Vibe_Coding.core', desc: 'Released our revolutionary AI coding platform' },
    { year: '2025', event: 'Global Reach', desc: 'Serving clients across 15+ countries' },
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
              About Neo Labs
            </h1>
            <p className="text-gray-600">
              We're not just building software — we're crafting the future of digital experiences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
                From Coding to AI Vendorship
              </h2>
              <p className="text-gray-600 mb-4">
                Neo Labs was born from a simple belief: software should be intelligent, beautiful, and transformative. What started as a small team of passionate developers has grown into a full-service software vendorship company.
              </p>
              <p className="text-gray-600 mb-4">
                We specialize in cloud-native development, AI systems, SaaS engineering, and cybersecurity. But we're more than just service providers — we're innovators who build our own products, like Vibe_Coding.core, to push the boundaries of what's possible.
              </p>
              <p className="text-gray-600">
                Today, we work with startups, enterprises, and everything in between, helping them navigate the complex world of modern software development with confidence and clarity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative w-full h-96 bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] rounded-3xl overflow-hidden">
                {/* DNA-style animation */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 400">
                  <motion.path
                    d="M 50,200 Q 150,100 250,200 T 450,200"
                    stroke="white"
                    strokeWidth="3"
                    fill="none"
                    animate={{
                      d: [
                        "M 50,200 Q 150,100 250,200 T 450,200",
                        "M 50,200 Q 150,300 250,200 T 450,200",
                        "M 50,200 Q 150,100 250,200 T 450,200",
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.path
                    d="M 50,200 Q 150,300 250,200 T 450,200"
                    stroke="white"
                    strokeWidth="3"
                    fill="none"
                    animate={{
                      d: [
                        "M 50,200 Q 150,300 250,200 T 450,200",
                        "M 50,200 Q 150,100 250,200 T 450,200",
                        "M 50,200 Q 150,300 250,200 T 450,200",
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Our Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key milestones in our evolution
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#1f5bff] to-[#00c8ff]" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="inline-block bg-white p-6 rounded-xl shadow-lg">
                      <span className="inline-block px-4 py-1 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="mb-2 text-gray-800">{item.event}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] rounded-full border-4 border-white shadow-lg z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Our Team
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto mb-12">
              A diverse group of developers, designers, AI specialists, and strategists united by a passion for creating exceptional software. We're always growing and looking for talented individuals who share our vision.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { count: '20+', label: 'Team Members' },
                { count: '50+', label: 'Projects Delivered' },
                { count: '15+', label: 'Countries Served' },
                { count: '100%', label: 'Client Satisfaction' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-lg"
                >
                  <div className="bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent mb-2">
                    {stat.count}
                  </div>
                  <p className="text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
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
            <h2 className="mb-6 text-white">Join Us on This Journey</h2>
            <p className="mb-8 text-blue-100">
              Whether you're a potential client or a talented developer, we'd love to hear from you
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full hover:shadow-2xl transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
