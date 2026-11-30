import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

type LayoutProps = { children: ReactNode; savedCount: number };

export default function Layout({ children,savedCount }: LayoutProps){
    return (
        <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 leading-relaxed">
            <Navbar savedCount={savedCount}/>
            <main className="mx-auto w-[90%] max-w-6xl flex-1 space-y-5 py-6 sm:py-9">
                {children}
            </main>
            <Footer/>
        </div>
    )
}
