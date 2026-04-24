import React from "react";
import { motion } from "framer-motion";
import { PHILOSOPHY_ITEMS } from "@/utils/constants";
import { useAnimation } from "@/hooks/useAnimation";

const PhilosophySection = () => {
  const { fadeInUp, staggerContainer } = useAnimation();

  return (
    <section className="py-32 px-6 border-y border-foreground/5 bg-background transition-colors duration-500">
      <div className="container mx-auto">
        <motion.div 
          {...fadeInUp}
          className="mb-32 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-none">
            "Fitness is not random. <br /> 
            <span className="italic text-muted-gray">It is ENGINEERED.</span>"
          </h2>
          <div className="mx-auto w-24 h-1 bg-amber-500 mt-12" />
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-20"
        >
          {PHILOSOPHY_ITEMS.map((item, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="flex flex-col space-y-6 group"
            >
              <div className="text-xs font-black tracking-[0.3em] text-muted-gray mb-2">0{index + 1}</div>
              <h3 className="text-3xl font-bold uppercase tracking-tight group-hover:text-amber-500 transition-colors duration-500">{item.title}</h3>
              <p className="text-lg text-secondary-text leading-relaxed font-medium">
                {item.description}
              </p>
              <div className="w-12 h-[2px] bg-foreground/20 group-hover:w-full group-hover:bg-amber-500 transition-all duration-700" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;
