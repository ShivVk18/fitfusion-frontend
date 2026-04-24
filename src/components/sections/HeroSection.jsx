import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import EchoText from "@/components/shared/EchoText";
import { useAnimation } from "@/hooks/useAnimation";

const HeroSection = () => {
  const { fadeInUp } = useAnimation();
  const { scrollY } = useScroll();
  
  // High-inertia spring for a luxurious and smooth feel
  const springConfig = { stiffness: 25, damping: 25, mass: 1, restDelta: 0.001 };
  const smoothY = useSpring(scrollY, springConfig);

  // Impressive parallax transforms
  const y1 = useTransform(smoothY, [0, 800], [0, 200]);
  const y2 = useTransform(smoothY, [0, 800], [0, -150]);
  const rotate = useTransform(smoothY, [0, 800], [0, 2]);
  const opacity = useTransform(smoothY, [0, 400], [1, 0]);
  const scale = useTransform(smoothY, [0, 800], [1, 0.9]);

  return (
    <section id="home" className="relative flex min-h-[calc(100vh-80px)] w-full flex-col items-center justify-center overflow-hidden px-6 text-center transition-colors duration-500">
      <motion.div
        style={{ y: y1, opacity, scale, rotate }}
        className="flex flex-col items-center justify-center relative z-10 origin-center"
      >
        <div className="mb-4">
          <EchoText
            text="TRAIN SMART"
            className="text-7xl md:text-[10rem] font-black tracking-tighter leading-none"
          />
        </div>
        
        <div className="mb-10">
          <EchoText
            text="AI FITNESS SYSTEM"
            className="text-4xl md:text-7xl font-black tracking-tighter opacity-90"
          />
        </div>

        <p className="max-w-2xl text-xl md:text-2xl font-medium text-secondary-text leading-relaxed">
          Your personal AI trainer that adapts, analyzes, and evolves with your body. 
          <span className="block mt-2 italic text-muted-gray">Precision engineered performance.</span>
        </p>

        <motion.div 
          className="mt-16 flex flex-col md:flex-row gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <button className="pill-button text-lg px-12 py-5 shadow-2xl shadow-foreground/10 hover:shadow-amber-500/20 transition-all">
            GET STARTED
          </button>
          <button className="px-12 py-5 border-2 border-foreground rounded-full font-bold hover:bg-foreground hover:text-background transition-all duration-500">
            EXPLORE SYSTEM
          </button>
        </motion.div>
      </motion.div>

      {/* Parallax Decorative Glow */}
      <motion.div 
        style={{ y: y2, scale: useTransform(smoothY, [0, 1000], [1, 1.2]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[130px] -z-10" 
      />
      
      {/* Background Grid Pattern */}
      <motion.div 
        style={{ y: useTransform(smoothY, [0, 1000], [0, 100]) }}
        className="absolute inset-0 -z-20 opacity-[0.05] dark:opacity-[0.02]" 
        style={{ 
          backgroundImage: 'radial-gradient(var(--color-foreground) 1.5px, transparent 1.5px)', 
          backgroundSize: '80px 80px',
        }} 
      />
    </section>
  );
};

export default HeroSection;
