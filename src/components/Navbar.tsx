"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const navLinks = [
  { title: "How It Works", href: "#how-it-works" },
  { title: "Funding", href: "#funding" },
  { title: "Who It's For", href: "#who-its-for" },
  { title: "Accessibility", href: "#accessibility" },
  { title: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        animate={scrolled ? "scrolled" : "top"}
        variants={{
          top: { 
            backgroundColor: 'transparent',
            borderBottom: '1px solid transparent',
          },
          scrolled: { 
            backgroundColor: 'rgba(247, 245, 240, 0.92)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--green-200, #B8EDD5)',
           },
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <div className="font-serif text-xl text-neutral-900">
                <span className="font-bold">Founder</span>
                <span className="italic text-green-600">Ability</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink key={link.title} title={link.title} href={link.href} />
              ))}
            </div>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <motion.button
                className="hidden md:block bg-green-700 text-white rounded-full px-5 py-2 text-sm font-medium shadow-[0_4px_14px_rgba(45,122,90,0.3)]"
                whileHover={{ scale: 1.03, shadow: '0 6px 20px rgba(45, 122, 90, 0.4)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                Join the Waitlist
              </motion.button>
              
              {/* Hamburger Menu */}
              <div className="md:hidden">
                <button onClick={toggleMenu} className="focus:outline-none">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <motion.path d="M4 6H20" stroke="var(--neutral-900)" strokeWidth="2" strokeLinecap="round" animate={isOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }} />
                    <motion.path d="M4 12H20" stroke="var(--neutral-900)" strokeWidth="2" strokeLinecap="round" animate={isOpen ? { opacity: 0 } : { opacity: 1 }} transition={{duration: 0.1}}/>
                    <motion.path d="M4 18H20" stroke="var(--neutral-900)" strokeWidth="2" strokeLinecap="round" animate={isOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }} />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-green-950 text-white md:hidden"
            initial={{ opacity: 0, y: "-50%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-50%" }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8 pt-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-serif"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  {link.title}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const NavLink = ({ title, href }: { title: string; href: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative text-sm font-medium text-neutral-600 hover:text-green-700 transition-colors"
    >
      {title}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute bottom-[-4px] left-0 h-[2px] w-full bg-green-600"
            layoutId={`underline-${title}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{ originX: 0 }}
          />
        )}
      </AnimatePresence>
    </Link>
  );
};

export default Navbar;
