"use client";

import React, { useState } from 'react'
import Link from 'next/link'
import { PROJECTS, ProjectFilter, SITE } from '@/lib/siteData'

const FILTERS: { key: ProjectFilter; label: string }[] = [
    { key: 'all', label: `All (${PROJECTS.length})` },
    { key: 'autonomy', label: 'Autonomy' },
    { key: 'rl', label: 'RL & Control' },
    { key: 'perception', label: 'Perception' },
    { key: 'hardware', label: 'Hardware' },
]

export default function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')

    const items = activeFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.filter === activeFilter)

    return (
        <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 rule-b pb-6">
                <div className="space-y-2">
                    <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                        /projects · Engineering Archive
                    </div>
                    <h1 className="f-display font-bold text-4xl sm:text-5xl text-[var(--foreground)]">
                        Engineering Projects
                    </h1>
                </div>

                <div className="flex items-center gap-5 overflow-x-auto no-scrollbar f-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                    {FILTERS.map((f) => (
                        <button
                            key={f.key}
                            onClick={() => setActiveFilter(f.key)}
                            className={`u-tab whitespace-nowrap ${activeFilter === f.key ? 'is-active' : ''}`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                {items.map((project) => (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="dispatch-card rule-t pt-6 space-y-3 flex flex-col justify-between group"
                    >
                        <div className="space-y-2.5">
                            <div className="flex items-baseline justify-between gap-2">
                                <span className="f-mono text-sm font-bold text-[var(--muted-foreground)]">
                                    {project.no}
                                </span>
                                <span className="f-mono text-xs uppercase tracking-wider text-[var(--link)]">
                                    {project.domain}
                                </span>
                            </div>
                            <h2 className="f-display font-bold text-2xl leading-snug text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                                {project.title}
                            </h2>
                            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                                {project.summary}
                            </p>
                        </div>

                        <div className="pt-3 space-y-2">
                            <div className="f-mono text-xs text-[var(--muted-foreground)] flex flex-wrap gap-x-1.5 gap-y-1">
                                {project.flow.map((step, i) => (
                                    <React.Fragment key={step}>
                                        <span className="text-[var(--foreground)]">{step}</span>
                                        {i < project.flow.length - 1 && <span>→</span>}
                                    </React.Fragment>
                                ))}
                            </div>
                            <div className="flex justify-between pt-2 f-mono text-xs">
                                <span className="font-semibold text-[var(--foreground)]">{project.metric}</span>
                                <span className="text-[var(--link)] group-hover:underline">Open Case Study →</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="rule-t pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <div className="f-display font-bold text-xl text-[var(--foreground)]">
                        More source code & coursework
                    </div>
                    <p className="text-sm text-[var(--muted-foreground)]">
                        Explore repositories covering ROS 2, sensor fusion, computer vision, and planetary robotics.
                    </p>
                </div>
                <a
                    href={SITE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[var(--foreground)] text-[var(--background)] f-mono text-xs uppercase font-bold shrink-0 hover:opacity-85 transition-opacity"
                >
                    GitHub Profile ↗
                </a>
            </div>
        </main>
    )
}
