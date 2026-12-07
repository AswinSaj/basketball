import React from "react";
import { motion } from "motion/react";
import { SceneSlideIndex, PRODUCT_DESIGNS } from "../types";

interface FeatureFlightProps {
  activeSlide: SceneSlideIndex;
  designIndex: number;
}

export const FeatureFlight: React.FC<FeatureFlightProps> = ({ activeSlide, designIndex }) => {
  const isVisible = activeSlide === 2;
  const activeDesign = PRODUCT_DESIGNS[designIndex] || PRODUCT_DESIGNS[0];

  return (
    <div
      id="perfect-flight-section"
      className={`absolute inset-0 w-full h-full flex items-center justify-center p-4 md:p-8 select-none transition-all duration-700 ${
        isVisible ? "opacity-100 z-30 pointer-events-none" : "opacity-0 z-10 pointer-events-none"
      }`}
    >
      {/* Black Rounded Card in Deep Green container */}
      <div
        id="flight-card-wrapper"
        className="relative w-full h-full max-w-7xl backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col md:flex-row p-8 md:p-16 transition-colors duration-700 pointer-events-auto"
        style={{ backgroundColor: `${activeDesign.bgColor}cc` }}
      >
        {/* Designer Grid Lines (Subtle vertical columns) */}
        <div className="absolute inset-0 grid grid-cols-3 pointer-events-none opacity-5">
          <div className="border-r border-white h-full"></div>
          <div className="border-r border-white h-full"></div>
          <div></div>
        </div>

        {/* Empty Left Side (Handled by R3F Basketball in left alignment) */}
        <div className="w-full md:w-2/5 h-48 md:h-full relative select-none pointer-events-none" />

        {/* Content Side (Right Column) */}
        <div id="flight-text-column" className="relative z-30 w-full md:w-3/5 flex flex-col justify-between h-full gap-8 md:pl-12">
          
          {/* Top Pill & Title */}
          <div className="flex flex-col items-end text-right gap-4">
            {/* Top pill badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="px-4 py-1.5 border border-white/10 rounded-full bg-neutral-900/40"
            >
              <span 
                className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-500"
                style={{ color: activeDesign.color }}
              >
                AERODYNAMICS
              </span>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-end"
            >
              <h2 className="font-display font-black leading-none text-white text-[12vw] sm:text-[6.5vw] uppercase tracking-tight">
                PERFECT
              </h2>
              <h2 className="font-display font-black leading-none text-white text-[12vw] sm:text-[6.5vw] uppercase tracking-tight">
                FLIGHT
              </h2>
            </motion.div>
          </div>

          {/* Aerodynamic Metrics Block */}
          <div className="flex flex-col gap-6 ml-auto w-full max-w-sm pt-6 border-t border-white/10">
            
            {/* Aerodynamic Metric 1 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-between w-full"
            >
              <div className="flex flex-col items-start text-left">
                <span className="font-sans font-extrabold text-white text-4xl md:text-5xl leading-none mb-1">
                  0.85
                </span>
                <span className="font-sans font-bold text-[10px] tracking-[0.12em] text-zinc-500 uppercase">
                  DRAG COEFFICIENT
                </span>
              </div>
              
              {/* TARGET CIRCLE RING */}
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-zinc-950">
                <div 
                  className="w-2.5 h-2.5 rounded-full animate-pulse transition-colors duration-500" 
                  style={{ backgroundColor: activeDesign.color }}
                />
              </div>
            </motion.div>

            {/* Aerodynamic Metric 2 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-between w-full"
            >
              <div className="flex flex-col items-start text-left">
                <span className="font-sans font-extrabold text-white text-4xl md:text-5xl leading-none mb-1">
                  28.5
                </span>
                <span className="font-sans font-bold text-[10px] tracking-[0.12em] text-zinc-500 uppercase">
                  ROTATIONAL STABILITY
                </span>
              </div>
              
              {/* TARGET CIRCLE RING */}
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-zinc-950">
                <div 
                  className="w-2.5 h-2.5 rounded-full animate-pulse transition-colors duration-500" 
                  style={{ backgroundColor: activeDesign.color }}
                />
              </div>
            </motion.div>

            {/* Trajectory Accuracy Progress bar - Artistic Flair */}
            <div 
              className="mt-1 font-bold uppercase text-[10px] flex items-center justify-end transition-colors duration-500"
              style={{ color: activeDesign.color }}
            >
              <span className="mr-2">100% Trajectory Accuracy</span>
              <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500" 
                  style={{ width: "100%", backgroundColor: activeDesign.color }}
                />
              </div>
            </div>

          </div>

          {/* Bottom Paragraph Description (Right Aligned) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="w-full flex justify-end"
          >
            <p className="font-sans text-xs md:text-sm text-neutral-450 font-light leading-relaxed text-right md:max-w-md">
              Symmetrically balanced weight distribution ensures true flight path and consistent rotation speed, critical for long-range precision.
            </p>
          </motion.div>

        </div>

        {/* Floating Accent Circle Dot Sitting On Grid Line */}
        <motion.div
          id="flight-accent-dot"
          initial={{ scale: 0, opacity: 0 }}
          animate={isVisible ? { scale: 1, opacity: 0.4 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 80, delay: 0.5 }}
          className="absolute left-[19%] top-[10%] hidden md:block w-7 h-7 bg-zinc-655 rounded-full z-20 pointer-events-none"
        />

        {/* Bottom Corner Language / Layout Stamp */}
        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 hidden sm:flex select-none pointer-events-none">
          <span className="font-mono text-xs font-bold text-neutral-700 tracking-[0.2em] uppercase">
            Ru
          </span>
        </div>
      </div>
    </div>
  );
};
