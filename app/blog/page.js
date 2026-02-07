import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BlogCard from '../../components/BlogCard';
import styles from './page.module.css';

export const metadata = {
    title: 'Blog | GrowthPulse Marketing',
    description: 'Insights, tips, and strategies on digital marketing, SEO, social media, and more from the GrowthPulse team.',
}

const blogPosts = [
    {
        icon: '🔍',
        title: 'The Ultimate Guide to SEO in 2024: What Actually Works',
        excerpt: 'Search engine optimization is constantly evolving. Discover the proven strategies that are driving results this year and how to implement them for your business.',
        category: 'SEO',
        date: 'Feb 5, 2024',
        readTime: '8 min read',
    },
    {
        icon: '📱',
        title: 'How to Build a Social Media Strategy That Converts',
        excerpt: 'Learn how to create a cohesive social media presence that not only builds brand awareness but also drives meaningful conversions for your business.',
        category: 'Social Media',
        date: 'Feb 3, 2024',
        readTime: '6 min read',
    },
    {
        icon: '📈',
        title: 'PPC Advertising: Maximizing ROI with Smart Bidding',
        excerpt: 'Discover how AI-powered smart bidding strategies can help you get more out of your pay-per-click advertising budget while reducing manual optimization.',
        category: 'PPC',
        date: 'Jan 28, 2024',
        readTime: '7 min read',
    },
    {
        icon: '✍️',
        title: 'Content Marketing Trends That Will Dominate This Year',
        excerpt: 'From AI-assisted content creation to interactive experiences, explore the content marketing trends that are shaping how brands connect with audiences.',
        category: 'Content',
        date: 'Jan 22, 2024',
        readTime: '5 min read',
    },
    {
        icon: '📧',
        title: 'Email Marketing Automation: A Step-by-Step Guide',
        excerpt: 'Learn how to set up powerful email automation workflows that nurture leads, retain customers, and drive revenue on autopilot.',
        category: 'Email',
        date: 'Jan 18, 2024',
        readTime: '10 min read',
    },
    {
        icon: '📊',
        title: 'Understanding Marketing Analytics: Metrics That Matter',
        excerpt: 'Cut through the noise and focus on the key performance indicators that truly reflect your marketing success and business growth.',
        category: 'Analytics',
        date: 'Jan 12, 2024',
        readTime: '6 min read',
    },
];

export default function Blog() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>
                            Marketing <span className={styles.gradient}>Insights</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Tips, strategies, and expert advice to help you grow your business online
                        </p>
                    </div>
                </section>

                <section className={styles.posts}>
                    <div className={styles.container}>
                        <div className={styles.grid}>
                            {blogPosts.map((post, index) => (
                                <BlogCard key={index} post={post} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
