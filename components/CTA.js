import styles from './CTA.module.css';

export default function CTA() {
    return (
        <section id="contact" className={styles.cta}>
            <div className={styles.background}>
                <div className={styles.orb1}></div>
                <div className={styles.orb2}></div>
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.title}>
                        Ready to Accelerate Your Growth?
                    </h2>
                    <p className={styles.subtitle}>
                        Let's discuss how we can help you achieve your marketing goals.
                        Get a free consultation and custom strategy tailored to your business.
                    </p>

                    <form className={styles.form}>
                        <div className={styles.inputGroup}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className={styles.input}
                                aria-label="Email address"
                            />
                            <button type="submit" className={styles.button}>
                                Get Free Consultation
                                <span className={styles.arrow}>→</span>
                            </button>
                        </div>
                        <p className={styles.disclaimer}>
                            🔒 No spam. Unsubscribe anytime. We respect your privacy.
                        </p>
                    </form>

                    <div className={styles.trust}>
                        <span className={styles.trustLabel}>Trusted by companies like:</span>
                        <div className={styles.logos}>
                            <span className={styles.logo}>TechCorp</span>
                            <span className={styles.logo}>StartupX</span>
                            <span className={styles.logo}>GrowthCo</span>
                            <span className={styles.logo}>ScaleLabs</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
