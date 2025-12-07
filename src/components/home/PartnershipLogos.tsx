import { motion } from 'framer-motion';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function PartnershipLogos() {
  const partners = [
    { name: 'AWS', query: 'aws logo' },
    { name: 'Google Cloud', query: 'google cloud logo' },
    { name: 'Microsoft Azure', query: 'azure logo' },
    { name: 'Docker', query: 'docker logo' },
    { name: 'Kubernetes', query: 'kubernetes logo' },
    { name: 'OpenAI', query: 'openai logo' },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            Trusted <span className="gradient-text">Technology Partners</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Leveraging industry-leading tools and platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 grayscale hover:grayscale-0"
            >
              <div className="text-center">
                <div className="text-gray-700">{partner.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
