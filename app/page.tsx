"use client";

import React, { useState } from 'react'
import Link from 'next/link'
import AsciiHandsCanvas from '@/components/AsciiHandsCanvas'
import { PROJECTS, SITE } from '@/lib/siteData'

export default function Home() {
    const [copied, setCopied] = useState(false)

    const copyEmail = () => {
        navigator.clipboard?.writeText(SITE.email).catch(() => {})
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
    }

    return (
        <main>
            <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-6 space-y-6">
                        <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--link)] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span>SWE · Hardware · CAD</span>
                            <span className="text-[var(--muted-foreground)]">/</span>
                            <a
                                href={SITE.nss30Url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 hover:opacity-80"
                            >
                                NSS 30 Under 30 (’26)
                            </a>
                        </div>

                        <h1 className="f-display font-bold text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.03] text-[var(--foreground)]">
                            From Earth to orbit.{' '}
                            <span className="text-[var(--primary)]">Building robots for what’s next.</span>
                        </h1>

                        <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed max-w-lg">
                            MS Robotics Engineering at{' '}
                            <strong className="text-[var(--foreground)] font-semibold">Northeastern University</strong>{' '}
                            and <strong className="text-[var(--foreground)] font-semibold">ISU SSP ’24</strong>{' '}
                            alumnus (Rice / NASA JSC). Building navigation, perception, reinforcement learning, and mechanical systems for both terrestrial and extraterrestrial environments, from Earth applications to lunar, Martian, and orbital missions.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            <Link
                                href="/projects"
                                className="px-6 py-3 bg-[var(--foreground)] text-[var(--background)] f-mono text-xs uppercase font-bold tracking-wider hover:opacity-85 transition-opacity"
                            >
                                Explore Projects →
                            </Link>
                            <Link
                                href="/about"
                                className="px-5 py-3 rule f-mono text-xs uppercase font-semibold text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors"
                            >
                                Full Dossier
                            </Link>
                            <button
                                onClick={copyEmail}
                                className="f-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)] hover:text-[var(--foreground)] px-2 transition-colors"
                            >
                                {copied ? 'Copied!' : 'Copy Email'}
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-6 flex items-center justify-center">
                        <AsciiHandsCanvas />
                    </div>
                </div>

                {/* Figures Ledger */}
                <div className="mt-14 pt-8 rule-t grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                    <div>
                        <div className="f-display font-bold text-3xl sm:text-4xl tabular text-[var(--foreground)]">07</div>
                        <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">IAC & SpaceOps Papers</div>
                    </div>
                    <div>
                        <div className="f-display font-bold text-3xl sm:text-4xl tabular text-[var(--foreground)]">02</div>
                        <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">EV Builds (2018–20)</div>
                    </div>
                    <div>
                        <div className="f-display font-bold text-3xl sm:text-4xl tabular text-[var(--foreground)]">500+</div>
                        <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">Students Mentored</div>
                    </div>
                    <div>
                        <div className="f-display font-bold text-3xl sm:text-4xl text-[var(--foreground)]">SSP ’24</div>
                        <div className="f-mono text-xs uppercase text-[var(--muted-foreground)] mt-1">ISU · Rice / NASA JSC</div>
                    </div>
                </div>
            </section>

            {/* Featured Dispatches */}
            <section className="rule-t bg-[var(--sidebar)] py-16 sm:py-20">
                <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
                    <div className="flex flex-wrap items-end justify-between gap-4 rule-b pb-5">
                        <div>
                            <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                                Selected Dispatches
                            </div>
                            <h2 className="f-display font-bold text-3xl sm:text-4xl mt-1 text-[var(--foreground)]">
                                Featured Engineering Works
                            </h2>
                        </div>
                        <Link
                            href="/projects"
                            className="f-mono text-xs uppercase font-bold text-[var(--link)] hover:underline"
                        >
                            View All 8 Projects →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {PROJECTS.slice(0, 3).map((project) => (
                            <Link
                                key={project.slug}
                                href={`/projects/${project.slug}`}
                                className="dispatch-card rule-t pt-6 space-y-2.5 flex flex-col justify-between group"
                            >
                                <div className="space-y-2.5">
                                    <div className="flex items-baseline justify-between">
                                        <span className="f-mono text-sm font-bold text-[var(--muted-foreground)]">
                                            {project.no}
                                        </span>
                                        <span className="f-mono text-xs text-[var(--link)]">
                                            {project.metric}
                                        </span>
                                    </div>
                                    <h3 className="f-display font-bold text-xl leading-snug text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                                        {project.summary}
                                    </p>
                                </div>
                                <div className="f-mono text-xs font-semibold text-[var(--link)] pt-2">
                                    Read Case Study →
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote & Route Directory */}
            <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-14">
                <div className="max-w-4xl mx-auto text-center space-y-4">
                    <blockquote className="f-display font-medium text-2xl sm:text-3xl leading-snug tracking-tight text-[var(--foreground)]">
                        “The Earth is the cradle of humanity, but mankind cannot stay in the cradle forever.”
                    </blockquote>
                    <div className="f-mono text-xs uppercase tracking-[0.1em] text-[var(--link)]">
                        Konstantin Tsiolkovsky
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link
                        href="/projects"
                        className="rule p-6 text-left bg-[var(--card)] hover:border-[var(--foreground)] transition-colors space-y-2 group"
                    >
                        <div className="f-mono text-xs text-[var(--muted-foreground)]">/projects</div>
                        <div className="f-display font-bold text-xl text-[var(--foreground)] group-hover:text-[var(--link)]">
                            Projects →
                        </div>
                        <p className="text-xs text-[var(--muted-foreground)]">8 autonomy, RL, CV & hardware systems.</p>
                    </Link>

                    <Link
                        href="/designs"
                        className="rule p-6 text-left bg-[var(--card)] hover:border-[var(--foreground)] transition-colors space-y-2 group"
                    >
                        <div className="f-mono text-xs text-[var(--muted-foreground)]">/designs</div>
                        <div className="f-display font-bold text-xl text-[var(--foreground)] group-hover:text-[var(--link)]">
                            Designs →
                        </div>
                        <p className="text-xs text-[var(--muted-foreground)]">CAD studio currently in development.</p>
                    </Link>

                    <Link
                        href="/articles"
                        className="rule p-6 text-left bg-[var(--card)] hover:border-[var(--foreground)] transition-colors space-y-2 group"
                    >
                        <div className="f-mono text-xs text-[var(--muted-foreground)]">/articles</div>
                        <div className="f-display font-bold text-xl text-[var(--foreground)] group-hover:text-[var(--link)]">
                            Press & Media →
                        </div>
                        <p className="text-xs text-[var(--muted-foreground)]">Features, talks, podcasts & CosmicWeb.</p>
                    </Link>

                    <Link
                        href="/about"
                        className="rule p-6 text-left bg-[var(--card)] hover:border-[var(--foreground)] transition-colors space-y-2 group"
                    >
                        <div className="f-mono text-xs text-[var(--muted-foreground)]">/about</div>
                        <div className="f-display font-bold text-xl text-[var(--foreground)] group-hover:text-[var(--link)]">
                            About →
                        </div>
                        <p className="text-xs text-[var(--muted-foreground)]">Experience, credentials, education & honors.</p>
                    </Link>
                </div>
            </section>
        </main>
    )
}
