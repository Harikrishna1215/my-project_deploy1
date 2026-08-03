import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { codingProfilesData } from '../../data/profiles';
import { getIcon } from '../../utils/iconHelper';
import '../../styles/global.scss';

export default function CodingProfilesSection() {
  return (
    <section id="profiles" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">COMPETITIVE PROGRAMMING & NETWORK</span>
          <h2 className="section-title">Coding Profiles & Socials</h2>
          <p className="section-description">
            Live metrics across LeetCode, GitHub, HackerRank, CodeChef, GeeksforGeeks, and professional networks.
          </p>
        </div>

        {/* Profiles Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {codingProfilesData.map((profile, idx) => (
            <motion.div
              key={profile.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card"
              style={{ padding: '1.75rem' }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      color: profile.color
                    }}
                  >
                    {getIcon(profile.icon)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>{profile.name}</h3>
                    <div style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'Fira Code, monospace' }}>{profile.username}</div>
                  </div>
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: '#00f3ff',
                    fontSize: '0.9rem',
                    padding: '0.35rem',
                    borderRadius: '50%',
                    background: 'rgba(0, 243, 255, 0.1)'
                  }}
                >
                  <FaExternalLinkAlt />
                </a>
              </div>

              {/* Metrics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '12px' }}>
                {profile.metrics.map((m, mIdx) => (
                  <div key={mIdx}>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: profile.color }}>{m.value}</div>
                    <div style={{ fontSize: '0.7rem', color: '#9ca3af', textTransform: 'uppercase' }}>{m.label}</div>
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
