import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SHOWCASE_ITEMS } from "@/utils/constants";
import { useAnimation } from "@/hooks/useAnimation";

const ShowcaseItem = ({ item, index }) => {
  const { fadeInUp } = useAnimation();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Smoother, more responsive spring
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 40, damping: 20, mass: 0.5 });
  
  // More dramatic transforms
  const y = useTransform(smoothProgress, [0, 1], [-80, 80]);
  const scale = useTransform(smoothProgress, [0, 1], [1.1, 1.3]);
  const rotate = useTransform(smoothProgress, [0, 1], [-2, 2]);

  return (
    <motion.div 
      ref={ref}
      {...fadeInUp}
      className={`${item.span} relative overflow-hidden group border border-foreground/5 min-h-[450px] rounded-[2.5rem] bg-secondary/5`}
    >
      {/* Image Background with Dramatic Parallax */}
      <motion.div 
        style={{ y, scale, rotate }}
        className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000"
        style={{ backgroundImage: `url(${item.image})`, y, scale, rotate }}
      />
      
      {/* Overlay with theme-aware gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90 group-hover:opacity-60 transition-all duration-700" />
      
      {/* Content */}
      <div className="absolute bottom-12 left-12 right-12 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
        <h3 className="text-3xl md:text-4xl font-black text-foreground tracking-tighter uppercase leading-none mb-4">
          {item.title}
        </h3>
        <p className="text-foreground/70 font-medium opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 max-w-sm leading-relaxed">
          {item.description}
        </p>
        <div className="mt-8 h-[2px] w-0 group-hover:w-full bg-amber-500 transition-all duration-700 delay-200" />
      </div>
    </motion.div>
  );
};

const ShowcaseGrid = () => {
  return (
    <section id="performance" className="py-40 px-6 bg-background transition-colors duration-500">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 h-auto">
          {SHOWCASE_ITEMS.map((item, index) => (
            <ShowcaseItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseGrid;
