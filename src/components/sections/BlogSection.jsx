import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaClock, FaBookOpen, FaTimes } from 'react-icons/fa';
import { blogsData } from '../../data/blogs';
import '../../styles/global.scss';

export default function BlogSection() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section id="blogs" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">ARTICLES & THOUGHTS</span>
          <h2 className="section-title">Technical Blog</h2>
          <p className="section-description">
            Articles on computer vision hardware integration, Django query optimization, and HSV image processing.
          </p>
        </div>

        {/* Blog Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}
        >
          {blogsData.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: 0, borderRadius: '20px', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: 190, overflow: 'hidden', borderTopLeftRadius: '20px', borderTopRightRadius: '20px' }}>
                <img
                  src={blog.image}
                  alt={blog.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#9ca3af', fontSize: '0.8rem', marginBottom: '0.75rem', fontFamily: 'Fira Code, monospace' }}>
                  <span>{blog.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><FaClock /> {blog.readTime}</span>
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.65rem' }}>{blog.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.25rem', flexGrow: 1 }}>
                  {blog.excerpt}
                </p>

                <button
                  onClick={() => setActiveArticle(blog)}
                  className="neon-button"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.82rem', width: '100%', justifyContent: 'center' }}
                >
                  <FaBookOpen /> Read Full Article
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Article Reader */}
        <AnimatePresence>
          {activeArticle && (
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
              onClick={() => setActiveArticle(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-modal"
                onClick={(e) => e.stopPropagation()}
                style={{ width: '100%', maxWidth: 750, maxHeight: '85vh', overflowY: 'auto', padding: '2rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.6rem', color: '#00f3ff' }}>{activeArticle.title}</h2>
                  <button onClick={() => setActiveArticle(null)} style={{ color: '#9ca3af', cursor: 'pointer' }}>
                    <FaTimes />
                  </button>
                </div>
                <div style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem', fontFamily: 'Fira Code' }}>
                  {activeArticle.date} • {activeArticle.readTime} • {activeArticle.category}
                </div>
                <div style={{ color: '#d1d5db', lineHeight: 1.8, fontSize: '0.98rem', whiteSpace: 'pre-line' }}>
                  {activeArticle.content}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
