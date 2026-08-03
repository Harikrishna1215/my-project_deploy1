export const blogsData = [
  {
    id: "esp32-face-tracking-guide",
    title: "Connecting Deep Learning Facial Embeddings with ESP32 Servos",
    excerpt: "A deep dive into building a real-time physical auto-tracking camera system using InsightFace, OpenCV, and low-latency microcontrollers.",
    date: "Jan 15, 2025",
    readTime: "6 min read",
    category: "AI & Embedded Systems",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
    tags: ["Python", "OpenCV", "ESP32", "Deep Learning"],
    content: `
# Connecting Deep Learning Facial Embeddings with ESP32 Servos

Real-time physical camera auto-tracking requires seamless coordination between computer vision algorithms running on host machines and micro-step actuation on hardware microcontrollers.

## Key Hardware & Software Architecture

1. **Host Video Stream**: Python OpenCV captures live frames from a high-resolution camera.
2. **InsightFace Inference**: Generates 512-dimensional feature vectors to identify faces regardless of ambient lighting angles.
3. **Delta Spatial Mapping**: Calculates X/Y pixel deltas between the frame centroid and the detected face bounding box.
4. **Serial / ESP32 Bridge**: Transmits PWM pulse width values to dual micro-servo motors to physically adjust pan and tilt.

By tuning the deadband zone and implementing low-pass velocity filtering, we eliminated motor jitter while keeping target tracking sub-50ms responsive.
    `
  },
  {
    id: "django-social-graph-optimization",
    title: "Optimizing Feed Queries in Django Social Networks",
    excerpt: "How I engineered sub-50ms dynamic newsfeed rendering in Luminary using Django QuerySet prefetching and indexing.",
    date: "Feb 02, 2025",
    readTime: "5 min read",
    category: "Full-Stack Engineering",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    tags: ["Django", "Python", "SQL", "Performance"],
    content: `
# Optimizing Feed Queries in Django Social Networks

When building 'Luminary', generating newsfeeds for users following hundreds of creators quickly hit the classic N+1 database query problem.

## Performance Strategies

- **Prefetching Relations**: Utilizing \`select_related\` for foreign key user profiles and \`prefetch_related\` for post comments.
- **Composite Indexing**: Adding DB indexes on \`(author_id, created_at DESC)\`.
- **AJAX Dynamic Infinite Scroll**: Decoupling feed loads so initial page load renders under 40 milliseconds.
    `
  },
  {
    id: "hsv-color-isolation-deep-dive",
    title: "Why HSV Outperforms RGB for Real-Time Color Segmentation",
    excerpt: "Understanding hue, saturation, and value color space transformations for robust computer vision pipelines under shadows.",
    date: "Feb 20, 2025",
    readTime: "4 min read",
    category: "Computer Vision",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    tags: ["OpenCV", "Python", "Image Processing"],
    content: `
# Why HSV Outperforms RGB for Real-Time Color Segmentation

In RGB space, light intensity variations change all three R, G, and B channels simultaneously, making fixed thresholding fragile.

Transforming to HSV decouples color chrominance (Hue) from lighting intensity (Value). This allows robust contour detection even under harsh shadows.
    `
  }
];
