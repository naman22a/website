import { ExternalLink, Github, Pickaxe } from 'lucide-react';

interface Project {
    title: string;
    date: string;
    stack: string[];
    description: string;
    links: { label: string; href: string; icon: typeof Github }[];
    atAGlance: string[];
}

const projects: Project[] = [
    {
        title: 'Online Judge Platform',
        date: '',
        stack: [
            'React.js',
            'TypeScript',
            'NestJS',
            'Docker',
            'BullMQ',
            'PostgreSQL',
            'Prisma'
        ],
        description:
            'Built a production-ready Online Judge supporting C++, Java, Python, and JavaScript with asynchronous submission processing, isolated Docker-based code execution, and automated CI/CD using GitHub Actions. Load-tested with 500 concurrent users, achieving 530+ requests/sec with 100% HTTP success rate.',
        links: [
            {
                label: 'GitHub',
                href: 'https://github.com/naman22a/online-judge-platform',
                icon: Github
            },
            {
                label: 'Live Demo',
                href: 'https://judge.namanarora.xyz',
                icon: ExternalLink
            }
            // {
            //     label: 'Architecture Diagram',
            //     href: 'https://raw.githubusercontent.com/naman22a/online-judge-platform/refs/heads/master/assets/architecture.png',
            //     icon: Pickaxe
            // }
        ],
        atAGlance: ['500 VUs Tested', '530+ req/s']
    },
    {
        title: 'AWS Blue-Green Deployment',
        date: '',
        stack: ['Terraform', 'AWS ECS Fargate', 'GitHub Actions'],
        description:
            'Built an AWS blue-green deployment pipeline using Terraform, ECS Fargate, ECR, and GitHub Actions. Automates container builds, deploys releases to an inactive environment, validates them with smoke tests, and switches live traffic through an Application Load Balancer, with rollback workflows and CloudWatch monitoring for safer deployments.',
        links: [
            {
                label: 'GitHub',
                href: 'https://github.com/naman22a/blue-green-deployment-on-aws',
                icon: Github
            },
            {
                label: 'Architecture Diagram',
                href: 'https://raw.githubusercontent.com/naman22a/blue-green-deployment-on-aws/master/docs/images/01-architecture.png',
                icon: Pickaxe
            }
        ],
        atAGlance: ['10+ AWS infrastructure resources', '3 CloudWatch alarms']
    },
    {
        title: 'DevDocs AI',
        date: '',
        stack: [
            'Python',
            'FastAPI',
            'LangChain',
            'Google Gemini',
            'Pinecone',
            'React',
            'TypeScript'
        ],
        description:
            'Built a RAG-based documentation assistant using FastAPI, LangChain, Google Gemini and Pinecone, enabling document-grounded question answering.  Engineered PDF/Markdown ingestion and semantic retrieval pipelines with metadata-based filtering, generating context-grounded responses with source citations.',
        links: [
            {
                label: 'GitHub',
                href: 'https://github.com/naman22a/devdocs-ai',
                icon: Github
            },
            {
                label: 'Live Demo',
                href: 'https://devdocs.namanarora.xyz',
                icon: ExternalLink
            }
        ],
        atAGlance: [
            'contextual precision of 87.5%',
            'recall of 81.25%',
            'answer relevancy of 93%'
        ]
    }
];

const ProjectsSection = () => {
    return (
        <section id="projects" className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span> projects
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((p) => (
                        <div
                            key={p.title}
                            className="terminal-card flex flex-col"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <span className="font-mono text-xs text-primary">
                                    &gt;_
                                </span>
                                <span className="font-mono text-xs text-muted-foreground">
                                    status: running
                                </span>
                            </div>
                            <h3 className="font-mono text-lg text-foreground mb-1">
                                {p.title}
                            </h3>
                            <p className="font-mono text-xs text-muted-foreground mb-3">
                                {p.date}
                            </p>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {p.stack.map((s) => (
                                    <span key={s} className="badge-terminal">
                                        {s}
                                    </span>
                                ))}
                            </div>
                            <p className="text-sm text-secondary-foreground leading-relaxed mb-6 flex-1">
                                {p.description}
                            </p>
                            <div className="flex gap-3">
                                {p.links.map((l) => (
                                    <a
                                        key={l.label}
                                        href={l.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 font-mono text-xs text-primary border border-primary/30 px-3 py-1.5 rounded hover:bg-primary/10 transition-colors"
                                    >
                                        <l.icon size={13} />
                                        {l.label}
                                    </a>
                                ))}
                            </div>
                            <div className="flex gap-2 mt-5">
                                {p.atAGlance.map((g) => (
                                    <div
                                        key={g}
                                        className="badge-terminal-accent"
                                    >
                                        {g}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
