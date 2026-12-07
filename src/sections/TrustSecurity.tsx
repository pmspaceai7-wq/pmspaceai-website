"use client";

import { motion } from "framer-motion";
import { Server, Building2, Headphones, KeyRound } from "lucide-react";

const trustItems = [
  {
    title: "Local Data Servers",
    description: "Project data is locally hosted in secure regional data centers across Saudi Arabia, UAE, United States of America, Singapore & India.",
    icon: Server,
    color: "from-blue-600 to-cyan-600",
  },
  {
    title: "On-premise Setup",
    description: "Take control of your data with enterprise on-premise deployment, ensuring your data stays only on your network.",
    icon: Building2,
    color: "from-purple-600 to-indigo-600",
  },
  {
    title: "PII Tokenization",
    description: "Share project documents and forms without exposing personal data, with token-based access across your organization.",
    icon: KeyRound,
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "24/7 Local Support",
    description: "Get 24/7 localised support for any platform related queries.",
    icon: Headphones,
    color: "from-emerald-500 to-teal-600",
  },
];

export const TrustSecurity = () => {
  return (
    <section id="trust-security" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(140,69,255,0.12),transparent_70%)]"></div>

      <div className="container px-4 sm:px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
            Safeguarding Your Data, Ensuring Confidentiality
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/70 font-light">
            Built for construction teams that demand data residency, control, and round-the-clock support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden group"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`}></div>
              <div className="relative p-6 sm:p-8 flex flex-col h-full z-10">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg mb-6`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed flex-grow">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSecurity;
