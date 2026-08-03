import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import Tilt from 'react-parallax-tilt';
import { FaDownload, FaRocket, FaEnvelope, FaReact, FaPython, FaGithub, FaGraduationCap } from 'react-icons/fa';
import { SiDjango, SiOpencv, SiMysql } from 'react-icons/si';
import { aboutData } from '../../data/about';
import '../../styles/global.scss';

export default function HeroSection() {
  const typedEl = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: aboutData.roles,
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true
    });

    return () => typed.destroy();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        paddingTop: '6rem',
        paddingBottom: '4rem',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}
        >
          {/* Left Hero Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Status Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.45rem 1rem',
                borderRadius: '9999px',
                background: 'rgba(0, 243, 255, 0.08)',
                border: '1px solid rgba(0, 243, 255, 0.25)',
                fontSize: '0.85rem',
                color: '#00f3ff',
                marginBottom: '1.5rem',
                fontFamily: 'Fira Code, monospace'
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }} />
              Available for Hire & Engineering Roles • Bengaluru, IN
            </div>

            <h1
              style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: '1rem',
                fontFamily: 'Outfit, sans-serif'
              }}
            >
              Hi, I'm <br />
              <span style={{ background: 'linear-gradient(135deg, #00f3ff, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {aboutData.name}
              </span>
            </h1>

            {/* Dynamic Typed Text */}
            <div style={{ fontSize: '1.5rem', color: '#9ca3af', fontWeight: 500, marginBottom: '1.5rem', minHeight: '2.5rem' }}>
              I build <span ref={typedEl} style={{ color: '#00f3ff', fontWeight: 600 }}></span>
            </div>

            <p style={{ color: '#9ca3af', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 550 }}>
              {aboutData.bio}
            </p>

            {/* Academic Highlight Metric Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1.25rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '2rem'
              }}
            >
              <FaGraduationCap style={{ color: '#a855f7', fontSize: '1.5rem' }} />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', textTransform: 'uppercase' }}>B.E. Computer Science Score</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>90.54% Aggregate Rank</div>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => scrollToSection('projects')}
                className="neon-button"
              >
                <FaRocket /> View Projects
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="neon-button secondary"
              >
                <FaEnvelope /> Hire Me
              </button>

              <a
                href={aboutData.resumeUrl || '#'}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.85rem 1.5rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}
              >
                <FaDownload style={{ color: '#00f3ff' }} /> Resume
              </a>
            </div>
          </motion.div>

          {/* Right Hero Interactive Card / Tilt Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
          >
            <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} perspective={1000} style={{ width: '100%', maxWidth: 420 }}>
              <div
                className="glass-card"
                style={{
                  padding: '2rem',
                  borderRadius: '24px',
                  border: '1px solid rgba(0, 243, 255, 0.3)',
                  boxShadow: '0 0 40px rgba(0, 243, 255, 0.15)',
                  textAlign: 'center'
                }}
              >
                <div style={{ position: 'relative', width: 220, height: 220, margin: '0 auto 1.5rem auto' }}>
                  <img
                    src={aboutData.avatar}
                    alt={aboutData.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: '50%',
                      border: '3px solid #00f3ff',
                      boxShadow: '0 0 25px rgba(0, 243, 255, 0.5)'
                    }}
                  />
                  {/* Floating Tech Icons around avatar */}
                  <div style={{ position: 'absolute', top: -10, right: 0, background: '#092e20', padding: 10, borderRadius: '50%', color: '#00f3ff', border: '1px solid #00f3ff' }}>
                    <SiDjango size={20} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: -10, background: '#20232a', padding: 10, borderRadius: '50%', color: '#61dafb', border: '1px solid #61dafb' }}>
                    <FaReact size={20} />
                  </div>
                  <div style={{ position: 'absolute', bottom: -10, right: 10, background: '#3776ab', padding: 10, borderRadius: '50%', color: '#fff', border: '1px solid #fff' }}>
                    <FaPython size={20} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.25rem' }}>{aboutData.name}</h3>
                <p style={{ color: '#00f3ff', fontFamily: 'Fira Code, monospace', fontSize: '0.85rem', marginBottom: '1rem' }}>
                  {aboutData.title}
                </p>

                {/* Tech Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                  <span className="tech-tag"><FaReact /> React.js</span>
                  <span className="tech-tag"><FaPython /> Python</span>
                  <span className="tech-tag"><SiDjango /> Django</span>
                  <span className="tech-tag"><SiOpencv /> OpenCV</span>
                  <span className="tech-tag"><SiMysql /> SQL</span>
                </div>
              </div>
            </Tilt>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
