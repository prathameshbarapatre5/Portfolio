import React from 'react'
import { MAGAZINES, PODCASTS, PRESS_FEATURES, SITE } from '@/lib/siteData'

export default function ArticlesPage() {
    return (
        <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20 space-y-14">
            <div className="space-y-2 rule-b pb-6">
                <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    /articles · Press, Features & Media
                </div>
                <h1 className="f-display font-bold text-4xl sm:text-5xl text-[var(--foreground)]">
                    In the News & Media
                </h1>
                <p className="text-sm text-[var(--muted-foreground)] max-w-2xl pt-1">
                    Official profiles, university spotlights, space-advocacy features, podcast interviews, and CosmicWeb editions.
                </p>
            </div>

            {/* Press Features & Official Profiles */}
            <section className="space-y-5">
                <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--link)] font-semibold">
                    Press Features & Official Profiles
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRESS_FEATURES.map((item) => (
                        <a
                            key={item.title}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rule bg-[var(--card)] p-6 hover:border-[var(--foreground)] transition-colors flex flex-col gap-4 group"
                        >
                            <div className="flex justify-between items-center f-mono text-xs text-[var(--muted-foreground)]">
                                <span className={`uppercase font-semibold ${item.highlight ? 'text-[var(--success)]' : 'text-[var(--link)]'}`}>
                                    {item.org}
                                </span>
                                <span>{item.kind}</span>
                            </div>
                            <div className="space-y-1.5 flex-1">
                                <h2 className="f-display font-bold text-xl text-[var(--foreground)] group-hover:text-[var(--link)] transition-colors">
                                    {item.title}
                                </h2>
                                <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                            <span className="f-mono text-xs font-semibold text-[var(--link)] group-hover:underline mt-auto">
                                {item.cta}
                            </span>
                        </a>
                    ))}
                </div>
            </section>

            {/* Video Interviews & Talks */}
            <section className="space-y-5 pt-4 rule-t">
                <div className="f-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    Video Interviews & Talks
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <a
                        href="https://youtu.be/ttAQ8XNq97I?si=3N6W2xkjo5_v4LcB"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rule-t pt-5 space-y-2 group block"
                    >
                        <div className="f-mono text-xs text-[var(--link)]">YOUTUBE INTERVIEW · EP 46</div>
                        <h3 className="f-display font-bold text-2xl text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                            The Awaara Musaafir Show: Space, Science & Universe ↗
                        </h3>
                        <p className="text-sm text-[var(--muted-foreground)]">
                            Deep-dive conversation on planetary rovers, space technology, and breaking into the global space sector.
                        </p>
                    </a>
                    <a
                        href="https://youtu.be/jTZgHB3ZYWI?si=JFOsomS8inejVwCD"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rule-t pt-5 space-y-2 group block"
                    >
                        <div className="f-mono text-xs text-[var(--link)]">TECHNICAL LECTURE · YOUTUBE</div>
                        <h3 className="f-display font-bold text-2xl text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                            Commercial LEO Space Stations & NASA CLD Program ↗
                        </h3>
                        <p className="text-sm text-[var(--muted-foreground)]">
                            Examining commercial orbital stations and the role of robotic autonomy and servicing.
                        </p>
                    </a>
                </div>
            </section>

            {/* NSS Mumbai Podcast */}
            <section className="space-y-5 pt-4 rule-t">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="f-display font-bold text-2xl sm:text-3xl text-[var(--foreground)]">
                        NSS Mumbai Podcast
                    </h2>
                    <a
                        href={SITE.spotifyShowUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="f-mono text-xs uppercase text-[var(--link)] hover:underline"
                    >
                        All Spotify Episodes ↗
                    </a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {PODCASTS.map((pod) => (
                        <a
                            key={pod.ep}
                            href={pod.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rule bg-[var(--card)] p-6 hover:border-[var(--foreground)] transition-colors flex flex-col justify-between gap-5 group"
                        >
                            <div className="f-mono text-xs text-[var(--muted-foreground)]">{pod.ep}</div>
                            <div className="space-y-1.5">
                                <h3 className="f-display font-bold text-xl text-[var(--foreground)] group-hover:text-[var(--link)] transition-colors">
                                    {pod.title}
                                </h3>
                                <p className="text-xs text-[var(--muted-foreground)]">{pod.description}</p>
                            </div>
                            <div className="f-mono text-xs font-semibold text-[var(--foreground)]">Listen ↗</div>
                        </a>
                    ))}
                </div>
            </section>

            {/* CosmicWeb Magazine */}
            <section className="space-y-5 pt-4 rule-t">
                <div className="space-y-1">
                    <h2 className="f-display font-bold text-2xl sm:text-3xl text-[var(--foreground)]">
                        CosmicWeb Magazine
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)]">
                        Official publication of NSS Mumbai edited for global space readers.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {MAGAZINES.map((mag) => (
                        <a
                            key={mag.title}
                            href={mag.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rule-t pt-5 space-y-2 group block"
                        >
                            <div className="f-mono text-xs text-[var(--link)]">{mag.meta}</div>
                            <h3 className="f-display font-bold text-2xl text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                                {mag.title}
                            </h3>
                            <p className="text-sm text-[var(--muted-foreground)]">{mag.description}</p>
                        </a>
                    ))}
                </div>
            </section>
        </main>
    )
}
