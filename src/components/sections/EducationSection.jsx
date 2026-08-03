import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import { educationData } from '../../data/education';
import '../../styles/global.scss';

export default function EducationSection() {
  return (
    <section id="education" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">ACADEMIC EXCELLENCE</span>
          <h2 className="section-title">Education & Qualifications</h2>
          <p className="section-description">
            Strong academic track record featuring a 90.54% B.E. Aggregate in Computer Science and Engineering.
          </p>
        </div>

        {/* Education Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}
        >
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '2rem',
                border: idx === 0 ? '1px solid rgba(0, 243, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              {/* Card Top */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '16px',
                    background: idx === 0 ? 'rgba(0, 243, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                    border: idx === 0 ? '1px solid #00f3ff' : '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    color: idx === 0 ? '#00f3ff' : '#a855f7'
                  }}
                >
                  <FaGraduationCap />
                </div>

                <div
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: '9999px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: '#10b981',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    fontFamily: 'Fira Code, monospace'
                  }}
                >
                  {edu.grade}
                </div>
              </div>

              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.25rem' }}>{edu.degree}</h3>
              <p style={{ color: '#00f3ff', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.5rem' }}>{edu.field}</p>
              <div style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500, marginBottom: '0.75rem' }}>{edu.institution}</div>

              <div style={{ display: 'flex', gap: '1rem', color: '#9ca3af', fontSize: '0.82rem', marginBottom: '1.25rem', fontFamily: 'Fira Code, monospace' }}>
                <span><FaCalendarAlt /> {edu.period}</span>
                <span><FaMapMarkerAlt /> {edu.location}</span>
              </div>

              {/* Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                {edu.highlights.map((item, hIdx) => (
                  <div key={hIdx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: '#9ca3af', fontSize: '0.88rem' }}>
                    <FaCheckCircle style={{ color: '#00f3ff', fontSize: '0.85rem', marginTop: 3, flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
