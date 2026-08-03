import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaGithub, FaExternalLinkAlt, FaSearch, FaTimes, FaCodeBranch, FaTrophy, FaLightbulb, FaPlay } from 'react-icons/fa';
import { projectsData, projectCategories } from '../../data/projects';
import '../../styles/global.scss';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredVideo, setHoveredVideo] = useState(null);

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">PORTFOLIO OF INNOVATIONS</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            Showcasing real-world computer vision surveillance systems, full-stack Django platforms, OpenCV image isolation engines, and desktop applications.
          </p>
        </div>

        {/* Filter Bar & Search Input Controls */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            alignItems: 'center',
            marginBottom: '3.5rem'
          }}
        >
          {/* Search Box */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 450
            }}
          >
            <FaSearch style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#00f3ff' }} />
            <input
              type="text"
              placeholder="Search projects by tech (Python, React, ESP32, Django)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.8rem',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(0, 243, 255, 0.25)',
                color: '#fff',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', cursor: 'pointer' }}
              >
                <FaTimes />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.55rem 1.25rem',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: selectedCategory === cat ? '#00f3ff' : 'rgba(255, 255, 255, 0.04)',
                  color: selectedCategory === cat ? '#000' : '#9ca3af',
                  border: selectedCategory === cat ? '1px solid #00f3ff' : '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '2rem'
          }}
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000}>
                  <div
                    className="glass-card"
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: 0,
                      borderRadius: '20px'
                    }}
                    onMouseEnter={() => setHoveredVideo(project.id)}
                    onMouseLeave={() => setHoveredVideo(null)}
                  >
                    {/* Media Preview (Image / Hover Video) */}
                    <div style={{ position: 'relative', height: 210, overflow: 'hidden', borderTopLeftRadius: '20px', borderTopRightRadius: '20px' }}>
                      {hoveredVideo === project.id && project.video ? (
                        <video
                          src={project.video}
                          autoPlay
                          loop
                          muted
                          playsInline
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      )}
                      <div
                        style={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          background: 'rgba(0, 0, 0, 0.75)',
                          backdropFilter: 'blur(8px)',
                          padding: '0.35rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          color: '#00f3ff',
                          fontFamily: 'Fira Code, monospace',
                          border: '1px solid rgba(0, 243, 255, 0.3)'
                        }}
                      >
                        {project.category}
                      </div>
                    </div>

                    {/* Content Body */}
                    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.35rem' }}>{project.title}</h3>
                      <p style={{ color: '#00f3ff', fontSize: '0.85rem', marginBottom: '0.85rem', fontWeight: 500 }}>{project.subtitle}</p>
                      <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem', flexGrow: 1 }}>
                        {project.description}
                      </p>

                      {/* Tech Stack Badges */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                        {project.techStack.map((tech) => (
                          <span key={tech} className="tech-tag">{tech}</span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="neon-button"
                          style={{ padding: '0.5rem 1rem', fontSize: '0.82rem', width: '100%', justifyContent: 'center' }}
                        >
                          <FaCodeBranch /> Case Study
                        </button>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff'
                          }}
                        >
                          <FaGithub size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Project Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 10000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                background: 'rgba(0, 0, 0, 0.8)',
                backdropFilter: 'blur(10px)'
              }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3 }}
                className="glass-modal"
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%',
                  maxWidth: 800,
                  maxHeight: '90vh',
                  overflowY: 'auto',
                  padding: '2rem'
                }}
              >
                {/* Modal Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ color: '#00f3ff', fontFamily: 'Fira Code, monospace', fontSize: '0.85rem' }}>
                      {selectedProject.category}
                    </span>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem' }}>{selectedProject.title}</h2>
                    <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>{selectedProject.subtitle}</p>
                  </div>
                  <button onClick={() => setSelectedProject(null)} style={{ color: '#9ca3af', fontSize: '1.2rem', cursor: 'pointer' }}>
                    <FaTimes />
                  </button>
                </div>

                {/* Key Features */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaLightbulb style={{ color: '#00f3ff' }} /> Key Features & Capabilities
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} style={{ color: '#d1d5db', fontSize: '0.92rem', paddingLeft: '1.25rem', position: 'relative' }}>
                        <span style={{ position: 'absolute', left: 0, color: '#00f3ff' }}>•</span> {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* System Architecture */}
                {selectedProject.architecture && (
                  <div style={{ marginBottom: '1.5rem', background: 'rgba(0, 243, 255, 0.05)', padding: '1rem', borderRadius: '12px', borderLeft: '3px solid #00f3ff' }}>
                    <h4 style={{ color: '#00f3ff', fontSize: '1rem', marginBottom: '0.4rem', fontFamily: 'Fira Code, monospace' }}>
                      System Architecture
                    </h4>
                    <p style={{ color: '#9ca3af', fontSize: '0.88rem', lineHeight: 1.6 }}>{selectedProject.architecture}</p>
                  </div>
                )}

                {/* Challenges & Achievements */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                  {selectedProject.challenges && (
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
                      <h5 style={{ color: '#ec4899', fontSize: '0.95rem', marginBottom: '0.35rem' }}>Technical Challenges</h5>
                      <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>{selectedProject.challenges}</p>
                    </div>
                  )}
                  {selectedProject.achievements && (
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
                      <h5 style={{ color: '#10b981', fontSize: '0.95rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <FaTrophy /> Measured Results
                      </h5>
                      <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>{selectedProject.achievements}</p>
                    </div>
                  )}
                </div>

                {/* Footer Link Buttons */}
                <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="neon-button"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
                  >
                    <FaGithub /> View Source on GitHub
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
