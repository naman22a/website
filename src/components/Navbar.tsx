'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const links = [
    { label: 'home', href: '#home' },
    { label: 'experience', href: '#experience' },
    { label: 'projects', href: '#projects' },
    { label: 'skills', href: '#skills' },
    { label: 'blogs', href: '#blogs' },
    { label: 'uses', href: '/uses' },
    { label: 'contact', href: '#contact' }
];

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-sm border-b border-border">
            <div className="container max-w-5xl mx-auto flex items-center justify-between h-14 px-4">
                <a
                    href="#home"
                    className="font-mono text-sm text-primary glow-text"
                >
                    ~/naman
                </a>
                <div className="hidden md:flex gap-6">
                    {links.map((l) =>
                        l.href.startsWith('/') ? (
                            <Link
                                key={l.href}
                                href={l.href}
                                className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                                {l.label}
                            </Link>
                        ) : (
                            <a
                                key={l.href}
                                href={l.href}
                                className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                                {l.label}
                            </a>
                        )
                    )}
                </div>
                <button
                    className="md:hidden text-muted-foreground hover:text-primary"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>
            {open && (
                <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
                    {links.map((l) =>
                        l.href.startsWith('/') ? (
                            <Link
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="block px-6 py-3 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                                {l.label}
                            </Link>
                        ) : (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="block px-6 py-3 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                                {l.label}
                            </a>
                        )
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
