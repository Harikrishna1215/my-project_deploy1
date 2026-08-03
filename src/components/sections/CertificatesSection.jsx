import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaTimes, FaCheck } from 'react-icons/fa';
import { certificatesData } from '../../data/certificates';
import '../../styles/global.scss';

export default function CertificatesSection() {
  const [activeModalCert, setActiveModalCert] = useState(null);

  return (
    <section id="certificates" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">VERIFIED CREDENTIALS</span>
          <h2 className="section-title">Certifications & Training</h2>
          <p className="section-description">
            Professional certifications in Full Stack Python Development, Google Cloud Generative AI, and core programming.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}
        >
          {certificatesData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: 0, borderRadius: '20px', display: 'flex', flexDirection: 'column' }}
            >
              {/* Image Header */}
              <div style={{ height: 180, position: 'relative', overflow: 'hidden', borderTopLeftRadius: '20px', borderTopRightRadius: '20px' }}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(7, 9, 14, 0.95) 100%)' }} />
                <div
                  style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    padding: '0.35rem 0.75rem',
                    borderRadius: '9999px',
                    background: 'rgba(0, 243, 255, 0.15)',
                    border: '1px solid rgba(0, 243, 255, 0.3)',
                    color: '#00f3ff',
                    fontSize: '0.75rem',
                    fontFamily: 'Fira Code, monospace',
                    fontWeight: 600
                  }}
                >
                  {cert.issuer}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.35rem' }}>{cert.title}</h3>
                <div style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1rem', fontFamily: 'Fira Code, monospace' }}>
                  Issued: {cert.date} • ID: {cert.credentialId}
                </div>

                {/* Skills tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem', marginTop: 'auto' }}>
                  {cert.skills.map((skill) => (
                    <span key={skill} className="tech-tag">{skill}</span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveModalCert(cert)}
                  className="neon-button"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.82rem', width: '100%', justifyContent: 'center' }}
                >
                  <FaCertificate /> Preview Credential
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Preview */}
        <AnimatePresence>
          {activeModalCert && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 10000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                background: 'rgba(0,0,0,0.85)',
                backdropFilter: 'blur(8px)'
              }}
              onClick={() => setActiveModalCert(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-modal"
                onClick={(e) => e.stopPropagation()}
                style={{ width: '100%', maxWidth: 650, padding: '2rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.4rem', color: '#00f3ff' }}>{activeModalCert.title}</h3>
                  <button onClick={() => setActiveModalCert(null)} style={{ color: '#9ca3af', cursor: 'pointer' }}>
                    <FaTimes />
                  </button>
                </div>
                <img
                  src={activeModalCert.image}
                  alt={activeModalCert.title}
                  style={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: '12px', marginBottom: '1.5rem' }}
                />
                <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '1rem' }}>
                  Issuer: <strong>{activeModalCert.issuer}</strong> ({activeModalCert.date})
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {activeModalCert.skills.map((s) => (
                    <span key={s} className="tech-tag">{s}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
