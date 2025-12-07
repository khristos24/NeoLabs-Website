import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, Check, ArrowRight } from 'lucide-react';

export default function Calculator() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    serviceType: '',
    features: [] as string[],
    complexity: '',
    timeline: '',
  });

  const serviceTypes = [
    { id: 'website', name: 'Website/Landing Page', basePrice: 5000 },
    { id: 'webapp', name: 'Web Application', basePrice: 15000 },
    { id: 'mobile', name: 'Mobile App', basePrice: 25000 },
    { id: 'desktop', name: 'Desktop Software', basePrice: 30000 },
    { id: 'saas', name: 'SaaS Platform', basePrice: 50000 },
    { id: 'ai', name: 'AI/ML Solution', basePrice: 40000 },
  ];

  const features = [
    { id: 'auth', name: 'User Authentication', price: 2000 },
    { id: 'payment', name: 'Payment Integration', price: 3000 },
    { id: 'api', name: 'API Integration', price: 4000 },
    { id: 'realtime', name: 'Real-time Features', price: 5000 },
    { id: 'analytics', name: 'Analytics Dashboard', price: 6000 },
    { id: 'admin', name: 'Admin Panel', price: 4000 },
    { id: 'cms', name: 'CMS Integration', price: 3000 },
    { id: 'multilang', name: 'Multi-language Support', price: 2500 },
  ];

  const complexities = [
    { id: 'basic', name: 'Basic', multiplier: 1, desc: 'Simple features, standard design' },
    { id: 'mid', name: 'Mid-tier', multiplier: 1.5, desc: 'Custom features, advanced design' },
    { id: 'enterprise', name: 'Enterprise', multiplier: 2.5, desc: 'Complex features, premium design' },
  ];

  const timelines = [
    { id: 'standard', name: '3-6 months', multiplier: 1 },
    { id: 'fast', name: '1-3 months', multiplier: 1.3 },
    { id: 'rush', name: '< 1 month', multiplier: 1.8 },
  ];

  const calculatePrice = () => {
    const service = serviceTypes.find((s) => s.id === selections.serviceType);
    if (!service) return { min: 0, max: 0 };

    let basePrice = service.basePrice;
    
    // Add feature prices
    selections.features.forEach((featureId) => {
      const feature = features.find((f) => f.id === featureId);
      if (feature) basePrice += feature.price;
    });

    // Apply complexity multiplier
    const complexity = complexities.find((c) => c.id === selections.complexity);
    if (complexity) basePrice *= complexity.multiplier;

    // Apply timeline multiplier
    const timeline = timelines.find((t) => t.id === selections.timeline);
    if (timeline) basePrice *= timeline.multiplier;

    return {
      min: Math.round(basePrice * 0.85),
      max: Math.round(basePrice * 1.15),
    };
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelections({ ...selections, serviceType: serviceId });
    setStep(2);
  };

  const handleFeatureToggle = (featureId: string) => {
    const newFeatures = selections.features.includes(featureId)
      ? selections.features.filter((f) => f !== featureId)
      : [...selections.features, featureId];
    setSelections({ ...selections, features: newFeatures });
  };

  const handleComplexitySelect = (complexityId: string) => {
    setSelections({ ...selections, complexity: complexityId });
    setStep(4);
  };

  const handleTimelineSelect = (timelineId: string) => {
    setSelections({ ...selections, timeline: timelineId });
    setStep(5);
  };

  const estimate = calculatePrice();

  return (
    <div className="bg-white pt-20 min-h-screen">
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
              <CalcIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="mb-6 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] bg-clip-text text-transparent">
              Project Cost Calculator
            </h1>
            <p className="text-gray-600">
              Get an instant estimate for your project in just a few steps
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calculator Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      step >= s
                        ? 'bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {step > s ? <Check size={20} /> : s}
                  </div>
                  {s < 5 && (
                    <div
                      className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                        step > s ? 'bg-gradient-to-r from-[#1f5bff] to-[#00c8ff]' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Service</span>
              <span>Features</span>
              <span>Complexity</span>
              <span>Timeline</span>
              <span>Estimate</span>
            </div>
          </div>

          {/* Step 1: Service Type */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-8 text-center text-gray-800">Choose Your Service Type</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {serviceTypes.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className="p-6 bg-gradient-to-br from-white to-blue-50 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-left"
                  >
                    <h3 className="mb-2 text-gray-800">{service.name}</h3>
                    <p className="text-gray-600">Starting from ${service.basePrice.toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Features */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-8 text-center text-gray-800">Select Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {features.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => handleFeatureToggle(feature.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 text-left flex items-center justify-between ${
                      selections.features.includes(feature.id)
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    <div>
                      <h4 className="text-gray-800">{feature.name}</h4>
                      <p className="text-gray-600">+${feature.price.toLocaleString()}</p>
                    </div>
                    {selections.features.includes(feature.id) && (
                      <Check className="w-6 h-6 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep(3)}
                className="w-full py-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white rounded-full hover:shadow-xl transition-all duration-300"
              >
                Continue
              </button>
            </motion.div>
          )}

          {/* Step 3: Complexity */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-8 text-center text-gray-800">Choose Complexity Level</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {complexities.map((complexity) => (
                  <button
                    key={complexity.id}
                    onClick={() => handleComplexitySelect(complexity.id)}
                    className="p-8 bg-gradient-to-br from-white to-blue-50 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-center"
                  >
                    <h3 className="mb-2 text-gray-800">{complexity.name}</h3>
                    <p className="text-gray-600 mb-4">{complexity.desc}</p>
                    <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full">
                      {complexity.multiplier}x multiplier
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Timeline */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-8 text-center text-gray-800">Select Timeline</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {timelines.map((timeline) => (
                  <button
                    key={timeline.id}
                    onClick={() => handleTimelineSelect(timeline.id)}
                    className="p-8 bg-gradient-to-br from-white to-blue-50 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-center"
                  >
                    <h3 className="mb-2 text-gray-800">{timeline.name}</h3>
                    <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full">
                      {timeline.multiplier}x multiplier
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 5: Estimate */}
          {step === 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-[#1f5bff] to-[#00c8ff] p-12 rounded-3xl text-white mb-8">
                <h2 className="mb-4 text-white">Your Estimated Cost</h2>
                <div className="mb-2">
                  <span className="text-blue-100">$</span>
                  <span className="text-6xl">{estimate.min.toLocaleString()}</span>
                  <span className="text-blue-100"> - </span>
                  <span className="text-6xl">{estimate.max.toLocaleString()}</span>
                </div>
                <p className="text-blue-100">Final pricing depends on detailed requirements</p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-gray-200 mb-8">
                <h3 className="mb-6 text-gray-800">Your Selections</h3>
                <div className="space-y-4 text-left">
                  <div>
                    <span className="text-gray-600">Service: </span>
                    <span className="text-gray-800">
                      {serviceTypes.find((s) => s.id === selections.serviceType)?.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Features: </span>
                    <span className="text-gray-800">
                      {selections.features.length} selected
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Complexity: </span>
                    <span className="text-gray-800">
                      {complexities.find((c) => c.id === selections.complexity)?.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Timeline: </span>
                    <span className="text-gray-800">
                      {timelines.find((t) => t.id === selections.timeline)?.name}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    setStep(1);
                    setSelections({
                      serviceType: '',
                      features: [],
                      complexity: '',
                      timeline: '',
                    });
                  }}
                  className="flex-1 py-4 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-all duration-300"
                >
                  Start Over
                </button>
                <a
                  href="/contact"
                  className="flex-1 py-4 bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white rounded-full hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center group"
                >
                  Request Full Quote
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
