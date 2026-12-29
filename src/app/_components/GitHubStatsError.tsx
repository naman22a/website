const GitHubStatsError = () => {
    return (
        <div className="terminal-card">
            <p className="font-mono text-xs text-destructive">
                Error: Failed to fetch GitHub data. Rate limit may have been
                exceeded.
            </p>
        </div>
    );
};

export default GitHubStatsError;
