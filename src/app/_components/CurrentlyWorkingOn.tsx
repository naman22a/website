const CurrentlyWorkingOn = () => {
    return (
        <section id="experience" className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span> currently
                    working on
                </h2>
                <p className="font-mono text-xs text-muted-foreground mb-4">
                    <span className="text-primary">$</span> status
                </p>
                <div className="terminal-card mb-5">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="font-mono text-xs text-muted-foreground">
                            process running
                        </span>
                    </div>
                    <h3 className="font-mono text-lg text-foreground mb-1">
                        Recently built{' '}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mb-4 flex gap-2">
                        <span className="badge-terminal">Online Judge</span>
                        <span className="badge-terminal">DevDocs AI</span>
                        <span className="badge-terminal">
                            AWS Blue-Green Deployment
                        </span>
                    </p>
                    <h3 className="font-mono text-lg text-foreground mb-1">
                        Learning{' '}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mb-4 flex gap-2">
                        <span className="badge-terminal">Kubernetes</span>
                        <span className="badge-terminal">C</span>
                        <span className="badge-terminal">
                            Systems Programming
                        </span>
                    </p>
                    <h3 className="font-mono text-lg text-foreground mb-1">
                        Looking for{' '}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mb-4 flex gap-2">
                        <span className="badge-terminal">
                            Backend / AI / DevOps Internships (2027)
                        </span>
                    </p>
                    <h3 className="font-mono text-lg text-foreground mb-1">
                        Reading{' '}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mb-4 flex gap-2">
                        <span className="badge-terminal">
                            Beej's Guide to C Programming
                        </span>
                        <span className="badge-terminal">
                            Designing Data-Intensive Applications
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CurrentlyWorkingOn;
