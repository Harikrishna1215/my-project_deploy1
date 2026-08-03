import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';
import '../styles/global.scss';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center'
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card"
        style={{ maxWidth: 500, padding: '3rem 2rem' }}
      >
        <FaExclamationTriangle style={{ fontSize: '4rem', color: '#00f3ff', marginBottom: '1.5rem' }} />
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'Outfit' }}>404</h1>
        <h2 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
          The requested page route does not exist or has been relocated.
        </p>
        <Link to="/" className="neon-button" style={{ display: 'inline-flex' }}>
          <FaHome /> Return to Portfolio
        </Link>
      </motion.div>
    </div>
  );
}
