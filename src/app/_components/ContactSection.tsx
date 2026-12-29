import { Github, Linkedin, Twitter } from 'lucide-react';
import ContactSectionEmailCopy from './ContactSectionEmailCopy';

const ContactSection = () => {
    return (
        <section id="contact" className="py-20">
            <div className="container max-w-5xl mx-auto px-4">
                <h2 className="font-mono text-2xl text-primary mb-10 glow-text">
                    <span className="text-muted-foreground">//</span> contact
                </h2>
                <p className="text-sm text-secondary-foreground mb-6">
                    I'm open to internships, collaborations, and interesting
                    backend problems.
                </p>
                <ContactSectionEmailCopy />
                <div className="flex gap-4 mt-8">
                    <a
                        href="https://github.com/naman22a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="GitHub"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href="https://linkedin.com/in/naman22a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href="https://x.com/naman_22a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Twitter"
                    >
                        <Twitter size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
