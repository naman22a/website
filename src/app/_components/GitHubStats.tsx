import axios from 'axios';
import { Github, GitFork, Star, GitCommit } from 'lucide-react';

interface GitHubData {
    publicRepos: number;
    topLanguages: string[];
    totalStars: number;
    followers: number;
    loading: boolean;
    error: boolean;
}

async function GitHubStats() {
    const userRes = await axios.get('https://api.github.com/users/naman22a');
    if (!userRes.data) throw new Error('Failed to fetch user');
    const user = userRes.data;

    const reposRes = await axios.get(
        'https://api.github.com/users/naman22a/repos?per_page=100&sort=updated'
    );
    if (!reposRes.data) throw new Error('Failed to fetch repos');
    const repos = reposRes.data;

    const langCount: Record<string, number> = {};
    let stars = 0;
    for (const repo of repos) {
        if (repo.language) {
            langCount[repo.language] = (langCount[repo.language] || 0) + 1;
        }
        stars += repo.stargazers_count || 0;
    }

    const topLanguages = Object.entries(langCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([lang]) => lang);

    const data: GitHubData = {
        publicRepos: user.public_repos,
        topLanguages,
        totalStars: stars,
        followers: user.followers,
        loading: false,
        error: false
    };

    return (
        <section className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span> github
                    stats
                </h2>

                <p className="font-mono text-xs text-muted-foreground mb-6">
                    <span className="text-primary">$</span> git stats
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="terminal-card flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Github size={14} />
                            <span className="font-mono text-xs">
                                Repositories
                            </span>
                        </div>
                        <p className="font-mono text-2xl text-primary glow-text">
                            {data.publicRepos}
                        </p>
                    </div>

                    <div className="terminal-card flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <GitCommit size={14} />
                            <span className="font-mono text-xs">Languages</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {data.topLanguages.map((lang) => (
                                <span key={lang} className="badge-terminal">
                                    {lang}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="terminal-card flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Star size={14} />
                            <span className="font-mono text-xs">
                                Total Stars
                            </span>
                        </div>
                        <p className="font-mono text-2xl text-primary glow-text">
                            {data.totalStars}
                        </p>
                    </div>

                    <div className="terminal-card flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <GitFork size={14} />
                            <span className="font-mono text-xs">Followers</span>
                        </div>
                        <p className="font-mono text-2xl text-primary glow-text">
                            {data.followers}
                        </p>
                    </div>
                </div>

                <a
                    href="https://github.com/naman22a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                    <Github size={14} />
                    <span>View full profile →</span>
                </a>
            </div>
        </section>
    );
}

export default GitHubStats;
