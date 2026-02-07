import Link from 'next/link';
import styles from './BlogCard.module.css';

export default function BlogCard({ post }) {
    return (
        <article className={styles.card}>
            <div className={styles.imageWrapper}>
                <div className={styles.imagePlaceholder}>
                    <span className={styles.icon}>{post.icon}</span>
                </div>
                <span className={styles.category}>{post.category}</span>
            </div>

            <div className={styles.content}>
                <div className={styles.meta}>
                    <span className={styles.date}>{post.date}</span>
                    <span className={styles.dot}>•</span>
                    <span className={styles.readTime}>{post.readTime}</span>
                </div>

                <h3 className={styles.title}>
                    <Link href="#">{post.title}</Link>
                </h3>

                <p className={styles.excerpt}>{post.excerpt}</p>

                <Link href="#" className={styles.readMore}>
                    Read Article <span>→</span>
                </Link>
            </div>
        </article>
    );
}
