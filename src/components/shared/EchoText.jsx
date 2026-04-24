import React from "react";
import { motion } from "framer-motion";

const EchoText = ({ text, className }) => {
  const layers = [
    { opacity: 0.1, scale: 1.08, offset: -8 },
    { opacity: 0.2, scale: 1.06, offset: -6 },
    { opacity: 0.3, scale: 1.04, offset: -4 },
    { opacity: 0.4, scale: 1.02, offset: -2 },
  ];

  return (
    <div className={`relative inline-block select-none group cursor-default ${className}`}>
      {/* Background Echo Layers */}
      {layers.map((layer, index) => (
        <motion.span
          key={index}
          className="absolute inset-0 text-foreground pointer-events-none"
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{ 
            opacity: layer.opacity,
            x: layer.offset,
            y: layer.offset,
          }}
          whileHover={{
            x: layer.offset * 1.5,
            y: layer.offset * 1.5,
            opacity: layer.opacity * 1.5,
            transition: { duration: 0.4, ease: "easeOut" }
          }}
          style={{
            zIndex: -1 - index,
            WebkitTextStroke: "1px rgba(var(--foreground), 0.1)",
          }}
        >
          {text}
        </motion.span>
      ))}
      
      {/* Main Sharp Layer */}
      <motion.span 
        className="relative z-10 text-foreground"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {text}
      </motion.span>
      
      {/* Subtle Bottom Glow on Hover */}
      <div className="absolute -bottom-2 left-0 w-0 h-1 bg-amber-500 group-hover:w-full transition-all duration-700 ease-in-out" />
    </div>
  );
};

export default EchoText;
