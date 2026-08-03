import React, { useState, useEffect } from 'react';
import { FaArrowUp, FaCode, FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { aboutData } from '../../data/about';
import '../../styles/global.scss';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' };
      setTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: '#040609',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '4rem 0 2rem 0',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem'
          }}
        >
          {/* Column 1: Brand & Bio */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.4rem', fontWeight: 700 }}>
              <FaCode style={{ color: '#00f3ff' }} />
              <span>Hari<span style={{ color: '#00f3ff' }}>Krishna S</span></span>
            </div>
            <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Full-Stack Developer & Computer Vision Engineer (B.E. CSE 90.54%). Crafting high-performance React frontends, Django backends, and ESP32 hardware integrations.
            </p>
            <div style={{ color: '#00f3ff', fontFamily: 'Fira Code, monospace', fontSize: '0.85rem' }}>
              📍 Bengaluru, India • Live: {time || '12:00:00 IST'}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', color: '#fff' }}>Quick Navigation</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', color: '#9ca3af', fontSize: '0.95rem' }}>
              <a href="#about" style={{ transition: 'color 0.2s' }}>About Me</a>
              <a href="#skills" style={{ transition: 'color 0.2s' }}>Technical Skills</a>
              <a href="#projects" style={{ transition: 'color 0.2s' }}>Projects Showcase</a>
              <a href="#experience" style={{ transition: 'color 0.2s' }}>Career & Experience</a>
              <a href="#education" style={{ transition: 'color 0.2s' }}>Education & Honors</a>
              <a href="#certificates" style={{ transition: 'color 0.2s' }}>Certifications</a>
            </div>
          </div>

          {/* Column 3: Contact & Profiles */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', color: '#fff' }}>Connect & Socials</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <a href={`mailto:${aboutData.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#9ca3af' }}>
                <FaEnvelope style={{ color: '#00f3ff' }} /> {aboutData.email}
              </a>
              <a href={`tel:${aboutData.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#9ca3af' }}>
                <FaPhone style={{ color: '#a855f7' }} /> {aboutData.phone}
              </a>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a
                href={aboutData.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.3s ease'
                }}
              >
                <FaGithub />
              </a>
              <a
                href={aboutData.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0a66c2',
                  transition: 'all 0.3s ease'
                }}
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back To Top */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            color: '#6b7280',
            fontSize: '0.85rem'
          }}
        >
          <div>
            © {new Date().getFullYear()} Hari Krishna S. Built with React.js, Vite, Framer Motion & SCSS Glassmorphism.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              background: 'rgba(0, 243, 255, 0.1)',
              border: '1px solid rgba(0, 243, 255, 0.3)',
              color: '#00f3ff',
              cursor: 'pointer',
              fontWeight: 600,
              transition: 'all 0.3s ease'
            }}
          >
            <span>Back to Top</span>
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
