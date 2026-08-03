import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaLaptopCode, FaCertificate, FaCheckCircle, FaLightbulb } from 'react-icons/fa';
import { aboutData } from '../../data/about';
import '../../styles/global.scss';

export default function AboutSection() {
  const getStatIcon = (iconName) => {
    switch (iconName) {
      case 'FaGraduationCap': return <FaGraduationCap style={{ color: '#a855f7' }} />;
      case 'FaCode': return <FaCode style={{ color: '#00f3ff' }} />;
      case 'FaLaptopCode': return <FaLaptopCode style={{ color: '#ec4899' }} />;
      case 'FaCertificate': return <FaCertificate style={{ color: '#10b981' }} />;
      default: return <FaCode style={{ color: '#00f3ff' }} />;
    }
  };

  return (
    <section id="about" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">DISCOVER MY BACKGROUND</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-description">
            Computer Science & Engineering Student at Dr. T. Thimmaiah Institute of Technology with an outstanding 90.54% academic aggregate.
          </p>
        </div>

        {/* Animated Statistics Counter Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem'
          }}
        >
          {aboutData.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card"
              style={{ textAlign: 'center', padding: '1.75rem 1rem' }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                {getStatIcon(stat.icon)}
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif' }}>
                {stat.value}{stat.suffix}
              </div>
              <div style={{ color: '#9ca3af', fontSize: '0.9rem', fontWeight: 500 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bio & Highlights Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start'
          }}
        >
          {/* Column 1: Detailed Bio & Engineering Focus */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{ padding: '2.25rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: '#00f3ff' }}>
              Full Stack & AI Engineering Focus
            </h3>
            <p style={{ color: '#d1d5db', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1rem' }}>
              My engineering philosophy revolves around building end-to-end solutions that bridge intuitive frontends with powerful backends and intelligent hardware components.
            </p>
            <p style={{ color: '#9ca3af', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              Whether developing deep learning facial auto-tracking with ESP32 microcontrollers or designing full-stack Django social applications with low-latency feeds, I focus on clean object-oriented architecture, modularity, and high efficiency.
            </p>

            {/* Personal Qualities List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              {aboutData.personalQualities.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <FaCheckCircle style={{ color: '#00f3ff', fontSize: '1.1rem', marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', color: '#fff', fontWeight: 600 }}>{item.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Core Project Highlights & Tech Facts */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            {/* Highlights Card */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', color: '#a855f7', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaLightbulb /> Key Highlights & Milestones
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {aboutData.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.03)',
                      borderLeft: '3px solid #00f3ff',
                      color: '#e5e7eb',
                      fontSize: '0.92rem'
                    }}
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Facts Card */}
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#ec4899' }}>Fast Tech Facts</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {aboutData.facts.map((fact, idx) => (
                  <li key={idx} style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
