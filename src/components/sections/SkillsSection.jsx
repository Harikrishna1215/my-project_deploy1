import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, skillsData } from '../../data/skills';
import { getIcon } from '../../utils/iconHelper';
import '../../styles/global.scss';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills = activeTab === 'all'
    ? skillsData
    : skillsData.filter((s) => s.category === activeTab);

  return (
    <section id="skills" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">MY TECHNICAL MASTERY</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-description">
            Comprehensive skillset spanning React.js frontend development, Python/Django backend systems, OpenCV computer vision, and SQL database management.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '3.5rem'
          }}
        >
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              style={{
                padding: '0.6rem 1.35rem',
                borderRadius: '9999px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: activeTab === cat.id ? '#00f3ff' : 'rgba(255, 255, 255, 0.05)',
                color: activeTab === cat.id ? '#000' : '#9ca3af',
                border: activeTab === cat.id ? '1px solid #00f3ff' : '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: activeTab === cat.id ? '0 0 20px rgba(0, 243, 255, 0.4)' : 'none'
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.75rem'
          }}
        >
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="glass-card"
                style={{ padding: '1.5rem' }}
              >
                {/* Skill Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ fontSize: '1.75rem', color: skill.color || '#00f3ff' }}>
                      {getIcon(skill.icon)}
                    </div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>{skill.name}</h4>
                  </div>
                  <span style={{ fontFamily: 'Fira Code, monospace', fontSize: '0.9rem', color: skill.color || '#00f3ff', fontWeight: 600 }}>
                    {skill.level}%
                  </span>
                </div>

                {/* Animated Glowing Skill Bar */}
                <div
                  style={{
                    width: '100%',
                    height: 8,
                    borderRadius: 4,
                    background: 'rgba(255, 255, 255, 0.08)',
                    overflow: 'hidden',
                    position: 'relative'
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      borderRadius: 4,
                      background: `linear-gradient(90deg, ${skill.color || '#00f3ff'}, #a855f7)`,
                      boxShadow: `0 0 12px ${skill.color || '#00f3ff'}`
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
