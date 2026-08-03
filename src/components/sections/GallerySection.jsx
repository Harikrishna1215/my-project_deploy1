import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearchPlus, FaTimes } from 'react-icons/fa';
import { galleryData } from '../../data/gallery';
import '../../styles/global.scss';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">VISUAL SHOWCASE</span>
          <h2 className="section-title">Photo Gallery & Lab Work</h2>
          <p className="section-description">
            Behind the scenes of hardware setups, code architecture diagrams, and campus lab projects.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {galleryData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card"
              style={{ padding: 0, borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}
              onClick={() => setSelectedImage(item)}
            >
              <div style={{ position: 'relative', height: 220 }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.4)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1.25rem'
                  }}
                  className="gallery-overlay"
                >
                  <span style={{ color: '#00f3ff', fontSize: '0.75rem', fontFamily: 'Fira Code' }}>{item.category}</span>
                  <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700 }}>{item.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 10000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                background: 'rgba(0,0,0,0.9)',
                backdropFilter: 'blur(10px)'
              }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                style={{ maxWidth: 850, width: '100%', position: 'relative', textAlign: 'center' }}
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  style={{ position: 'absolute', top: -40, right: 0, color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                  <FaTimes />
                </button>
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  style={{ width: '100%', maxHeight: '75vh', objectFit: 'contain', borderRadius: '16px' }}
                />
                <h3 style={{ color: '#fff', marginTop: '1rem', fontSize: '1.4rem' }}>{selectedImage.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>{selectedImage.caption}</p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .glass-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
