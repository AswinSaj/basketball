import React from "react";
import { motion } from "motion/react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { SceneSlideIndex, PRODUCT_DESIGNS } from "../types";

interface HeroProps {
  activeSlide: SceneSlideIndex;
  designIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onAddToCart: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  activeSlide,
  designIndex,
  onNext,
  onPrev,
  onAddToCart,
}) => {
  // Check if we are active
  const isVisible = activeSlide === 0;
  const activeDesign = PRODUCT_DESIGNS[designIndex] || PRODUCT_DESIGNS[0];

  return (
    <div
      id="hero-layout-root"
      className={`absolute inset-0 w-full h-full flex flex-col justify-between px-6 py-24 md:px-12 md:pb-12 md:pt-28 select-none transition-all duration-700 ${
        isVisible ? "opacity-100 z-30 pointer-events-none" : "opacity-0 z-10 pointer-events-none"
      }`}
    >
      {/* Top Left Promotion Video Card */}
      <motion.div
        id="hero-promo-container"
        initial={{ opacity: 0, y: 15 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="self-start mt-4 flex items-center space-x-3 cursor-pointer group pointer-events-auto"
      >
        <div 
          id="promo-play-btn" 
          className="w-12 h-12 rounded-full border flex items-center justify-center transition-all group-hover:bg-white/10"
          style={{ borderColor: `${activeDesign.color}35` }}
        >
          <Play 
            className="w-4 h-4 stroke-none ml-0.5" 
            style={{ fill: activeDesign.color }}
          />
        </div>
        <div id="promo-labels" className="flex flex-col text-left font-sans text-xs tracking-[0.1em] text-white">
          <span className="font-bold uppercase text-[11px] leading-tight text-white/90">Promotion</span>
          <span className="text-[11px] leading-tight text-white/40 font-normal">video</span>
        </div>
      </motion.div>

      {/* Massive Display Text split behind/around the ball */}
      <div id="hero-title-shadow-wrapper" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl px-4 flex flex-col md:flex-row items-center justify-center pointer-events-none overflow-visible">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-[150px] lg:gap-[180px] xl:gap-[220px] w-full">
          {/* Left part: positioned above the ball on mobile and left of the ball on desktop */}
          <motion.h1
            id="hero-massive-heading-ver"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 0.15, x: 0 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black tracking-[0.12em] text-center select-none whitespace-nowrap text-[24vw] md:text-[18vw] leading-none uppercase"
            style={{ 
              color: activeDesign.color,
              textShadow: `0 0 60px ${activeDesign.glowColor}40`
            }}
          >
            {activeDesign.leftHalf}
          </motion.h1>

          {/* Invisible central spacer block corresponding to the basketball's visual bounding box */}
          <div className="w-[10px] h-[80px] md:h-10 pointer-events-none" id="basketball-center-spacer" />

          {/* Right part with decorative dot underneath */}
          <div className="relative">
            <motion.h1
              id="hero-massive-heading-tex"
              initial={{ opacity: 0, x: 30 }}
              animate={isVisible ? { opacity: 0.15, x: 0 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-black tracking-[0.12em] text-center select-none whitespace-nowrap text-[24vw] md:text-[18vw] leading-none uppercase"
              style={{ 
                color: activeDesign.color,
                textShadow: `0 0 60px ${activeDesign.glowColor}40`
              }}
            >
              {activeDesign.rightHalf}
            </motion.h1>

            {/* Small detail: dynamic colored dot indicator under the letters */}
            <motion.div
              id="hero-decor-dot"
              initial={{ opacity: 0, scale: 0 }}
              animate={isVisible ? { opacity: 0.5, scale: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute bottom-[-2vw] right-[6vw] md:right-[-2vw] w-5 h-5 md:w-7 md:h-7 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              style={{ backgroundColor: activeDesign.color }}
            />
          </div>
        </div>
      </div>

      {/* Side Ratio Badge on Right Edge */}
      <div id="hero-side-rotated-ratio" className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center select-none pointer-events-none">
        <span 
          className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.25em] origin-center rotate-90 whitespace-nowrap opacity-85 uppercase transition-colors duration-500"
          style={{ color: activeDesign.color }}
        >
          90 / 10
        </span>
      </div>

      {/* Bottom Section Layout */}
      <div id="hero-interaction-panel" className="w-full flex items-end justify-between gap-6 mt-auto">
        
        {/* Integrated Price, Spec Tag, and Add to Cart Container (Bottom Left) */}
        <motion.div
          id="hero-price-container"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="price-container flex flex-col items-start text-left bg-black/40 backdrop-blur-sm p-6 rounded-2xl border border-white/5 pointer-events-auto"
        >
          <span 
            id="hero-price-amount" 
            className="price font-sans font-black text-4xl md:text-5xl tracking-normal leading-none mb-2 transition-colors duration-500"
            style={{ color: activeDesign.color }}
          >
            $49.99
          </span>
          <span id="hero-specifications-tag" className="size-info font-mono text-xs text-white/50 tracking-[0.15em] font-medium uppercase mb-4">
            SIZE: 29.5&quot; <span className="mx-1" style={{ color: activeDesign.color }}>•</span> OFFICIAL RU
          </span>
          <button
            id="hero-add-to-cart-cta"
            onClick={onAddToCart}
            className="add-to-cart w-full sm:w-auto text-black font-black py-3 px-10 rounded-[10px] tracking-widest text-xs sm:text-sm active:scale-98 transition-all duration-300 uppercase cursor-pointer outline-none hover:shadow-lg"
            style={{ 
              backgroundColor: activeDesign.color,
              boxShadow: `0 4px 20px ${activeDesign.color}33`
            }}
          >
            Add to Cart
          </button>
        </motion.div>

        {/* Carousel Circular Arrow Buttons (Bottom Right) */}
        <motion.div
          id="hero-carousel-arrows-container"
          initial={{ opacity: 0, x: 30 }}
          animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center space-x-4 self-end mb-4 pointer-events-auto"
        >
          <button
            id="hero-arrow-btn-prev"
            onClick={onPrev}
            aria-label="Previous Slide"
            className="w-12 h-12 rounded-full border flex items-center justify-center text-white/60 hover:text-white transition-all cursor-pointer hover:bg-white/5 active:scale-95"
            style={{ borderColor: `${activeDesign.color}40` }}
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" style={{ color: activeDesign.color }} />
          </button>
          <button
            id="hero-arrow-btn-next"
            onClick={onNext}
            aria-label="Next Slide"
            className="w-12 h-12 rounded-full border flex items-center justify-center text-white/60 hover:text-white transition-all cursor-pointer hover:bg-white/5 active:scale-95"
            style={{ borderColor: `${activeDesign.color}40` }}
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" style={{ color: activeDesign.color }} />
          </button>
        </motion.div>
      </div>

      {/* Language / Theme Indicator on Very Bottom Left Corner */}
      <div id="hero-corner-lang" className="absolute bottom-4 left-4 md:bottom-8 md:left-8 hidden sm:flex select-none">
        <span className="font-mono text-xs font-bold text-neutral-700 tracking-[0.2em] uppercase">
          Ru
        </span>
      </div>
    </div>
  );
};
