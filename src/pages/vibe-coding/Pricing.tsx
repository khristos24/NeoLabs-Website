import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Gift, GraduationCap, Key, ArrowRight } from 'lucide-react';
import { vibeApi } from '../../lib/vibeApi';

declare global {
  interface Window {
    PaystackPop?: {
      setup: (config: {
        key: string;
        email: string;
        amount: number;
        currency: string;
        ref: string;
        callback: (response: { reference: string }) => void;
        onClose: () => void;
      }) => { openIframe: () => void };
    };
  }
}

const PAYSTACK_PUBLIC_KEY = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY ?? '';

const PRICE_MAP = {
  course_access: 60000,
  bootcamp_bundle: 120000
} as const;

type PurchasePlan = keyof typeof PRICE_MAP;

function loadPaystackScript() {
  return new Promise<void>((resolve, reject) => {
    if (window.PaystackPop) {
      resolve();
      return;
    }

    const existing = document.querySelector('script[data-paystack="true"]') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Paystack script')));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.dataset.paystack = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Paystack script'));
    document.body.appendChild(script);
  });
}

export default function Pricing() {
  const [showScholarshipForm, setShowScholarshipForm] = useState(false);
  const [showAccessCodeForm, setShowAccessCodeForm] = useState(false);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [purchasePlan, setPurchasePlan] = useState<PurchasePlan>('course_access');
  const [purchaseEmail, setPurchaseEmail] = useState('');
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState<string | null>(null);
  const [redeemCode, setRedeemCode] = useState('');
  const [redeemLoading, setRedeemLoading] = useState(false);
  const [redeemMessage, setRedeemMessage] = useState<string | null>(null);

  const handlePurchase = (plan: PurchasePlan) => {
    setPurchasePlan(plan);
    setPurchaseMessage(null);
    setShowPurchaseForm(true);
  };

  const handleScholarshipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Scholarship application submitted successfully! We will review and contact you soon.');
    setShowScholarshipForm(false);
  };

  const handleAccessCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRedeemLoading(true);
    setRedeemMessage(null);

    try {
      const accessToken = window.localStorage.getItem('vcc_access_token') ?? undefined;
      await vibeApi.redeemAccessCode(redeemCode.trim(), accessToken);

      if (accessToken) {
        const status = await vibeApi.entitlementStatus(accessToken);
        setRedeemMessage(
          status.active
            ? 'Access code verified. Your entitlement is now active.'
            : 'Access code redeemed. Please refresh from the mobile app to confirm unlock status.'
        );
      } else {
        setRedeemMessage('Access code redeemed. Sign in from the mobile app to sync entitlement status.');
      }

      setRedeemCode('');
    } catch (error: any) {
      const text = String(error?.message ?? '');
      if (text.includes('401')) {
        setRedeemMessage('Sign in from the mobile app first, then redeem this code again.');
      } else {
        setRedeemMessage('Could not redeem access code right now. Please try again.');
      }
    } finally {
      setRedeemLoading(false);
    }
  };

  const startCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setPurchaseLoading(true);
    setPurchaseMessage(null);

    try {
      if (!purchaseEmail.trim()) {
        setPurchaseMessage('Please enter your email address.');
        return;
      }

      if (!PAYSTACK_PUBLIC_KEY) {
        setPurchaseMessage('Paystack public key is missing. Set VITE_PAYSTACK_PUBLIC_KEY.');
        return;
      }

      await loadPaystackScript();

      if (!window.PaystackPop) {
        setPurchaseMessage('Unable to initialize Paystack.');
        return;
      }

      const amountKobo = PRICE_MAP[purchasePlan] * 100;
      const handler = window.PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY,
        email: purchaseEmail.trim(),
        amount: amountKobo,
        currency: 'NGN',
        ref: `vcc_${Date.now()}`,
        callback: async (response) => {
          try {
            const verification = await vibeApi.verifyPaystack(response.reference);
            const verified = Boolean((verification as any)?.status && (verification as any)?.data);
            if (!verified) {
              setPurchaseMessage('Payment verification failed. Contact support with your reference.');
              return;
            }

            const body = await vibeApi.createAccessCodeFromPurchase({
              email: purchaseEmail.trim(),
              order_id: response.reference,
              product_id: purchasePlan
            });
            if ((body as any)?.error) {
              setPurchaseMessage((body as any).error ?? 'Payment completed, but code generation failed. Contact support.');
              return;
            }
            setPurchaseMessage((body as any)?.message ?? 'Check your email for your vibe_coding.core access code');
            setShowPurchaseForm(false);
          } catch {
            setPurchaseMessage('Payment completed, but backend callback failed. Contact support.');
          }
        },
        onClose: () => {
          setPurchaseLoading(false);
        }
      });

      handler.openIframe();
    } catch {
      setPurchaseMessage('Unable to start checkout right now. Please try again.');
    } finally {
      setPurchaseLoading(false);
    }
  };

  return (
    <div className="bg-[#1E1E26] text-white min-h-screen pt-20">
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
            <h1 className="mb-6 text-white">Pricing & Access</h1>
            <p className="text-gray-300">
              One-time payment. Lifetime access. No subscriptions.
            </p>
            {purchaseMessage ? (
              <p className="mt-4 text-green-300">{purchaseMessage}</p>
            ) : null}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-3xl border-2 border-purple-500/30 hover:border-purple-500 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Key className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-white">Course Access</h3>
              <div className="mb-6">
                <span className="text-5xl text-white">?60,000</span>
                <span className="text-gray-400"> / lifetime</span>
              </div>
              <p className="text-gray-400 mb-8">
                One-time payment for complete platform access
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Home feed with daily prompt challenge',
                  'Core curriculum with activities + exams',
                  'Labs with AI scaffolds and exports',
                  'Library: prompt packs, glossary, snippets',
                  'Offline locker + sync across devices',
                  'Lifetime updates and badges',
                  'Community access',
                ].map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handlePurchase('course_access')}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
              >
                Purchase Access
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-purple-600 to-purple-500 p-[2px] rounded-3xl"
            >
              <div className="bg-[#1E1E26] p-8 rounded-3xl h-full relative">
                <div className="absolute -top-4 right-8 px-4 py-1 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full">
                  <span className="text-white">Best Value</span>
                </div>
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-6 mt-4">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-2 text-white">Bootcamp Bundle</h3>
                <div className="mb-6">
                  <span className="text-5xl text-white">?120,000</span>
                  <span className="text-gray-400"> / lifetime</span>
                </div>
                <p className="text-gray-400 mb-8">
                  Complete coding bootcamp + Vibe_Coding access
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    'Everything in Course Access',
                    'Live bootcamp sessions',
                    '1-on-1 mentorship',
                    'Portfolio projects',
                    'Career and cohort tagging',
                    'Certificate of completion',
                    'Networking opportunities',
                    'Scholarship codes for select cohorts',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handlePurchase('bootcamp_bundle')}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
                >
                  Join Bootcamp
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-8 rounded-3xl border-2 border-purple-500/30 hover:border-purple-500 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-white">Free Access</h3>
              <div className="mb-6">
                <span className="text-5xl text-white">$0</span>
                <span className="text-gray-400"> / lifetime</span>
              </div>
              <p className="text-gray-400 mb-8">
                Multiple ways to get free access
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Win giveaways',
                  'Referral program (5 friends)',
                  'Scholarship program',
                  'Community contributions',
                  'Beta testing',
                  'Content creation',
                ].map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setShowScholarshipForm(true)}
                className="w-full py-4 bg-purple-900/40 text-white rounded-full hover:bg-purple-900/60 transition-all duration-300 mb-3"
              >
                Apply for Scholarship
              </button>
              <button
                onClick={() => {
                  setRedeemMessage(null);
                  setShowAccessCodeForm(true);
                }}
                className="w-full py-4 bg-transparent border-2 border-purple-500 text-purple-400 rounded-full hover:bg-purple-900/30 transition-all duration-300"
              >
                Redeem Access Code
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-white">Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'Is this a subscription?',
                a: 'No! It\'s a one-time payment for lifetime access. No recurring charges.',
              },
              {
                q: 'Can I get a refund?',
                a: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied.',
              },
              {
                q: 'Do I need the mobile app?',
                a: 'Yes, the mobile app is where you build. The website handles payments and access management.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept cards, bank transfers, and mobile money via Paystack.',
              },
              {
                q: 'How does the scholarship work?',
                a: 'Apply through the form, and our team will review your application within 7 days.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#1E1E26] p-6 rounded-xl border border-purple-500/30"
              >
                <h4 className="text-white mb-2">{faq.q}</h4>
                <p className="text-gray-400">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {showPurchaseForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 max-w-md w-full"
          >
            <h3 className="mb-2 text-white">Complete Purchase</h3>
            <p className="text-sm text-gray-400 mb-6">
              Enter the email where we should send your access code after payment success.
            </p>
            <form onSubmit={startCheckout} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Plan</label>
                <select
                  value={purchasePlan}
                  onChange={(e) => setPurchasePlan(e.target.value as PurchasePlan)}
                  className="w-full px-4 py-3 bg-[#2a2a35] border border-purple-500/30 rounded-xl text-white"
                >
                  <option value="course_access">Course Access (?60,000)</option>
                  <option value="bootcamp_bundle">Bootcamp Bundle (?120,000)</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={purchaseEmail}
                  onChange={(e) => setPurchaseEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-[#2a2a35] border border-purple-500/30 rounded-xl text-white"
                />
              </div>
              {purchaseMessage ? <p className="text-sm text-purple-200">{purchaseMessage}</p> : null}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowPurchaseForm(false)}
                  className="flex-1 py-3 bg-[#2a2a35] text-white rounded-full hover:bg-[#3a3a45] transition-colors"
                  disabled={purchaseLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-xl transition-all duration-300"
                  disabled={purchaseLoading}
                >
                  {purchaseLoading ? 'Processing...' : 'Pay with Paystack'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {showScholarshipForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <h3 className="mb-6 text-white">Scholarship Application</h3>
            <form onSubmit={handleScholarshipSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-[#2a2a35] border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-[#2a2a35] border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Why do you deserve this scholarship?</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#2a2a35] border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-purple-500 resize-none"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowScholarshipForm(false)}
                  className="flex-1 py-3 bg-[#2a2a35] text-white rounded-full hover:bg-[#3a3a45] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-xl transition-all duration-300"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {showAccessCodeForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1E1E26] p-8 rounded-2xl border border-purple-500/30 max-w-md w-full"
          >
            <h3 className="mb-6 text-white">Redeem Access Code</h3>
            <form onSubmit={handleAccessCodeSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Access Code</label>
                <input
                  type="text"
                  required
                  value={redeemCode}
                  onChange={(e) => setRedeemCode(e.target.value)}
                  placeholder="XXXX-XXXX-XXXX"
                  className="w-full px-4 py-3 bg-[#2a2a35] border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              {redeemMessage ? <p className="text-sm text-purple-200">{redeemMessage}</p> : null}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowAccessCodeForm(false)}
                  className="flex-1 py-3 bg-[#2a2a35] text-white rounded-full hover:bg-[#3a3a45] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:shadow-xl transition-all duration-300"
                  disabled={redeemLoading}
                >
                  {redeemLoading ? 'Redeeming...' : 'Redeem'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <section className="py-24 bg-gradient-to-r from-purple-600 to-purple-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Ready to Transform Your Development?</h2>
            <p className="mb-8 text-purple-100">
              Join the future of coding with Vibe_Coding.core
            </p>
            <button
              onClick={() => handlePurchase('course_access')}
              className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-full hover:shadow-2xl transition-all duration-300 group"
            >
              Get Started Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}


