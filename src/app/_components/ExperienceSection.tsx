const ExperienceSection = () => {
    return (
        <section id="experience" className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span> experience
                </h2>
                <div className="terminal-card mb-5">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="font-mono text-xs text-muted-foreground">
                            process running
                        </span>
                    </div>
                    <h3 className="font-mono text-lg text-foreground mb-1">
                        Backend Developer Intern{' '}
                        <span className="text-primary">@ R2C.AI</span>
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mb-4">
                        July 2026 – Present · Remote
                    </p>
                    <ul className="space-y-2 text-sm text-secondary-foreground">
                        {[
                            'Designed and maintained automated CI/CD pipelines using GitHub Actions and self-hosted Linux runners, streamlining build and deployment workflows.',
                            'Contributed to Backend-for-Frontend (BFF) development using TypeScript, Node.js, and Express.js, working on backend APIs and service integrations.',
                            'Managed Linux-based application servers, troubleshooting recurring crashes and unexpected restarts, performing service recovery, and maintaining application availability.'
                        ].map((item, i) => (
                            <li key={i} className="flex gap-2">
                                <span className="text-primary font-mono shrink-0">
                                    ▸
                                </span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="terminal-card mb-5">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="font-mono text-xs text-muted-foreground">
                            process running
                        </span>
                    </div>
                    <h3 className="font-mono text-lg text-foreground mb-1">
                        Software Development Intern{' '}
                        <span className="text-primary">
                            @ Airtel Payments Bank
                        </span>
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mb-4">
                        Sep 2025 – Nov 2025 · Remote
                    </p>
                    <ul className="space-y-2 text-sm text-secondary-foreground">
                        {[
                            'Built 5 responsive frontend interfaces for a live banking platform from Figma designs using HTML, CSS and JavaScript.'
                        ].map((item, i) => (
                            <li key={i} className="flex gap-2">
                                <span className="text-primary font-mono shrink-0">
                                    ▸
                                </span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
