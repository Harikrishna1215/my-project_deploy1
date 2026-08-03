import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaSearch, FaCode } from 'react-icons/fa';
import { aboutData } from '../../data/about';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import '../../styles/global.scss';

export default function Navbar({ onOpenCommandPalette }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Hero', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Education', id: 'education' },
    { name: 'Certificates', id: 'certificates' },
    { name: 'Contact', id: 'contact' }
  ];

  const activeSection = useScrollSpy(navLinks.map((l) => l.id));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        transition: 'all 0.3s ease',
        padding: isScrolled ? '0.75rem 0' : '1.25rem 0'
      }}
    >
      <div className="container">
        <nav
          className="glass-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.85rem 1.75rem',
            borderRadius: '9999px'
          }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              color: '#fff',
              fontSize: '1.2rem',
              fontWeight: 700,
              fontFamily: 'Outfit, sans-serif'
            }}
          >
            <FaCode style={{ color: '#00f3ff' }} />
            <span>Hari<span style={{ color: '#00f3ff' }}>Krishna</span></span>
          </button>

          {/* Desktop Nav Links */}
          <div style={{ display: 'none', gap: '1.5rem', alignItems: 'center' }} className="desktop-links">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  style={{
                    position: 'relative',
                    color: isActive ? '#00f3ff' : '#9ca3af',
                    fontWeight: isActive ? 600 : 400,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease',
                    padding: '0.35rem 0.5rem'
                  }}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      style={{
                        position: 'absolute',
                        bottom: -4,
                        left: 0,
                        right: 0,
                        height: 2,
                        background: '#00f3ff',
                        borderRadius: 2
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onOpenCommandPalette}
              title="Command Palette (Ctrl+K)"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '9999px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#9ca3af',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              <FaSearch style={{ color: '#00f3ff' }} />
              <span className="command-kbd" style={{ background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: 4 }}>Ctrl K</span>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="neon-button"
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
            >
              Hire Me
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ color: '#fff', fontSize: '1.25rem', cursor: 'pointer', display: 'flex' }}
              className="mobile-toggle"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
              style={{
                marginTop: '0.75rem',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                textAlign: 'center'
              }}
            >
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  style={{
                    color: activeSection === link.id ? '#00f3ff' : '#f3f4f6',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    padding: '0.5rem'
                  }}
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .desktop-links { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 640px) {
          .command-kbd { display: none; }
        }
      `}</style>
    </header>
  );
}
