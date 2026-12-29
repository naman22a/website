const categories = [
    {
        label: 'languages',
        skills: ['TypeScript', 'JavaScript', 'Python', 'C++']
    },
    {
        label: 'backend',
        skills: [
            'Node.js',
            'Express.js',
            'Fastify',
            'FastAPI',
            'REST APIs',
            'JWT',
            'MikroORM',
            'SQLAlchemy',
            'BullMQ'
        ]
    },
    {
        label: 'ai & llm',
        skills: [
            'LangChain',
            'RAG',
            'Google Gemini',
            'Embeddings',
            'Vector Search',
            'Pinecone'
        ]
    },
    {
        label: 'devops & cloud',
        skills: [
            'AWS',
            'Terraform',
            'AWS ECS Fargate',
            'AWS ECR',
            'Docker',
            'Docker Compose',
            'GitHub Actions',
            'CI/CD',
            'Linux',
            'CloudWatch',
            'AWS OIDC'
        ]
    },
    {
        label: 'databases',
        skills: ['PostgreSQL', 'Redis', 'SQLite']
    },
    {
        label: 'testing',
        skills: ['Vitest', 'k6', 'Integration Testing', 'Load Testing']
    }
];

const SkillsSection = () => {
    return (
        <section id="skills" className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span> tech stack
                </h2>
                <div className="space-y-8">
                    {categories.map((cat) => (
                        <div key={cat.label}>
                            <p className="font-mono text-xs text-muted-foreground mb-3">
                                <span className="text-primary">$</span> ls ~/
                                {cat.label}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {cat.skills.map((s) => (
                                    <span key={s} className="badge-terminal">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;
