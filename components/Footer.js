import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand */}
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <span className={styles.logoIcon}>⚡</span>
                            <span className={styles.logoText}>GrowthPulse</span>
                        </Link>
                        <p className={styles.tagline}>
                            Transforming businesses with data-driven digital marketing strategies that deliver measurable results.
                        </p>
                        <div className={styles.social}>
                            <a href="#" aria-label="Twitter" className={styles.socialLink}>𝕏</a>
                            <a href="#" aria-label="LinkedIn" className={styles.socialLink}>in</a>
                            <a href="#" aria-label="Instagram" className={styles.socialLink}>📷</a>
                            <a href="#" aria-label="Facebook" className={styles.socialLink}>f</a>
                        </div>
                    </div>

                    {/* Services */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Services</h4>
                        <ul className={styles.links}>
                            <li><Link href="#services">SEO Optimization</Link></li>
                            <li><Link href="#services">PPC Advertising</Link></li>
                            <li><Link href="#services">Social Media</Link></li>
                            <li><Link href="#services">Content Marketing</Link></li>
                            <li><Link href="#services">Email Marketing</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Company</h4>
                        <ul className={styles.links}>
                            <li><Link href="#about">About Us</Link></li>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="#">Careers</Link></li>
                            <li><Link href="#">Case Studies</Link></li>
                            <li><Link href="#contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Get In Touch</h4>
                        <ul className={styles.contactInfo}>
                            <li>📧 hello@growthpulse.com</li>
                            <li>📞 +1 (555) 123-4567</li>
                            <li>📍 123 Marketing Ave, Suite 100<br />San Francisco, CA 94102</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; 2024 GrowthPulse Marketing. All rights reserved.</p>
                    <div className={styles.legal}>
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
