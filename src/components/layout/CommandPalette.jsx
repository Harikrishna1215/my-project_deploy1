import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes, FaHome, FaUser, FaCode, FaLaptopCode, FaGraduationCap, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { aboutData } from '../../data/about';
import '../../styles/global.scss';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  const commands = [
    { name: 'Jump to Hero', section: 'hero', icon: <FaHome /> },
    { name: 'Jump to About Me', section: 'about', icon: <FaUser /> },
    { name: 'Jump to Technical Skills', section: 'skills', icon: <FaCode /> },
    { name: 'Jump to Projects Showcase', section: 'projects', icon: <FaLaptopCode /> },
    { name: 'Jump to Education & Honors', section: 'education', icon: <FaGraduationCap /> },
    { name: 'Jump to Contact Form', section: 'contact', icon: <FaEnvelope /> },
    { name: 'Visit GitHub Profile', action: () => window.open(aboutData.github || 'https://github.com/Harikrishna1215', '_blank'), icon: <FaGithub /> },
    { name: 'Visit LinkedIn Profile', action: () => window.open(aboutData.linkedin || 'https://www.linkedin.com/in/harikrishna1215', '_blank'), icon: <FaLinkedin /> }
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (cmd) => {
    onClose();
    if (cmd.section) {
      const el = document.getElementById(cmd.section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.action) {
      cmd.action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(8px)'
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-modal"
            style={{
              width: '100%',
              maxWidth: 600,
              padding: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}>
              <FaSearch style={{ color: '#00f3ff', fontSize: '1.2rem' }} />
              <input
                type="text"
                placeholder="Type a command or jump to section..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  color: '#fff',
                  fontSize: '1.1rem',
                  outline: 'none',
                  fontFamily: 'Inter, sans-serif'
                }}
              />
              <button onClick={onClose} style={{ color: '#9ca3af', cursor: 'pointer' }}>
                <FaTimes />
              </button>
            </div>

            <div style={{ maxHeight: 300, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(cmd)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      background: 'rgba(255,255,255,0.04)',
                      color: '#f3f4f6',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(0, 243, 255, 0.15)';
                      e.currentTarget.style.color = '#00f3ff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                      e.currentTarget.style.color = '#f3f4f6';
                    }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>{cmd.icon}</span>
                    <span style={{ fontWeight: 500 }}>{cmd.name}</span>
                  </button>
                ))
              ) : (
                <div style={{ color: '#9ca3af', textAlign: 'center', padding: '1rem' }}>
                  No matching commands found
                </div>
              )}
            </div>

            <div style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '0.75rem', color: '#6b7280', display: 'flex', justifyContent: 'space-between' }}>
              <span>Press <kbd style={{ background: '#222', padding: '2px 6px', borderRadius: 4 }}>ESC</kbd> to close</span>
              <span>Use <kbd style={{ background: '#222', padding: '2px 6px', borderRadius: 4 }}>Ctrl+K</kbd> anytime</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
