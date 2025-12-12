import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$149",
      period: "/mo",
      description: "Best for solo agents testing AI",
      minutes: "300 minutes",
      overage: "$0.35/min",
      features: [
        "AI answering",
        "AI lead qualification",
        "Basic CRM sync",
        "Call summaries"
      ],
      highlight: false,
      why: "Real estate agents pay $149 for useless CRMs. This gets you deals."
    },
    {
      name: "Pro",
      price: "$299",
      period: "/mo",
      description: "Best for active real estate teams",
      minutes: "1000 minutes",
      overage: "$0.30/min",
      features: [
        "Everything in Starter",
        "Advanced CRM integration",
        "Custom voice training",
        "Priority support",
        "Analytics dashboard"
      ],
      highlight: true,
      why: "Scale your business without scaling your team. Close more deals."
    },
    {
      name: "Enterprise",
      price: "$499",
      period: "/mo",
      description: "Best for large agencies and brokerages",
      minutes: "3000 minutes",
      overage: "$0.25/min",
      features: [
        "Everything in Pro",
        "Unlimited team members",
        "White-label options",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced analytics & reporting",
        "API access"
      ],
      highlight: false,
      why: "Enterprise-grade AI that transforms how your entire organization operates."
    }
  ];

  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-400">
            Choose the plan that fits your business
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`glass-panel rounded-2xl p-8 ${
                plan.highlight
                  ? 'ring-2 ring-primary shadow-lg shadow-primary/20'
                  : ''
              }`}
            >
              {plan.highlight && (
                <div className="text-center mb-4">
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 mb-6">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              
              <div className="mb-6 text-sm text-gray-400">
                <p>{plan.minutes} included</p>
                <p>Overage: {plan.overage}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-gray-400 italic mb-6">{plan.why}</p>

              <button
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
                  plan.highlight
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;