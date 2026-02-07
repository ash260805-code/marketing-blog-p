import styles from './About.module.css';

const achievements = [
    { number: '10+', label: 'Years Experience' },
    { number: '500+', label: 'Happy Clients' },
    { number: '2000+', label: 'Campaigns Launched' },
    { number: '98%', label: 'Client Retention' },
];

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.content}>
                        <span className={styles.badge}>About Us</span>
                        <h2 className={styles.title}>
                            We're Not Just an Agency,
                            <span className={styles.gradient}> We're Your Growth Partner</span>
                        </h2>
                        <p className={styles.description}>
                            Founded in 2014, GrowthPulse has helped hundreds of businesses transform their
                            digital presence. Our team of experts combines creativity with data-driven
                            strategies to deliver campaigns that don't just look good—they perform.
                        </p>
                        <p className={styles.description}>
                            We believe in transparency, results, and building long-term partnerships.
                            Every strategy we create is tailored to your unique goals and backed by
                            measurable outcomes.
                        </p>

                        <div className={styles.features}>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Results-Driven Approach</span>
                            </div>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Dedicated Account Manager</span>
                            </div>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>Transparent Reporting</span>
                            </div>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>✓</span>
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.statsGrid}>
                        {achievements.map((item, index) => (
                            <div key={index} className={styles.statCard}>
                                <span className={styles.statNumber}>{item.number}</span>
                                <span className={styles.statLabel}>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
