import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { testimonialsData } from '../../data/testimonials';

import 'swiper/css';
import 'swiper/css/pagination';
import '../../styles/global.scss';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">RECOMMENDATIONS & REVIEWS</span>
          <h2 className="section-title">What Mentors & Peers Say</h2>
          <p className="section-description">
            Feedback and endorsements regarding technical leadership, academic excellence, and project achievements.
          </p>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 }
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          style={{ paddingBottom: '3.5rem' }}
        >
          {testimonialsData.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="glass-card" style={{ padding: '2.25rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
                {item.isPlaceholder && (
                  <div style={{ alignSelf: 'flex-start', background: 'rgba(236, 72, 153, 0.15)', color: '#ec4899', fontSize: '0.72rem', padding: '2px 8px', borderRadius: 4, marginBottom: '0.75rem', textTransform: 'uppercase', fontFamily: 'Fira Code' }}>
                    Sample Endorsement Placeholder
                  </div>
                )}
                <FaQuoteLeft style={{ color: '#00f3ff', fontSize: '2rem', marginBottom: '1rem', opacity: 0.8 }} />
                <p style={{ color: '#d1d5db', fontSize: '1rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.5rem', flexGrow: 1 }}>
                  "{item.text}"
                </p>
                <div style={{ display: 'flex', gap: '4px', color: '#f59e0b', marginBottom: '1.25rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: '2px solid #00f3ff' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{item.name}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#00f3ff' }}>{item.role}</p>
                    <p style={{ fontSize: '0.78rem', color: '#9ca3af' }}>{item.company}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
