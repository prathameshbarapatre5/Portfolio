import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackgroundEffects from '@/components/BackgroundEffects'

const inter = Inter({ 
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
    title: 'Prathmesh Barapatre | Robotics Engineer',
    description: 'Robotics Engineer specializing in space exploration, autonomous systems, and cutting-edge technology.',
    icons: {
        icon: '/Portfolio/images/logo-photo.png',
        apple: '/Portfolio/images/logo-photo.png',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-dark text-light min-h-screen relative`}>
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-9HNF7KSW1E"
                    strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-9HNF7KSW1E');
                    `}
                </Script>
                <BackgroundEffects />
                <Navbar />
                <main className="relative z-10">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}
