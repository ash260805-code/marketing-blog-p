import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.backgroundEffects}>
                <div className={styles.gradientOrb1}></div>
                <div className={styles.gradientOrb2}></div>
                <div className={styles.grid}></div>
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.badge}>
                        <span className={styles.badgeIcon}>🚀</span>
                        <span>Trusted by 500+ Companies</span>
                    </div>

                    <h1 className={styles.title}>
                        Scale Your Business with
                        <span className={styles.gradient}> Data-Driven Marketing</span>
                    </h1>

                    <p className={styles.subtitle}>
                        Transform your digital presence with our proven strategies. We combine creativity
                        with analytics to deliver campaigns that drive real growth and measurable ROI.
                    </p>

                    <div className={styles.actions}>
                        <Link href="#contact" className={styles.btnPrimary}>
                            Start Your Journey
                            <span className={styles.arrow}>→</span>
                        </Link>
                        <Link href="#services" className={styles.btnSecondary}>
                            Explore Services
                        </Link>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.statNumber}>500+</span>
                            <span className={styles.statLabel}>Clients Worldwide</span>
                        </div>
                        <div className={styles.statDivider}></div>
                        <div className={styles.stat}>
                            <span className={styles.statNumber}>150%</span>
                            <span className={styles.statLabel}>Avg. ROI Increase</span>
                        </div>
                        <div className={styles.statDivider}></div>
                        <div className={styles.stat}>
                            <span className={styles.statNumber}>$50M+</span>
                            <span className={styles.statLabel}>Revenue Generated</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
