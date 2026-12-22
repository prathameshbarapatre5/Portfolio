import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PROJECTS } from '@/lib/siteData'

export function generateStaticParams() {
    return PROJECTS.map((p) => ({ slug: p.slug }))
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
    const idx = PROJECTS.findIndex((p) => p.slug === params.slug)
    if (idx === -1) notFound()

    const project = PROJECTS[idx]
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
    const next = PROJECTS[(idx + 1) % PROJECTS.length]

    return (
        <main className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20 space-y-10">
            <div className="flex items-center justify-between f-mono text-xs text-[var(--muted-foreground)]">
                <Link href="/projects" className="hover:text-[var(--foreground)] transition-colors">
                    ← Back to /projects
                </Link>
                <span>DISPATCH {project.no} OF 08</span>
            </div>

            <div className="space-y-4 rule-b pb-8">
                <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--link)]">
                    {project.domain} · {project.metric}
                </div>
                <h1 className="f-display font-bold text-4xl sm:text-5xl leading-[1.06] text-[var(--foreground)]">
                    {project.title}
                </h1>
                <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
                    {project.summary}
                </p>
            </div>

            <div className="rule bg-[var(--card)] p-5 dot-grid space-y-3">
                <div className="f-mono text-xs uppercase text-[var(--muted-foreground)]">
                    System Dataflow
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 f-mono text-xs">
                    {project.flow.map((step, i) => (
                        <div key={step} className="rule bg-[var(--background)] p-3.5">
                            <div className="text-[var(--muted-foreground)]">0{i + 1}</div>
                            <div className="font-bold mt-1 text-[var(--foreground)]">{step}</div>
                        </div>
                    ))}
                </div>
            </div>

            {project.bars && project.bars.length > 0 && (
                <div className="rule p-6 bg-[var(--card)] space-y-3">
                    {project.bars.map((bar) => (
                        <div key={bar.label} className="f-mono text-xs space-y-1">
                            <div className="flex justify-between">
                                <span className="text-[var(--foreground)]">{bar.label}</span>
                                <span className="font-bold text-[var(--foreground)]">{bar.value}%</span>
                            </div>
                            <div className="w-full h-2.5 bg-[var(--border)]">
                                <div className="h-full bg-[var(--primary)]" style={{ width: `${bar.value}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="grid sm:grid-cols-2 gap-8 rule-t pt-8">
                <div className="space-y-2">
                    <div className="f-mono text-xs uppercase text-[var(--muted-foreground)]">Mission Problem</div>
                    <p className="text-sm leading-relaxed text-[var(--foreground)]">{project.problem}</p>
                </div>
                <div className="space-y-2">
                    <div className="f-mono text-xs uppercase text-[var(--muted-foreground)]">System Approach</div>
                    <p className="text-sm leading-relaxed text-[var(--foreground)]">{project.approach}</p>
                </div>
            </div>

            <div className="rule-t pt-8 space-y-2">
                <div className="f-mono text-xs uppercase text-[var(--success)] font-bold">Validation & Result</div>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--foreground)]">{project.result}</p>
            </div>

            <div className="rule-t pt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="f-mono text-xs text-[var(--muted-foreground)]">{project.stack}</span>
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[var(--foreground)] text-[var(--background)] f-mono text-xs uppercase font-bold hover:opacity-85 transition-opacity"
                >
                    Open GitHub Repo ↗
                </a>
            </div>

            <div className="rule-t pt-8 grid sm:grid-cols-2 gap-4">
                <Link
                    href={`/projects/${prev.slug}`}
                    className="rule p-5 text-left hover:border-[var(--foreground)] transition-colors"
                >
                    <div className="f-mono text-xs text-[var(--muted-foreground)]">← Previous</div>
                    <div className="f-display font-bold text-lg mt-1 text-[var(--foreground)]">{prev.title}</div>
                </Link>
                <Link
                    href={`/projects/${next.slug}`}
                    className="rule p-5 text-right hover:border-[var(--foreground)] transition-colors"
                >
                    <div className="f-mono text-xs text-[var(--muted-foreground)]">Next →</div>
                    <div className="f-display font-bold text-lg mt-1 text-[var(--foreground)]">{next.title}</div>
                </Link>
            </div>
        </main>
    )
}
