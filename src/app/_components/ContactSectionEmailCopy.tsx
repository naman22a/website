'use client';
import { useState } from 'react';
import { Copy } from 'lucide-react';

const ContactSectionEmailCopy = () => {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText('namanarora1022@gmail.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div
            onClick={copyEmail}
            className="terminal-card inline-flex items-center gap-3 cursor-pointer hover:border-primary/50 transition-colors group"
        >
            <span className="font-mono text-xs text-muted-foreground">$</span>
            <span className="font-mono text-sm text-foreground">
                echo namanarora1022@gmail.com
            </span>
            <Copy
                size={14}
                className="text-muted-foreground group-hover:text-primary transition-colors"
            />
            {copied && (
                <span className="font-mono text-xs text-primary">copied!</span>
            )}
        </div>
    );
};

export default ContactSectionEmailCopy;
