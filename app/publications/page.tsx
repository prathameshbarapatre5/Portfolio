"use client";

import React, { useState } from 'react'
import { PUBLICATIONS, TALKS } from '@/lib/siteData'

type VenueFilter = 'all' | 'IAC' | 'SpaceOps'

export default function PublicationsPage() {
    const [venue, setVenue] = useState<VenueFilter>('all')
    const [copiedKey, setCopiedKey] = useState<string | null>(null)

    const items = venue === 'all'
        ? PUBLICATIONS
        : PUBLICATIONS.filter((p) => p.group === venue)

    const iacCount = PUBLICATIONS.filter((p) => p.group === 'IAC').length
    const spaceOpsCount = PUBLICATIONS.filter((p) => p.group === 'SpaceOps').length

    const copyBib = (p: (typeof PUBLICATIONS)[number]) => {
        const bib = `@inproceedings{${p.key},\n  title={${p.title}},\n  author={Barapatre, Prathmesh},\n  booktitle={${p.venue}},\n  year={${p.year}}\n}`
        navigator.clipboard?.writeText(bib).catch(() => {})
        setCopiedKey(p.key)
        setTimeout(() => setCopiedKey(null), 1800)
    }

    return (
        <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 rule-b pb-6">
                <div className="space-y-2">
                    <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                        /publications · Research Record
                    </div>
                    <h1 className="f-display font-bold text-4xl sm:text-5xl text-[var(--foreground)]">
                        Publications & Talks
                    </h1>
                </div>

                <div className="flex items-center gap-5 f-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                    <button
                        onClick={() => setVenue('all')}
                        className={`u-tab ${venue === 'all' ? 'is-active' : ''}`}
                    >
                        All ({PUBLICATIONS.length})
                    </button>
                    <button
                        onClick={() => setVenue('IAC')}
                        className={`u-tab ${venue === 'IAC' ? 'is-active' : ''}`}
                    >
                        IAC ({iacCount})
                    </button>
                    <button
                        onClick={() => setVenue('SpaceOps')}
                        className={`u-tab ${venue === 'SpaceOps' ? 'is-active' : ''}`}
                    >
                        SpaceOps ({spaceOpsCount})
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6 pb-2">
                <div className="rule-t pt-4">
                    <div className="f-display font-bold text-3xl sm:text-4xl tabular text-[var(--foreground)]">0{PUBLICATIONS.length}</div>
                    <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">Conference Papers</div>
                </div>
                <div className="rule-t pt-4">
                    <div className="f-display font-bold text-3xl sm:text-4xl tabular text-[var(--foreground)]">0{TALKS.length}</div>
                    <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">Recorded Talks</div>
                </div>
                <div className="rule-t pt-4">
                    <div className="f-display font-bold text-3xl sm:text-4xl tabular text-[var(--foreground)]">04</div>
                    <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">Premier Venues</div>
                </div>
            </div>

            <div className="divide-y divide-[var(--border)] rule-b">
                {items.map((pub) => (
                    <details key={pub.key} className="group py-5 px-2 hover:bg-[var(--card)]/70 transition-colors">
                        <summary className="list-none cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
                            <div className="sm:col-span-2 f-mono text-xs text-[var(--muted-foreground)] tabular">
                                {pub.year} · {pub.venue}
                            </div>
                            <div className="sm:col-span-8 f-display font-semibold text-lg leading-snug text-[var(--foreground)] group-hover:text-[var(--link)] transition-colors">
                                {pub.title}
                            </div>
                            <div
                                className="sm:col-span-2 flex sm:justify-end gap-4 f-mono text-xs uppercase shrink-0"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={() => copyBib(pub)}
                                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                                >
                                    {copiedKey === pub.key ? 'Copied' : 'Bib'}
                                </button>
                                <a
                                    href={pub.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold text-[var(--foreground)] hover:text-[var(--link)] transition-colors"
                                >
                                    PDF ↗
                                </a>
                            </div>
                        </summary>
                        <p className="sm:pl-[16.66%] pt-3 mt-3 rule-t text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                            {pub.abstract}
                        </p>
                    </details>
                ))}
            </div>

            <div className="space-y-5 pt-4">
                <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    Recorded Talks & Presentations
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TALKS.map((talk) => (
                        <a
                            key={talk.link}
                            href={talk.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rule bg-[var(--card)] p-7 flex flex-col justify-between gap-6 hover:border-[var(--foreground)] transition-colors"
                        >
                            <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] flex justify-between">
                                <span>{talk.meta}</span>
                                <span>YouTube ↗</span>
                            </div>
                            <div className="space-y-2">
                                <h2 className="f-display font-bold text-2xl leading-snug text-[var(--foreground)] group-hover:text-[var(--link)] transition-colors">
                                    {talk.title}
                                </h2>
                                <p className="text-sm text-[var(--muted-foreground)]">
                                    {talk.description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </main>
    )
}
