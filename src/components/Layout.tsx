import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type LayoutProps = { children: ReactNode; savedCount: number };

// Layout is used to keep navigation and the footer consistent across all Pages Router routes
export default function Layout({ children, savedCount }: LayoutProps){
    return (
        <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 leading-relaxed">
            <Navbar savedCount={ savedCount }/>
            <main className="mx-auto w-[90%] max-w-6xl flex-1 space-y-5 py-6 sm:py-9">
                { children }
            </main>
            <Footer/>
        </div>
    )
}
