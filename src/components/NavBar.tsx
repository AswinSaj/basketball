import React from "react";
import { motion } from "motion/react";
import { User, ShoppingBag } from "lucide-react";
import { NavLink, SceneSlideIndex, PRODUCT_DESIGNS } from "../types";

interface NavBarProps {
  activeSlide: SceneSlideIndex;
  designIndex: number;
  onContactsClick?: () => void;
  onCustomizeClick?: () => void;
  onProductsClick?: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({
  activeSlide,
  designIndex,
  onContactsClick,
  onCustomizeClick,
  onProductsClick,
}) => {
  const [cartCount] = React.useState<number>(3);
  const activeDesign = PRODUCT_DESIGNS[designIndex] || PRODUCT_DESIGNS[0];

  const links: NavLink[] = [
    { id: "products", label: "Products", href: "#", active: activeSlide === 0 },
    { id: "customize", label: "Customize", href: "#", active: activeSlide === 1 },
    { id: "contacts", label: "Contacts", href: "#", hasBorder: true, active: activeSlide === 2 },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 px-6 py-6 md:px-12 md:py-8 flex items-center justify-between select-none bg-gradient-to-b from-black/60 to-transparent">
      {/* Custom Brand Logo */}
      <motion.div
        id="nav-logo"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-3 cursor-pointer"
        whileHover={{ scale: 1.02 }}
      >
        {/* Circle with horizontal divider (⊖) mapped to dynamic color */}
        <div 
          id="logo-icon" 
          className="w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors duration-500"
          style={{ borderColor: activeDesign.color }}
        >
          <div className="w-6 h-[2px] transition-colors duration-500" style={{ backgroundColor: activeDesign.color }}></div>
        </div>
        {/* Stacked thick letters SLAM DUNK */}
        <div id="logo-text" className="flex flex-col leading-none">
          <span className="font-sans font-black tracking-[0.12em] text-white text-base md:text-lg">SLAM</span>
          <span className="font-sans font-black tracking-[0.12em] text-white text-base md:text-lg">DUNK</span>
        </div>
      </motion.div>

      {/* Center Navigation Links */}
      <nav id="nav-center-links" className="hidden md:flex items-center space-x-12">
        {links.map((link) => (
          <motion.a
            id={`nav-link-${link.id}`}
            key={link.id}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              if (link.id === "contacts" && onContactsClick) onContactsClick();
              if (link.id === "customize" && onCustomizeClick) onCustomizeClick();
              if (link.id === "products" && onProductsClick) onProductsClick();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`font-sans font-bold text-xs tracking-[0.2em] uppercase select-none transition-colors duration-205 hover:text-white ${
              link.hasBorder ? "border px-5 py-1.5 rounded-sm transition-all" : ""
            }`}
            style={{
              color: link.active ? activeDesign.color : "rgba(255, 255, 255, 0.7)",
              borderColor: link.hasBorder ? (link.active ? activeDesign.color : "rgba(255, 255, 255, 0.2)") : undefined
            }}
          >
            {link.label}
          </motion.a>
        ))}
      </nav>

      {/* Right User Actions & Shopping Cart */}
      <div id="nav-actions-right" className="flex items-center space-x-6 md:space-x-8 text-white">
        <motion.button
          id="nav-btn-profile"
          whileHover={{ scale: 1.1, color: activeDesign.color }}
          whileTap={{ scale: 0.9 }}
          aria-label="User Profile"
          className="focus:outline-none cursor-pointer"
        >
          <User className="w-6 h-6 stroke-[1.5]" />
        </motion.button>

        <motion.button
          id="nav-btn-cart"
          whileHover={{ scale: 1.1, color: activeDesign.color }}
          whileTap={{ scale: 0.9 }}
          aria-label="Shopping Cart"
          className="relative focus:outline-none cursor-pointer"
        >
          <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
          {cartCount > 0 && (
            <motion.span
              id="cart-badge-count"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 text-black font-sans font-black text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-black transition-colors duration-500"
              style={{ backgroundColor: activeDesign.color }}
            >
              {cartCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </header>
  );
};
