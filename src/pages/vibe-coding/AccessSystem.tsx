import { motion } from 'framer-motion';
import { Key, Gift, Users, Award, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AccessSystem() {
  const accessPaths = [
    {
      icon: Key,
      title: 'Buy the Course',
      description: 'One-time payment for lifetime access',
      price: '₦60,000',
      features: ['Full platform access', 'All AI features', 'Lifetime updates', 'Offline locker'],
    },
    {
      icon: Gift,
      title: 'Win Giveaway',
      description: 'Participate in our regular social media giveaways',
      price: 'Free',
      features: ['Follow on socials', 'Engage with posts', 'Random selection', 'Same full access'],
    },
    {
      icon: Users,
      title: 'Referral Code',
      description: 'Share with friends and earn access',
      price: 'Free',
      features: ['Refer 5 friends', 'They must sign up', 'Get full access', 'Keep referring'],
    },
    {
      icon: Award,
      title: 'Bootcamp Access',
      description: 'Included with our coding bootcamp',
      price: '₦120,000',
      features: ['Live instruction', 'Vibe_Coding access', 'Mentorship', 'Certificate'],
    },
    {
      icon: Shield,
      title: 'Scholarship',
      description: 'Apply for need-based or merit-based scholarship',
      price: 'Free',
      features: ['Submit application', 'Review process', 'Limited spots', 'Full access granted'],
    },
    {
      icon: Zap,
      title: 'Admin Override',
      description: 'Special access for partners and contributors',
      price: 'Varies',
      features: ['Partner programs', 'Beta testers', 'Contributors', 'Case-by-case'],
    },
  ];

  return (
    <div className="bg-[#1E1E26] text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="mb-6 text-white">Access System</h1>
            <p className="text-gray-300 mb-8">
              Multiple ways to get access to Vibe_Coding.core. Choose the path that works best for you.
            </p>
            <div className="inline-block px-6 py-3 bg-purple-900/40 rounded-xl border border-purple-500/30">
              <p className="text-purple-400">
                One account. All features. No subscriptions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Access Rules */}
      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">How Access Works</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Simple, secure, and unified across all platforms
            </p>
          </motion.div>

          <div className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 max-w-3xl mx-auto mb-16">
            <h3 className="mb-6 text-white">Important Notes</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                <span>You DO NOT create a new Neo Labs account</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                <span>Sign up ONCE using the Vibe Coding mobile app</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                <span>Website handles payments, scholarships, and special access only</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                <span>Access syncs automatically between website and mobile app</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 max-w-3xl mx-auto">
            <h3 className="mb-6 text-white">Backend Access Record</h3>
            <pre className="bg-[#2a2a35] p-6 rounded-xl overflow-x-auto">
              <code className="text-purple-400">{`{
  "uid": "user123",
  "email": "student@email.com",
  "access_status": ["premium"],
  "valid_until": null,
  "registered_at": "2025-05-20T12:00:00Z",
  "access_method": "purchase"
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Access Paths */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Paths to Access</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Six different ways to unlock Vibe_Coding.core
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {accessPaths.map((path, index) => (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 hover:border-purple-500 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                  <path.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-white">{path.title}</h3>
                <p className="text-gray-400 mb-4">{path.description}</p>
                <div className="mb-6">
                  <span className="text-purple-400">{path.price}</span>
                </div>
                <ul className="space-y-2">
                  {path.features.map((feature) => (
                    <li key={feature} className="flex items-start text-gray-400">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2 mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Website Flow Diagram */}
      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Website Flow</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              How the website handles authentication and access
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                { step: '1', title: 'User Authentication', desc: 'Login via email or magic link' },
                { step: '2', title: 'Access Record Created', desc: 'Backend creates secure access record' },
                { step: '3', title: 'Mobile App Syncs', desc: 'App verifies and unlocks content' },
                { step: '4', title: 'Offline Access Enabled', desc: 'Content stored locally until expiration' },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-[#1E1E26] p-6 rounded-xl border border-purple-500/30 flex items-center"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full flex items-center justify-center text-white mr-6 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-white mb-1">{item.title}</h4>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Payment Integration */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Payment Integration</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Secure payment processing with Flutterwave and Paystack
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-2xl border border-purple-500/30"
            >
              <h3 className="mb-4 text-white">Flutterwave</h3>
              <p className="text-gray-400 mb-4">Integrated payment pop-up for seamless transactions</p>
              <ul className="space-y-2 text-gray-400">
                <li>• Card payments</li>
                <li>• Bank transfers</li>
                <li>• Mobile money</li>
                <li>• International support</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-2xl border border-purple-500/30"
            >
              <h3 className="mb-4 text-white">Paystack</h3>
              <p className="text-gray-400 mb-4">Alternative payment gateway for flexibility</p>
              <ul className="space-y-2 text-gray-400">
                <li>• Multiple currencies</li>
                <li>• Instant verification</li>
                <li>• Recurring billing</li>
                <li>• African focus</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-purple-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Choose Your Access Path</h2>
            <p className="mb-8 text-purple-100">
              Ready to unlock Vibe_Coding.core? Select the option that works best for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/vibe-coding/pricing"
                className="px-8 py-4 bg-white text-purple-600 rounded-full hover:shadow-2xl transition-all duration-300"
              >
                View Pricing
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Contact Support
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
