import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { AI_CORE_ITEMS } from "@/utils/constants";
import { useAnimation } from "@/hooks/useAnimation";

const AISection = () => {
  const { fadeInUp, staggerContainer } = useAnimation();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 30, damping: 20, mass: 1 });
  const glowY = useTransform(smoothProgress, [0, 1], [-250, 250]);
  const glowScale = useTransform(smoothProgress, [0, 1], [0.8, 1.4]);
  const listY = useTransform(smoothProgress, [0, 1], [150, -150]);

  return (
    <section 
      id="ai-trainer" 
      ref={sectionRef}
      className="py-40 px-6 bg-background text-foreground transition-colors duration-500 overflow-hidden relative border-t border-foreground/5"
    >
      {/* Impressive Dynamic Parallax Decorative Glow */}
      <motion.div 
        style={{ y: glowY, scale: glowScale }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[150px] -mr-64 -mt-64" 
      />
      
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-24">
          <motion.div {...fadeInUp} className="max-w-2xl">
            <div className="text-xs font-black tracking-[0.5em] text-amber-500 mb-8 uppercase opacity-60">SYSTEM CORE</div>
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-12 uppercase">
              INTELLIGENT <br /> <span className="text-amber-500 italic">FITNESS</span> CORE
            </h2>
            <p className="text-xl md:text-2xl text-foreground/60 leading-relaxed font-medium">
              Our intelligent training system processes your fitness metrics in real-time to eliminate plateaus and optimize recovery. Built to guide high performers with precision.
            </p>
            
            <div className="mt-16 flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-full border-4 border-background bg-zinc-800 shadow-xl" />
                ))}
              </div>
              <div className="text-[11px] font-black tracking-[0.2em] opacity-40 uppercase leading-tight">
                TRUSTED BY 50,000+ <br /> PERFORMANCE ATHLETES
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            style={{ y: listY }}
            className="grid grid-cols-1 gap-6 w-full lg:w-auto pt-20"
          >
            {AI_CORE_ITEMS.map((item, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="flex items-center justify-between border-b border-foreground/5 py-12 lg:w-[500px] group cursor-pointer hover:border-amber-500/50 transition-all duration-700"
              >
                <div className="flex items-center space-x-10">
                  <span className="text-sm font-black text-amber-500 opacity-30 group-hover:opacity-100 transition-opacity">0{index + 1}</span>
                  <span className="text-4xl font-bold tracking-tighter group-hover:translate-x-6 transition-transform duration-700">{item}</span>
                </div>
                <div className="h-3 w-3 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 scale-0 group-hover:scale-100" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AISection;
