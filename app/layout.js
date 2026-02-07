import './globals.css'

export const metadata = {
    title: 'GrowthPulse Marketing | Digital Marketing Agency',
    description: 'Transform your business with data-driven digital marketing strategies. SEO, PPC, Social Media, and Content Marketing solutions that deliver results.',
    keywords: 'digital marketing, SEO, PPC, social media marketing, content marketing, online marketing agency',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
