"use client";

import Link from 'next/link'
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { SITE } from '@/lib/siteData'

const NAV_ITEMS = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/designs', label: 'Designs' },
    { href: '/publications', label: 'Publications' },
    { href: '/articles', label: 'Articles' },
    { href: '/about', label: 'About' },
]

function isRouteActive(pathname: string, href: string): boolean {
    const clean = pathname.replace(/\/+$/, '') || '/'
    if (href === '/') return clean === '/'
    return clean === href || clean.startsWith(`${href}/`)
}

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname() || '/'

    return (
        <header className="sticky top-0 z-40 nav-glass rule-b">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setIsOpen(false)}>
                    <span className="w-2 h-2 bg-[var(--foreground)] inline-block" />
                    <span className="f-display font-bold text-sm sm:text-base tracking-tight text-[var(--foreground)]">
                        {SITE.shortName}
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 f-mono text-xs uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    {NAV_ITEMS.map((item) => {
                        const active = isRouteActive(pathname, item.href)
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-link hover:text-[var(--foreground)] ${active ? 'is-active' : ''}`}
                            >
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="flex items-center gap-3 shrink-0">
                    <a
                        href={SITE.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="f-mono text-xs uppercase font-semibold border-b border-[var(--foreground)] pb-0.5 text-[var(--foreground)] hover:opacity-70 transition-opacity"
                    >
                        Resume ↗
                    </a>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-1.5 rule text-[var(--foreground)]"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <nav className="md:hidden rule-t bg-[var(--background)] px-5 py-4 flex flex-wrap gap-x-5 gap-y-3 f-mono text-xs uppercase">
                    {NAV_ITEMS.map((item) => {
                        const active = isRouteActive(pathname, item.href)
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={active ? 'text-[var(--foreground)] font-bold' : 'text-[var(--muted-foreground)]'}
                            >
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>
            )}
        </header>
    )
}

export default Navbar
