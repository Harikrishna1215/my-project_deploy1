import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { servicesData } from '../../data/services';
import { getIcon } from '../../utils/iconHelper';
import '../../styles/global.scss';

export default function ServicesSection() {
  return (
    <section id="services" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">CAPABILITIES & OFFERINGS</span>
          <h2 className="section-title">Engineering Services</h2>
          <p className="section-description">
            Tailored software solutions spanning modern React frontend applications, Python Django backends, AI computer vision systems, and ESP32 hardware integrations.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}
        >
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  width: 55,
                  height: 55,
                  borderRadius: '16px',
                  background: 'rgba(0, 243, 255, 0.12)',
                  border: '1px solid rgba(0, 243, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  color: '#00f3ff',
                  marginBottom: '1.25rem'
                }}
              >
                {getIcon(service.icon)}
              </div>

              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.75rem' }}>{service.title}</h3>
              <p style={{ color: '#9ca3af', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {service.description}
              </p>

              {/* Deliverables List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                {service.deliverables.map((item, dIdx) => (
                  <div key={dIdx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.88rem', color: '#d1d5db' }}>
                    <FaCheckCircle style={{ color: '#00f3ff', fontSize: '0.85rem' }} />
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
