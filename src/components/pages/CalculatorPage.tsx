import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, ArrowRight, Check } from 'lucide-react';

const serviceTypes = [
  { id: 'website', name: 'Website/Landing Page', basePrice: 2000 },
  { id: 'webapp', name: 'Web Application', basePrice: 8000 },
  { id: 'mobile', name: 'Mobile App', basePrice: 15000 },
  { id: 'desktop', name: 'Desktop Software', basePrice: 12000 },
  { id: 'saas', name: 'SaaS Platform', basePrice: 25000 },
  { id: 'ai', name: 'AI/ML Solution', basePrice: 20000 },
];

const features = [
  { id: 'auth', name: 'User Authentication', multiplier: 1.2 },
  { id: 'payment', name: 'Payment Integration', multiplier: 1.3 },
  { id: 'admin', name: 'Admin Dashboard', multiplier: 1.4 },
  { id: 'api', name: 'Custom API', multiplier: 1.3 },
  { id: 'analytics', name: 'Analytics Integration', multiplier: 1.1 },
  { id: 'notifications', name: 'Push Notifications', multiplier: 1.2 },
  { id: 'realtime', name: 'Real-time Features', multiplier: 1.5 },
  { id: 'ai-features', name: 'AI-Powered Features', multiplier: 2.0 },
];

const complexities = [
  { id: 'basic', name: 'Basic', multiplier: 1.0 },
  { id: 'mid', name: 'Mid-Level', multiplier: 1.5 },
  { id: 'enterprise', name: 'Enterprise', multiplier: 2.5 },
];

const timelines = [
  { id: 'standard', name: 'Standard (8-12 weeks)', multiplier: 1.0 },
  { id: 'fast', name: 'Fast Track (4-6 weeks)', multiplier: 1.4 },
  { id: 'rush', name: 'Rush (2-4 weeks)', multiplier: 1.8 },
];

export function CalculatorPage() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [complexity, setComplexity] = useState('');
  const [timeline, setTimeline] = useState('');

  const calculatePrice = () => {
    if (!selectedService || !complexity || !timeline) return null;

    const service = serviceTypes.find((s) => s.id === selectedService);
    if (!service) return null;

    let price = service.basePrice;

    // Apply feature multipliers
    selectedFeatures.forEach((featureId) => {
      const feature = features.find((f) => f.id === featureId);
      if (feature) price *= feature.multiplier;
    });

    // Apply complexity multiplier
    const comp = complexities.find((c) => c.id === complexity);
    if (comp) price *= comp.multiplier;

    // Apply timeline multiplier
    const time = timelines.find((t) => t.id === timeline);
    if (time) price *= time.multiplier;

    return price;
  };

  const estimatedPrice = calculatePrice();
  const priceRange = estimatedPrice
    ? {
        min: Math.floor(estimatedPrice * 0.85),
        max: Math.ceil(estimatedPrice * 1.15),
      }
    : null;

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((f) => f !== featureId) : [...prev, featureId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-24">
      {/* Header */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] flex items-center justify-center">
            <Calculator className="text-white" size={40} />
          </div>
          <h1 className="text-6xl mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
            Project Cost Calculator
          </h1>
          <p className="text-xl text-gray-600">
            Get an instant estimate for your project. Select your requirements below.
          </p>
        </motion.div>
      </section>

      {/* Calculator */}
      <section className="py-12 px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Service Type */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-8 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl"
              >
                <h2 className="text-2xl mb-6">1. Choose Service Type</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceTypes.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        selectedService === service.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{service.name}</span>
                        {selectedService === service.id && (
                          <Check className="text-blue-600" size={20} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="p-8 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl"
              >
                <h2 className="text-2xl mb-6">2. Select Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {features.map((feature) => (
                    <button
                      key={feature.id}
                      onClick={() => toggleFeature(feature.id)}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        selectedFeatures.includes(feature.id)
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{feature.name}</span>
                        {selectedFeatures.includes(feature.id) && (
                          <Check className="text-blue-600" size={20} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Complexity */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="p-8 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl"
              >
                <h2 className="text-2xl mb-6">3. Choose Complexity</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {complexities.map((comp) => (
                    <button
                      key={comp.id}
                      onClick={() => setComplexity(comp.id)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        complexity === comp.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{comp.name}</span>
                        {complexity === comp.id && <Check className="text-blue-600" size={20} />}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Timeline */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="p-8 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl"
              >
                <h2 className="text-2xl mb-6">4. Select Timeline</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {timelines.map((time) => (
                    <button
                      key={time.id}
                      onClick={() => setTimeline(time.id)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        timeline === time.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{time.name}</span>
                        {timeline === time.id && <Check className="text-blue-600" size={20} />}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Price Display - Sticky */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] text-white rounded-2xl shadow-2xl"
                >
                  <h2 className="text-2xl mb-6">Estimated Cost</h2>

                  <AnimatePresence mode="wait">
                    {priceRange ? (
                      <motion.div
                        key="price"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6"
                      >
                        <div className="text-center">
                          <div className="text-5xl mb-2">
                            ${priceRange.min.toLocaleString()} - ${priceRange.max.toLocaleString()}
                          </div>
                          <p className="text-blue-100 text-sm">Estimated price range</p>
                        </div>

                        <div className="pt-6 border-t border-white/20 space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-blue-100">Service Type</span>
                            <span>
                              {serviceTypes.find((s) => s.id === selectedService)?.name}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-blue-100">Features</span>
                            <span>{selectedFeatures.length} selected</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-blue-100">Complexity</span>
                            <span>{complexities.find((c) => c.id === complexity)?.name}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-blue-100">Timeline</span>
                            <span>{timelines.find((t) => t.id === timeline)?.name}</span>
                          </div>
                        </div>

                        <a
                          href="/contact"
                          className="w-full mt-6 px-6 py-4 bg-white text-blue-600 rounded-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                        >
                          Request Full Quote
                          <ArrowRight size={20} />
                        </a>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="placeholder"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-12"
                      >
                        <p className="text-blue-100">
                          Select all options to see your estimated price
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-8 pt-6 border-t border-white/20">
                    <p className="text-sm text-blue-100">
                      * Final pricing may vary based on specific requirements. Contact us for a
                      detailed quote.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
