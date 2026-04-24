import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { FEATURES } from "@/utils/constants";
import { useAnimation } from "@/hooks/useAnimation";

const FeatureCards = () => {
  const { fadeInUp, staggerContainer } = useAnimation();

  return (
    <section id="features" className="py-32 px-6 bg-secondary/30 transition-colors duration-500">
      <div className="container mx-auto">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-10"
        >
          {FEATURES.map((feature, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="h-full border border-foreground/10 bg-background/50 backdrop-blur-sm hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700 group overflow-hidden rounded-3xl">
                <CardHeader className="pt-10">
                  <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                    <span className="font-black italic">0{index + 1}</span>
                  </div>
                  <CardTitle className="text-3xl font-black tracking-tighter uppercase leading-none">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-10">
                  <p className="text-lg font-medium text-secondary-text leading-relaxed">
                    {feature.description}
                  </p>
                  <button className="mt-8 text-xs font-black tracking-widest uppercase opacity-40 group-hover:opacity-100 group-hover:text-amber-500 transition-all duration-500 flex items-center">
                    EXPLORE FEATURE <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureCards;
