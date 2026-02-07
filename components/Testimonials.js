'use client';

import { useState } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'CEO, TechStart Inc.',
        content: 'GrowthPulse transformed our digital presence completely. Our organic traffic increased by 300% in just 6 months. Their team is incredibly responsive and truly understands our business goals.',
        avatar: '👩‍💼',
    },
    {
        name: 'Michael Chen',
        role: 'Marketing Director, E-Commerce Pro',
        content: 'The PPC campaigns they created for us delivered a 5x return on ad spend. Their data-driven approach and transparent reporting make it easy to see exactly where every dollar goes.',
        avatar: '👨‍💻',
    },
    {
        name: 'Emily Rodriguez',
        role: 'Founder, GreenLife Co.',
        content: 'Working with GrowthPulse has been a game-changer. Our social media following grew from 5K to 150K, and more importantly, our engagement rates are through the roof!',
        avatar: '👩‍🔬',
    },
    {
        name: 'David Park',
        role: 'COO, SaaS Solutions',
        content: 'Their content marketing strategy helped position us as thought leaders in our industry. The quality of leads we receive now is significantly higher than before.',
        avatar: '👨‍💼',
    },
];

export default function Testimonials() {
    const [active, setActive] = useState(0);

    return (
        <section className={styles.testimonials}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        What Our <span className={styles.gradient}>Clients Say</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Don't just take our word for it—hear from the businesses we've helped grow
                    </p>
                </div>

                <div className={styles.grid}>
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className={`${styles.card} ${index === active ? styles.active : ''}`}
                            onMouseEnter={() => setActive(index)}
                        >
                            <div className={styles.quote}>"</div>
                            <p className={styles.content}>{item.content}</p>
                            <div className={styles.author}>
                                <div className={styles.avatar}>{item.avatar}</div>
                                <div className={styles.authorInfo}>
                                    <span className={styles.name}>{item.name}</span>
                                    <span className={styles.role}>{item.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
