import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import { experienceData } from '../../data/experience';
import '../../styles/global.scss';

export default function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">MY CAREER PATHWAY</span>
          <h2 className="section-title">Experience & Training</h2>
          <p className="section-description">
            Hands-on professional experience spanning full-stack Python Django engineering internships and academic AI/Computer Vision lead projects.
          </p>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            maxWidth: 850,
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '2rem'
          }}
        >
          {/* Vertical Line */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(180deg, #00f3ff, #a855f7, rgba(255,255,255,0.05))'
            }}
          />

          {experienceData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              style={{
                position: 'relative',
                marginBottom: '3rem'
              }}
            >
              {/* Timeline Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '-2.45rem',
                  top: 0,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: '#00f3ff',
                  boxShadow: '0 0 15px #00f3ff',
                  border: '3px solid #07090e'
                }}
              />

              {/* Timeline Card */}
              <div className="glass-card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{item.role}</h3>
                    <div style={{ color: '#00f3ff', fontWeight: 600, fontSize: '1rem' }}>{item.company}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', color: '#9ca3af', fontSize: '0.85rem', fontFamily: 'Fira Code, monospace' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><FaCalendarAlt /> {item.period}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><FaMapMarkerAlt /> {item.location}</span>
                  </div>
                </div>

                <p style={{ color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {item.description}
                </p>

                {/* Responsibilities */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                  {item.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', color: '#9ca3af', fontSize: '0.9rem' }}>
                      <FaCheckCircle style={{ color: '#00f3ff', fontSize: '0.9rem', marginTop: 3, flexShrink: 0 }} />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {item.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
