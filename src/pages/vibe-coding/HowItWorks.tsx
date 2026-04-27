import { motion } from 'framer-motion';
import { MessageSquare, Brain, Code, Smartphone, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const workflow = [
    {
      step: 1,
      icon: MessageSquare,
      title: 'Home: Daily Feed',
      description: 'AI-curated "what to build today" feed with daily prompts that keep your streak alive—authored by the same AI that helped build Vibe_Coding.core.',
      details: [
        'Daily prompt challenge authored by AI',
        'Featured labs refreshed weekly from the AI pool',
        'Suggestions adapt to your recent lessons',
        'Optional nudges to keep streaks alive',
      ],
    },
    {
      step: 2,
      icon: Brain,
      title: 'Core: AI-Written Curriculum',
      description: 'Short videos, write-ups, and activities crafted with AI assistance to teach AI-assisted coding—the same approach we used to build this product.',
      details: [
        'AI help button on every activity',
        'Mid-section recap triggers automatically',
        'End-of-section exam unlocks next module',
        'Badges awarded on completion',
      ],
    },
    {
      step: 3,
      icon: Code,
      title: 'Labs: Build with AI',
      description: 'Prompt-driven projects with AI-scaffolded starters—the exact workflow we used to code most of this app.',
      details: [
        'AI generates starter prompts or code',
        'Weekly lab rotations from a content pool',
        'Completion logs update your profile',
        'Export or save to your locker',
      ],
    },
    {
      step: 4,
      icon: BookOpen,
      title: 'Library: Prompt Packs',
      description: 'Glossary, reusable prompts, and snippets authored and refreshed by AI to speed you up.',
      details: [
        'Prompt packs rotate weekly',
        'Auto-tagged glossary and snippets',
        'AI-generated summaries',
        'Search by tag or topic',
      ],
    },
    {
      step: 5,
      icon: Smartphone,
      title: 'Profile: Access & Offline',
      description: 'Manage codes, locker, PIN, and badges—the same flow we use to ship AI-built updates across devices.',
      details: [
        'Scholarship and referral codes with expiry',
        'Offline downloads with optional PIN',
        'Admin/manual overrides for cohorts',
        'Progress synced across devices',
      ],
    },
  ];

  const syncFeatures = [
    'Offline access to Core, Labs, and Library content',
    'Cloud backup and sync across devices',
    'Scholarship and cohort code validation',
    'Badge + progress updates from Supabase triggers',
    'n8n workflows for rotations and reminders',
    'Admin overrides via secure webhook',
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
            <h1 className="mb-6 text-white">How Vibe_Coding Works</h1>
            <p className="text-gray-300">
              A structured, automation-ready flow powered by the same AI-driven process that built this toolkit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Workflow Steps */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {workflow.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="inline-block px-4 py-2 bg-purple-900/40 rounded-full mb-6">
                    <span className="text-purple-400">Step {item.step}</span>
                  </div>
                  <h2 className="mb-6 text-white">{item.title}</h2>
                  <p className="text-gray-300 mb-8">{item.description}</p>
                  <ul className="space-y-3">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-12 rounded-3xl border border-purple-500/30"
                  >
                    <div className="absolute -top-8 -left-8 w-20 h-20 bg-gradient-to-r from-purple-600 to-purple-500 rounded-2xl rotate-12 flex items-center justify-center">
                      <item.icon className="w-10 h-10 text-white -rotate-12" />
                    </div>
                    <div className="h-64 flex items-center justify-center">
                      <item.icon className="w-32 h-32 text-purple-400/20" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Diagram */}
      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Complete Development Cycle</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              From conversation to deployment in a seamless flow
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {['Idea', 'Architecture', 'Code', 'Deploy'].map((stage, index) => (
              <motion.div
                key={stage}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center"
              >
                <div className="bg-gradient-to-r from-purple-600 to-purple-500 w-32 h-32 rounded-2xl flex items-center justify-center">
                  <span className="text-white">{stage}</span>
                </div>
                {index < 3 && (
                  <ArrowRight className="w-8 h-8 text-purple-400 mx-4 hidden md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Sync Explanation */}
      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-white">App Sync Unlocks Everything</h2>
              <p className="text-gray-300 mb-8">
                After purchasing or redeeming a code, the mobile app syncs to unlock premium content, offline lockers, and badges. Access is stored securely and synced across devices.
              </p>
              <ul className="space-y-4 mb-8">
                {syncFeatures.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/vibe-coding/sync"
                className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
              >
                Learn more about app sync
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-3xl border border-purple-500/30"
            >
              <div className="space-y-6">
                <div className="bg-purple-900/40 p-6 rounded-xl">
                  <h4 className="text-white mb-2">Website</h4>
                  <p className="text-gray-400">Handles payments, scholarships, and access codes</p>
                </div>
                <div className="flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-purple-400 rotate-90" />
                </div>
                <div className="bg-purple-900/40 p-6 rounded-xl">
                  <h4 className="text-white mb-2">Backend Sync</h4>
                  <p className="text-gray-400">Creates secure access record and validates user</p>
                </div>
                <div className="flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-purple-400 rotate-90" />
                </div>
                <div className="bg-gradient-to-r from-purple-600 to-purple-500 p-6 rounded-xl">
                  <h4 className="text-white mb-2">Mobile App</h4>
                  <p className="text-purple-100">Unlocks content and stores offline access</p>
                </div>
              </div>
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
            <h2 className="mb-6 text-white">Ready to Start Building?</h2>
            <p className="mb-8 text-purple-100">
              Experience the revolutionary way to create software
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/vibe-coding/pricing"
                className="px-8 py-4 bg-white text-purple-600 rounded-full hover:shadow-2xl transition-all duration-300"
              >
                Get Access Now
              </Link>
              <Link
                to="/vibe-coding/access"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                View Access Options
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

