import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import Navbar from './_components/Navbar';
import HeroSection from './_components/HeroSection';
import CurrentlyWorkingOn from './_components/CurrentlyWorkingOn';
import ExperienceSection from './_components/ExperienceSection';
import ProjectsSection from './_components/ProjectsSection';
import SkillsSection from './_components/SkillsSection';
import GitHubStats from './_components/GitHubStats';
import GitHubStatsLoading from './_components/GitHubStatsLoading';
import GitHubStatsError from './_components/GitHubStatsError';
import ContributionHeatmap from './_components/ContributionHeatmap';
import ContactSection from './_components/ContactSection';
import Footer from './_components/Footer';
import TerminalEasterEgg from './_components/TerminalEasterEgg';

const Index = () => {
    return (
        <div className="min-h-screen bg-background">
            <div className="scanline" />
            <Navbar />
            <HeroSection />
            <CurrentlyWorkingOn />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <ErrorBoundary fallback={<GitHubStatsError />}>
                <Suspense fallback={<GitHubStatsLoading />}>
                    <GitHubStats />
                </Suspense>
            </ErrorBoundary>
            <ErrorBoundary
                fallback={
                    <p className="font-mono text-xs text-destructive">
                        Error: Failed to fetch contribution data.
                    </p>
                }
            >
                <Suspense
                    fallback={
                        <p className="font-mono text-xs text-muted-foreground animate-pulse">
                            Building contribution graph...
                        </p>
                    }
                >
                    <ContributionHeatmap />
                </Suspense>
            </ErrorBoundary>
            <ContactSection />
            <Suspense fallback={<span>Loading time…</span>}>
                <Footer />
            </Suspense>
            <TerminalEasterEgg />
            {/*
            <BlogsSection />
            */}
        </div>
    );
};

export default Index;
