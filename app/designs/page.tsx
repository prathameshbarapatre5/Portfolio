import React from 'react'
import Link from 'next/link'

export default function DesignsPage() {
    return (
        <main className="max-w-5xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-24">
            <div className="rule bg-[var(--card)] dot-grid p-8 sm:p-14 lg:p-16 space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="f-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                        /designs · CAD & Hardware Studio
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rule bg-[var(--background)] f-mono text-xs text-[var(--warning)] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--warning)] pulse-dot" />
                        IN DEVELOPMENT
                    </span>
                </div>

                <div className="space-y-4 max-w-2xl">
                    <h1 className="f-display font-bold text-4xl sm:text-5xl leading-[1.06] text-[var(--foreground)]">
                        CAD Studio: Coming Soon.
                    </h1>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                        href="/projects"
                        className="px-5 py-2.5 bg-[var(--foreground)] text-[var(--background)] f-mono text-xs uppercase font-bold hover:opacity-85 transition-opacity"
                    >
                        View Software & Systems →
                    </Link>
                    <Link
                        href="/publications"
                        className="px-5 py-2.5 rule bg-[var(--background)] f-mono text-xs uppercase font-semibold text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors"
                    >
                        Read Research Papers
                    </Link>
                </div>
            </div>
        </main>
    )
}
