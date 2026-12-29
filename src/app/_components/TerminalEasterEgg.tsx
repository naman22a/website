'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { X } from 'lucide-react';

const ASCII_ART = `
  _   _                             
 | \\ | | __ _ _ __ ___   __ _ _ __  
 |  \\| |/ _\` | '_ \` _ \\ / _\` | '_ \\ 
 | |\\  | (_| | | | | | | (_| | | | |
 |_| \\_|\\__,_|_| |_| |_|\\__,_|_| |_|
`;

const COMMANDS: Record<string, string> = {
    help: 'Available commands: help, whoami, skills, projects, contact, resume, neofetch, clear, exit',
    whoami: 'Naman Arora — Backend Engineer & DevOps Enthusiast',
    skills: 'TypeScript · Node.js · Kubernetes · Docker · Redis · PostgreSQL · AWS · GitHub Actions',
    projects:
        '1. Online Judge Platform: with Docker sandboxes\n2. AWS Blue-Green Deployment using Terraform\n3. DevDocs AI: RAG Platform',
    contact:
        'Email: namanarora1022@gmail.com\nGitHub: github.com/naman22a\nLinkedIn: linkedin.com/in/naman22a',
    resume: 'https://drive.google.com/file/d/1ZbDbo42eWett21cfsGuXLpmLNyuEx_BM/view?usp=sharing',
    neofetch: `${ASCII_ART}
  OS:     Portfolio v1.0
  Host:   naman@portfolio
  Stack:  Backend · Distributed Systems · DevOps
  Editor: Neovim / VS Code
  Term:   Foot Terminal`
};

const TerminalEasterEgg = () => {
    const [open, setOpen] = useState(false);
    const [lines, setLines] = useState<string[]>([
        '$ ssh naman@portfolio',
        "Welcome to Naman's Portfolio Terminal!",
        'Type "help" to see available commands.',
        ''
    ]);
    const [input, setInput] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === '`') {
                e.preventDefault();
                setOpen((prev) => !prev);
            }
            if (e.key === 'Escape' && open) {
                setOpen(false);
            }
        },
        [open]
    );

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    useEffect(() => {
        if (open && inputRef.current) {
            inputRef.current.focus();
        }
    }, [open]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [lines]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        const newLines = [...lines, `$ ${input}`];

        if (cmd === 'clear') {
            setLines([]);
        } else if (cmd === 'exit') {
            setOpen(false);
        } else if (COMMANDS[cmd]) {
            newLines.push(COMMANDS[cmd]);
            setLines(newLines);
        } else if (cmd) {
            newLines.push(
                `command not found: ${cmd}. Type "help" for available commands.`
            );
            setLines(newLines);
        } else {
            setLines(newLines);
        }

        setInput('');
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div
                className="w-full max-w-2xl mx-4 bg-card border border-border rounded-lg shadow-2xl overflow-hidden"
                style={{ boxShadow: '0 0 40px hsl(153 100% 50% / 0.15)' }}
            >
                {/* Title bar */}
                <div className="flex items-center justify-between px-4 py-2 bg-secondary border-b border-border">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-destructive" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                        naman@portfolio:~
                    </span>
                    <button
                        onClick={() => setOpen(false)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X size={14} />
                    </button>
                </div>

                {/* Terminal body */}
                <div
                    ref={scrollRef}
                    className="p-4 h-80 overflow-y-auto font-mono text-xs leading-relaxed"
                >
                    {lines.map((line, i) => (
                        <pre
                            key={i}
                            className={`whitespace-pre-wrap ${line.startsWith('$') ? 'text-primary' : 'text-foreground'}`}
                        >
                            {line}
                        </pre>
                    ))}

                    <form
                        onSubmit={handleSubmit}
                        className="flex items-center gap-2 mt-1"
                    >
                        <span className="text-primary">$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 bg-transparent outline-none text-foreground font-mono text-xs caret-primary"
                            autoComplete="off"
                            spellCheck={false}
                        />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TerminalEasterEgg;
