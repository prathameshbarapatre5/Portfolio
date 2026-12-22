"use client";

import Link from 'next/link'
import React, { useState } from 'react'
import { SITE } from '@/lib/siteData'

const Footer = () => {
    const [copied, setCopied] = useState(false)

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText(SITE.email).catch(() => {})
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
    }

    return (
        <footer className="rule-t bg-[var(--sidebar)] py-12 sm:py-16 relative z-10">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                            Correspondence
                        </div>
                        <button
                            onClick={handleCopyEmail}
                            className="f-display font-bold text-2xl sm:text-3xl text-[var(--foreground)] hover:text-[var(--link)] transition-colors text-left"
                        >
                            {copied ? 'Copied email address' : SITE.email}
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a
                            href={SITE.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2.5 bg-[var(--foreground)] text-[var(--background)] f-mono text-xs uppercase font-bold hover:opacity-85 transition-opacity"
                        >
                            Resume PDF ↗
                        </a>
                        <a
                            href={SITE.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rule f-mono text-xs uppercase font-semibold text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors"
                        >
                            GitHub ↗
                        </a>
                        <a
                            href={SITE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rule f-mono text-xs uppercase font-semibold text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors"
                        >
                            LinkedIn ↗
                        </a>
                    </div>
                </div>

                <div className="rule-t pt-5 flex flex-col sm:flex-row justify-between gap-3 f-mono text-xs text-[var(--muted-foreground)] uppercase tracking-wider">
                    <span>© {new Date().getFullYear()} {SITE.name}</span>
                    <div className="flex flex-wrap gap-5">
                        <Link href="/" className="hover:text-[var(--foreground)]">Home</Link>
                        <Link href="/projects" className="hover:text-[var(--foreground)]">Projects</Link>
                        <Link href="/designs" className="hover:text-[var(--foreground)]">Designs</Link>
                        <Link href="/publications" className="hover:text-[var(--foreground)]">Publications</Link>
                        <Link href="/articles" className="hover:text-[var(--foreground)]">Articles</Link>
                        <Link href="/about" className="hover:text-[var(--foreground)]">About</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
