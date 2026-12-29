import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const socials = [
    { icon: Github, href: 'https://github.com/naman22a', label: 'GitHub' },
    {
        icon: Linkedin,
        href: 'https://linkedin.com/in/naman22a',
        label: 'LinkedIn'
    },
    { icon: Mail, href: 'mailto:namanarora1022@gmail.com', label: 'Email' },
    { icon: Twitter, href: 'https://x.com/naman_22a', label: 'Twitter' }
];

const HeroSection = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-14">
            <div className="container max-w-5xl mx-auto px-4 py-20">
                <p className="font-mono text-xs text-muted-foreground mb-4">
                    <span className="text-primary">$</span> whoami
                </p>
                <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                    Naman Arora
                    <span className="cursor-blink text-primary">_</span>
                </h1>
                <p className="font-mono text-sm sm:text-base text-primary mb-6">
                    <span className="text-muted-foreground">&gt;</span> Backend
                    Software Engineer focused on backend systems, AI
                    applications, and cloud infrastructure.
                </p>
                <p className="text-secondary-foreground max-w-xl mb-8 leading-relaxed text-sm sm:text-base">
                    I build scalable APIs, AI-powered developer tools, and
                    reliable infrastructure. I enjoy working with Linux,
                    automating deployments, and solving complex engineering
                    problems.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                    <a
                        href="#projects"
                        className="font-mono text-sm px-5 py-2.5 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="font-mono text-sm px-5 py-2.5 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors"
                    >
                        Contact Me
                    </a>
                    <a
                        href="https://drive.google.com/file/d/1ZbDbo42eWett21cfsGuXLpmLNyuEx_BM/view?usp=sharing"
                        download
                        className="font-mono text-sm px-5 py-2.5 border border-accent text-accent rounded-md hover:bg-accent/10 transition-colors"
                    >
                        $ wget resume.pdf
                    </a>
                </div>
                <div className="flex gap-4">
                    {socials.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                            aria-label={s.label}
                        >
                            <s.icon size={18} />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
