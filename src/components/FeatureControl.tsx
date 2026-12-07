import React from "react";
import { motion } from "motion/react";
import { SceneSlideIndex, PRODUCT_DESIGNS } from "../types";

interface FeatureControlProps {
  activeSlide: SceneSlideIndex;
  designIndex: number;
}

export const FeatureControl: React.FC<FeatureControlProps> = ({ activeSlide, designIndex }) => {
  const isVisible = activeSlide === 1;
  const activeDesign = PRODUCT_DESIGNS[designIndex] || PRODUCT_DESIGNS[0];

  return (
    <div
      id="elite-control-section"
      className={`absolute inset-0 w-full h-full flex items-center justify-center p-4 md:p-8 select-none transition-all duration-700 ${
        isVisible ? "opacity-100 z-30 pointer-events-auto" : "opacity-0 z-10 pointer-events-none"
      }`}
    >
      {/* Black Rounded Card sitting in the Forest Green Ambient Wrapper */}
      <div
        id="control-card-wrapper"
        className="relative w-full h-full max-w-7xl backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col md:flex-row p-8 md:p-16 transition-colors duration-700"
        style={{ backgroundColor: `${activeDesign.bgColor}cc` }}
      >
        {/* Designer Grid Lines (Subtle vertical columns) */}
        <div className="absolute inset-0 grid grid-cols-3 pointer-events-none opacity-5">
          <div className="border-r border-white h-full"></div>
          <div className="border-r border-white h-full"></div>
          <div></div>
        </div>

        {/* Content Side (Left Column Spanning roughly half the card width) */}
        <div id="control-text-column" className="relative z-30 w-full md:w-3/5 flex flex-col justify-between h-full gap-8">
          
          {/* Header Block */}
          <div className="flex flex-col items-start text-left gap-4">
            {/* Small caps label */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center space-x-2"
            >
              <div 
                className="w-2.5 h-2.5 rounded-full transition-colors duration-500" 
                style={{ backgroundColor: activeDesign.color }}
              />
              <span 
                className="font-mono text-xs font-black tracking-[0.18em] uppercase transition-colors duration-500"
                style={{ color: activeDesign.color }}
              >
                PERFORMANCE METRICS
              </span>
            </motion.div>

            {/* Massive Display Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col"
            >
              <h2 className="font-display font-black leading-none text-white text-[12vw] sm:text-[6.5vw] uppercase tracking-tight">
                ELITE
              </h2>
              <h2 className="font-display font-black leading-none text-white text-[12vw] sm:text-[6.5vw] uppercase tracking-tight">
                CONTROL
              </h2>
            </motion.div>
          </div>

          {/* Metric list with Divider Line */}
          <div className="flex flex-col gap-8 w-full max-w-md border-t border-white/10 pt-6">
            
            {/* Metric 1 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-start text-left gap-1.5"
            >
              <span className="font-sans font-extrabold text-white text-5xl md:text-6xl tracking-tight">
                100%
              </span>
              <span 
                className="font-sans font-bold text-xs tracking-[0.12em] uppercase transition-colors duration-500"
                style={{ color: activeDesign.color }}
              >
                MICROFIBER COMPOSITE
              </span>
              <p className="font-sans text-xs md:text-sm text-neutral-400 font-light leading-relaxed">
                Exclusive coating material providing superior grip management in all weather conditions.
              </p>
              
              <div 
                className="mt-3 font-bold uppercase text-[10px] flex items-center transition-colors duration-500"
                style={{ color: activeDesign.color }}
              >
                <span className="mr-2">98% Surface Friction</span>
                <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500" 
                    style={{ width: "98%", backgroundColor: activeDesign.color }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Metric 2 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-start text-left gap-1.5"
            >
              <div className="flex items-baseline">
                <span className="font-sans font-extrabold text-white text-5xl md:text-6xl tracking-tight">
                  0.5
                </span>
                <span className="font-sans font-extrabold text-white text-2xl tracking-normal ml-0.5">
                  mm
                </span>
              </div>
              <span 
                className="font-sans font-bold text-xs tracking-[0.12em] uppercase transition-colors duration-500"
                style={{ color: activeDesign.color }}
              >
                PEBBLE DEPTH
              </span>
              <p className="font-sans text-xs md:text-sm text-neutral-400 font-light leading-relaxed">
                Optimized surface texture for precision handling and rotational feedback.
              </p>
            </motion.div>

          </div>
        </div>

        {/* Empty Half (Right Column Spanning 2/5ths of the card width) */}
        {/* Handled by R3F Basketball in right alignment */}
        <div className="w-full md:w-2/5 h-48 md:h-full relative select-none pointer-events-none" />

        {/* Floating Accent Circle Dot Sitting On Grid Division line */}
        <motion.div
          id="control-accent-dot"
          initial={{ scale: 0, opacity: 0 }}
          animate={isVisible ? { scale: 1, opacity: 0.4 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 80, delay: 0.5 }}
          className="absolute left-[54%] top-[40%] hidden md:block w-7 h-7 bg-zinc-655 rounded-full z-20 pointer-events-none"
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
