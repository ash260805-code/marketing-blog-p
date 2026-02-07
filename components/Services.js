import styles from './Services.module.css';

const services = [
    {
        icon: '🔍',
        title: 'SEO Optimization',
        description: 'Dominate search rankings with our data-driven SEO strategies that drive organic traffic and qualified leads.',
    },
    {
        icon: '📈',
        title: 'PPC Advertising',
        description: 'Maximize ROI with targeted paid campaigns across Google, Meta, and LinkedIn that convert clicks into customers.',
    },
    {
        icon: '📱',
        title: 'Social Media',
        description: 'Build a powerful brand presence with engaging content and community management across all platforms.',
    },
    {
        icon: '✍️',
        title: 'Content Marketing',
        description: 'Tell your story with compelling content that educates, engages, and converts your target audience.',
    },
    {
        icon: '📧',
        title: 'Email Marketing',
        description: 'Nurture leads and drive conversions with personalized email campaigns that deliver the right message at the right time.',
    },
    {
        icon: '📊',
        title: 'Analytics & Insights',
        description: 'Make data-driven decisions with comprehensive analytics, reporting, and actionable insights.',
    },
];

export default function Services() {
    return (
        <section id="services" className={styles.services}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        Our <span className={styles.gradient}>Services</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Comprehensive digital marketing solutions tailored to your business goals
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{service.icon}</span>
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                            <a href="#contact" className={styles.cardLink}>
                                Learn more <span>→</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
