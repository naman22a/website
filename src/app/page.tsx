import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';

const Index: React.FC = () => {
    return (
        <div className="min-h-screen bg-background">
            <div className="scanline" />
            <Navbar />
            <HeroSection />
            {/*
            <CurrentlyWorkingOn />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <GitHubStats />
            <ContributionHeatmap />
            <BlogsSection />
            <ContactSection />
            <Footer />
            <TerminalEasterEgg /> */}
        </div>
    );
};

export default Index;
