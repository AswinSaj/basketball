/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SceneSlideIndex, PRODUCT_DESIGNS } from "./types";
import { BasketballScene } from "./components/Basketball";
import { NavBar } from "./components/NavBar";
import { Hero } from "./components/Hero";
import { FeatureControl } from "./components/FeatureControl";
import { FeatureFlight } from "./components/FeatureFlight";

export default function App() {
  const [activeSlide, setActiveSlide] = useState<SceneSlideIndex>(0);
  const [designIndex, setDesignIndex] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Throttle mouse-wheel transitions to prevent rapid slide skips
  const lastScrollTime = useRef<number>(0);
  const touchStartY = useRef<number>(0);

  const activeDesign = PRODUCT_DESIGNS[designIndex] || PRODUCT_DESIGNS[0];

  // Carousel product toggles (arrow button clicks in Hero slide)
  const handleNextDesign = () => {
    setDesignIndex((prev) => (prev + 1) % PRODUCT_DESIGNS.length);
  };

  const handlePrevDesign = () => {
    setDesignIndex((prev) => (prev - 1 + PRODUCT_DESIGNS.length) % PRODUCT_DESIGNS.length);
  };

  // Linear clamped scroll transitions for highly precise tracking
  const scrollNext = () => {
    setActiveSlide((prev) => (prev < 2 ? prev + 1 : prev) as SceneSlideIndex);
  };

  const scrollPrev = () => {
    setActiveSlide((prev) => (prev > 0 ? prev - 1 : prev) as SceneSlideIndex);
  };

  // Wheel event listener for scrolling slide transitions with precise controls
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      // Block triggers faster than once every 900ms
      if (now - lastScrollTime.current < 900) return;

      if (Math.abs(e.deltaY) > 25) {
        if (e.deltaY > 0) {
          // Scroll down -> next slide
          scrollNext();
        } else {
          // Scroll up -> prev slide
          scrollPrev();
        }
        lastScrollTime.current = now;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // Touch handlers for mobile swipe gesture support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;
    const thresh = 45; // pixel threshold

    const now = Date.now();
    if (now - lastScrollTime.current < 900) return;

    if (Math.abs(diff) > thresh) {
      if (diff > 0) {
        scrollNext();
      } else {
        scrollPrev();
      }
      lastScrollTime.current = now;
    }
  };

  const handleAddToCart = () => {
    setToastMessage(`🏀 ${activeDesign.name} ${activeDesign.description} ADDED TO CART!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <div
      id="app-viewport-container"
      className="relative w-screen h-screen bg-[#000000] overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Outer dynamic radial gradient to match active ball style */}
      <div
        id="outer-ambient-background"
        className="absolute inset-0 w-full h-full transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${activeDesign.glowColor}22 0%, #000000 95%)`,
        }}
      />

      {/* 2. Top-Level Persistent Header Navigation */}
      <NavBar
        activeSlide={activeSlide}
        designIndex={designIndex}
        onProductsClick={() => setActiveSlide(0)}
        onCustomizeClick={() => setActiveSlide(1)}
        onContactsClick={() => setActiveSlide(2)}
      />

      {/* 3. Immersive 3D Canvas Background Overlay */}
      <div
        id="basketball-canvas-container"
        className="absolute inset-0 w-full h-full pointer-events-auto transition-all duration-[800ms]"
        style={{ zIndex: activeSlide === 0 ? 20 : 35 }}
      >
        <BasketballScene activeSlide={activeSlide} designIndex={designIndex} />
      </div>

      {/* 4. Slides Viewports */}
      <main id="main-content-slider" className="relative w-full h-full z-30 overflow-hidden pointer-events-none">
        {/* Slide 0 - Hero */}
        <motion.div
          animate={{
            y: `${(0 - activeSlide) * 100}%`,
            opacity: activeSlide === 0 ? 1 : 0,
            scale: activeSlide === 0 ? 1 : 0.95,
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <Hero
            activeSlide={activeSlide}
            designIndex={designIndex}
            onNext={handleNextDesign}
            onPrev={handlePrevDesign}
            onAddToCart={handleAddToCart}
          />
        </motion.div>

        {/* Slide 1 - FeatureControl */}
        <motion.div
          animate={{
            y: `${(1 - activeSlide) * 100}%`,
            opacity: activeSlide === 1 ? 1 : 0,
            scale: activeSlide === 1 ? 1 : 0.95,
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <FeatureControl activeSlide={activeSlide} designIndex={designIndex} />
        </motion.div>

        {/* Slide 2 - FeatureFlight */}
        <motion.div
          animate={{
            y: `${(2 - activeSlide) * 100}%`,
            opacity: activeSlide === 2 ? 1 : 0,
            scale: activeSlide === 2 ? 1 : 0.95,
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <FeatureFlight activeSlide={activeSlide} designIndex={designIndex} />
        </motion.div>
      </main>

      {/* 5. Custom Floating Pagination Bar (Bottom-Right/Left indicators) */}
      <div
        id="floating-pagination-dots"
        className="absolute right-6 bottom-32 md:right-12 md:bottom-1/2 md:translate-y-1/2 z-50 flex flex-row md:flex-col items-center gap-3"
      >
        {([0, 1, 2] as const).map((idx) => {
          const isActive = idx === activeSlide;
          return (
            <motion.button
              id={`pagination-dot-${idx}`}
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className="cursor-pointer focus:outline-none"
              aria-label={`Go to slide ${idx + 1}`}
              whileHover={{ scale: 1.25 }}
            >
              <motion.div
                animate={{
                  height: isActive ? 24 : 8,
                  width: 8,
                  backgroundColor: isActive ? activeDesign.color : "rgba(255,255,255,0.25)",
                }}
                transition={{ duration: 0.4 }}
                className="rounded-full"
              />
            </motion.button>
          );
        })}
      </div>

      {/* Decorative Elements - Artistic Flair Left Pills */}
      <div id="artistic-left-decor-pills" className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-50 pointer-events-none">
        <div className="w-1 h-12 bg-white/20 rounded-full"></div>
        <motion.div
          animate={{
            height: activeSlide === 0 ? 32 : activeSlide === 1 ? 48 : 20,
            backgroundColor: activeSlide === 1 ? activeDesign.color : `${activeDesign.color}80`,
          }}
          className="w-1 rounded-full transition-colors duration-500"
        />
        <div className="w-1 h-12 bg-white/20 rounded-full"></div>
      </div>

      {/* Right Side Vertical Series Watermark - Artistic Flair */}
      <div
        id="artistic-right-series-tag"
        className="absolute right-6 bottom-44 md:right-12 text-[9px] uppercase font-bold tracking-[0.4em] text-white/25 select-none pointer-events-none z-50 hidden sm:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        Professional Grade Series • 2026 Release
      </div>

      {/* Action Add-to-cart Toast notification popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] border-2 text-white font-sans font-extrabold text-xs tracking-wider px-6 py-4 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-3 max-w-sm text-center"
            style={{ 
              borderColor: activeDesign.color,
              boxShadow: `0 10px 40px ${activeDesign.color}33`
            }}
          >
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
