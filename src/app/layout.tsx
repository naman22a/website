import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Naman Arora | Backend & DevOps Engineer',
    description:
        'Backend Software Engineer focused on backend systems, AI applications, and cloud infrastructure.'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
