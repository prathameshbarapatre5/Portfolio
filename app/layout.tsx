import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackgroundEffects from '@/components/BackgroundEffects'
import { assetPath } from '@/lib/assetPath'

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-display',
})

const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-mono',
})

export const metadata: Metadata = {
    title: 'Prathmesh Barapatre | Robotics Engineer',
    description: 'MS Robotics Engineering at Northeastern University and ISU SSP alumnus. Building navigation, perception, reinforcement learning, and mechanical systems for terrestrial and extraterrestrial environments.',
    icons: {
        icon: assetPath('/images/logo-photo.png'),
        apple: assetPath('/images/logo-photo.png'),
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
            <body className="font-sans bg-[var(--background)] text-[var(--foreground)] min-h-screen flex flex-col relative">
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
                <div className="relative z-10 flex-1">
                    {children}
                </div>
                <Footer />
            </body>
        </html>
    )
}
