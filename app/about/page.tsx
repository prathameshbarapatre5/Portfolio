import React from 'react'
import { assetPath } from '@/lib/assetPath'
import {
    AFFILIATIONS,
    CERTIFICATIONS,
    EDUCATION,
    EXPERIENCE,
    FEATURED_AWARDS,
    OTHER_AWARDS,
    SKILL_CATEGORIES,
} from '@/lib/siteData'

export default function AboutPage() {
    return (
        <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20 space-y-20">
            {/* Header */}
            <div className="text-center space-y-2 rule-b pb-10">
                <div className="f-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">/about</div>
                <h1 className="f-display font-bold text-4xl sm:text-6xl tracking-tight text-[var(--foreground)]">
                    About Me
                </h1>
                <p className="text-base sm:text-lg text-[var(--muted-foreground)]">
                    Passion fuels purpose
                </p>
            </div>

            {/* 1. Biography + Portrait + 4 Stats */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                <div className="lg:col-span-7 space-y-6">
                    <h2 className="f-display font-bold text-2xl sm:text-3xl text-[var(--foreground)]">Biography</h2>
                    <div className="space-y-4 text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                        <p>
                            Hi, I’m <strong className="text-[var(--foreground)] font-semibold">Prathmesh Barapatre</strong>, a Robotics Engineer and Space Enthusiast with a passion for creating functional, forward-looking, and reliable technological solutions.
                        </p>
                        <p>
                            With hands-on experience in mechatronics, autonomy, and leadership roles at the National Space Society, I believe engineering is about more than building mechanisms. It’s about solving hard problems that advance human capabilities across Earth and space.
                        </p>
                        <p>
                            Whether I’m building autonomous navigation stacks, managing robotics lab workflows, planning space missions, or mentoring the next generation of engineers, I bring commitment to excellence and curiosity to every project I take on.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                        {[
                            { value: '5+', label: 'Years Exp.' },
                            { value: '20+', label: 'Projects' },
                            { value: '7+', label: 'Publications' },
                            { value: '500+', label: 'Mentored' },
                        ].map((stat) => (
                            <div key={stat.label} className="rule bg-[var(--card)] p-4 text-center">
                                <div className="f-display font-bold text-2xl tabular text-[var(--foreground)]">{stat.value}</div>
                                <div className="f-mono text-xs text-[var(--muted-foreground)] mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div className="w-full max-w-sm aspect-[4/5] rule bg-[var(--card)] overflow-hidden">
                        <img
                            src={assetPath('/images/about-photo.jpeg')}
                            alt="Prathmesh Barapatre"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* 2. Technical Expertise */}
            <section className="space-y-8">
                <div className="text-center space-y-1">
                    <div className="f-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                        SWE · Hardware · CAD · Space
                    </div>
                    <h2 className="f-display font-bold text-3xl sm:text-4xl text-[var(--foreground)]">
                        Technical Expertise
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {SKILL_CATEGORIES.map((category) => (
                        <div key={category.title} className="rule bg-[var(--card)] p-6 space-y-4">
                            <h3 className="f-display font-bold text-lg text-[var(--foreground)]">{category.title}</h3>
                            <div className="flex flex-wrap gap-2 f-mono text-xs">
                                {category.skills.map((skill) => (
                                    <span key={skill} className="px-2.5 py-1 rule bg-[var(--background)] text-[var(--foreground)]">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. Professional Journey */}
            <section className="max-w-4xl mx-auto space-y-8">
                <h2 className="f-display font-bold text-3xl sm:text-4xl text-center text-[var(--foreground)]">
                    Professional Journey
                </h2>

                <div className="divide-y divide-[var(--border)] rule-t rule-b">
                    {EXPERIENCE.map((item) => (
                        <div key={`${item.role}-${item.period}`} className="py-6 grid sm:grid-cols-12 gap-2">
                            <div className="sm:col-span-3 f-mono text-xs text-[var(--muted-foreground)] tabular pt-1">
                                {item.period}
                            </div>
                            <div className="sm:col-span-9 space-y-1">
                                <h3 className="f-display font-bold text-xl text-[var(--foreground)]">
                                    {item.role}{' '}
                                    {item.note && (
                                        <span className="text-xs f-mono text-[var(--muted-foreground)] font-normal">
                                            {item.note}
                                        </span>
                                    )}
                                </h3>
                                <div className="f-mono text-xs text-[var(--link)]">{item.org}</div>
                                <p className="text-sm text-[var(--muted-foreground)] pt-1">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Affiliations & Certifications */}
            <section className="max-w-4xl mx-auto space-y-8">
                <h2 className="f-display font-bold text-2xl sm:text-3xl text-center text-[var(--foreground)]">
                    Affiliations & Certifications
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {AFFILIATIONS.map((aff) => (
                        <div key={aff.tag} className="rule bg-[var(--card)] p-5 space-y-1.5">
                            <div className="f-mono text-xs uppercase text-[var(--link)]">{aff.tag}</div>
                            <h3 className="f-display font-bold text-base text-[var(--foreground)]">{aff.title}</h3>
                            <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{aff.description}</p>
                        </div>
                    ))}
                </div>

                <div className="divide-y divide-[var(--border)] rule-t rule-b">
                    {CERTIFICATIONS.map((cert) => (
                        <div key={cert.title} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="min-w-0">
                                <div className="f-display font-bold text-sm sm:text-base text-[var(--foreground)]">
                                    {cert.title}
                                </div>
                                <div className="f-mono text-xs text-[var(--muted-foreground)]">{cert.issuer}</div>
                            </div>
                            <div className="flex items-center gap-4 shrink-0 f-mono text-xs">
                                <span className="text-[var(--muted-foreground)] tabular">{cert.date}</span>
                                <a
                                    href={cert.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[var(--link)] font-semibold hover:underline"
                                >
                                    View ↗
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. Education */}
            <section className="max-w-4xl mx-auto space-y-8">
                <h2 className="f-display font-bold text-3xl sm:text-4xl text-center text-[var(--foreground)]">
                    Education
                </h2>

                <div className="divide-y divide-[var(--border)] rule-t rule-b">
                    {EDUCATION.map((item) => (
                        <div key={item.degree} className="py-5 grid sm:grid-cols-12 gap-2">
                            <div className="sm:col-span-3 f-mono text-xs text-[var(--muted-foreground)] tabular pt-1">
                                {item.period}
                            </div>
                            <div className="sm:col-span-9 space-y-1">
                                <h3 className="f-display font-bold text-xl text-[var(--foreground)]">{item.degree}</h3>
                                <div className="f-mono text-xs text-[var(--link)]">{item.school}</div>
                                <p className="text-sm text-[var(--muted-foreground)] pt-0.5">{item.details}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 6. Honors & Awards */}
            <section className="space-y-8">
                <div className="text-center space-y-1">
                    <h2 className="f-display font-bold text-3xl sm:text-4xl text-[var(--foreground)]">
                        Honors & Awards
                    </h2>
                    <p className="text-sm text-[var(--muted-foreground)]">
                        Recognition across space, engineering, and leadership
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {FEATURED_AWARDS.map((award) => (
                        <div key={award.title} className="rule bg-[var(--card)] p-6 flex flex-col gap-3">
                            <div className="flex justify-between items-center f-mono text-xs text-[var(--muted-foreground)]">
                                <span className={`uppercase ${award.highlight ? 'text-[var(--success)] font-semibold' : ''}`}>
                                    {award.tag}
                                </span>
                                <span className="tabular">{award.date}</span>
                            </div>
                            <div className="flex-1 space-y-1">
                                <h3 className="f-display font-bold text-lg leading-snug text-[var(--foreground)]">
                                    {award.title}
                                </h3>
                                <div className="text-xs text-[var(--muted-foreground)]">{award.subtitle}</div>
                            </div>
                            {award.link && (
                                <a
                                    href={award.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="f-mono text-xs font-semibold text-[var(--link)] hover:underline mt-auto"
                                >
                                    View Announcement ↗
                                </a>
                            )}
                        </div>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto divide-y divide-[var(--border)] rule-t rule-b">
                    {OTHER_AWARDS.map((award) => (
                        <div key={award.title} className="py-4 flex items-center justify-between gap-4">
                            <div className="flex items-baseline gap-4 min-w-0">
                                <span className="f-mono text-xs text-[var(--muted-foreground)] tabular shrink-0">
                                    {award.no}
                                </span>
                                <div className="min-w-0">
                                    <div className="f-display font-bold text-sm sm:text-base text-[var(--foreground)]">
                                        {award.title}
                                    </div>
                                    <div className="f-mono text-xs text-[var(--muted-foreground)]">
                                        {award.issuer}
                                    </div>
                                </div>
                            </div>
                            <span className="f-mono text-xs text-[var(--muted-foreground)] tabular shrink-0">
                                {award.date}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}
