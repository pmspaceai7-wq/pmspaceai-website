"use client";

import { motion } from "framer-motion";
import { FileText, BarChart3, Video } from "lucide-react";
import Link from "next/link";

const insightItems = [
  {
    title: "Create smarter Field Reports",
    description:
      "Craft customized daily logs, RFIs, and inspections with 20+ field types, conditional logic, and multilingual support from a single prompt.",
    icon: FileText,
    color: "from-purple-600 to-blue-600",
  },
  {
    title: "Get action-ready Insights",
    description:
      "Ask questions and get powerful insights into project progress, risks, and costs, powered by AI.",
    icon: BarChart3,
    color: "from-blue-600 to-cyan-600",
  },
  {
    title: "Video to Text",
    description:
      "Capture site walkthrough videos and convert them into text-based insights with sentiment and risk analysis.",
    icon: Video,
    color: "from-amber-500 to-orange-600",
  },
];

export const DeeperInsights = () => {
  return (
    <section id="deeper-insights" className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(140,69,255,0.12),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.12),transparent_70%)]"></div>

      <div className="container px-4 sm:px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
            Deeper Insights, Smarter Projects
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/70 font-light">
            Turn field data into decision-ready intelligence across your construction portfolio.
          </p>
          <div className="mt-8">
            <Link href="/construction-software-demo/">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow cursor-pointer"
              >
                Get a personalized Demo
              </motion.span>
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insightItems.map((item, index) => (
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

export default DeeperInsights;
