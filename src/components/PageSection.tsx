import type { ReactNode } from 'react';

// This file implements a simple compound component pattern
// sugin the PageSection, Header, and Body components that are
// in this file

type SectionProps = {
    children: ReactNode;
}

function Header({ children }: SectionProps){
    return (
        <header className="mb-4">
            {children}
        </header>
    );
}

function Body({ children }: SectionProps){
    return (
        <div className="flex flex-col gap-4">
            {children}
        </div>
    );
}

export default function PageSection({ children }: SectionProps){
    return (
        <section className="rounded-xl border border-slate-700 bg-slate-800 p-5 sm:p-8">
            {children}
        </section>
    );
}

// Compound component pattern
PageSection.Header = Header;
PageSection.Body = Body;
