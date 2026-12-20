import Link from "next/link";
import { useRouter } from "next/router";

type NavbarProps = {
    savedCount: number;
}

export default function Navbar({ savedCount }: NavbarProps){
    const { pathname } = useRouter();

    // treat movie details as part of the Discover section
    const activePath = pathname.startsWith("/movies/") ? "/discover" : pathname;

    const links = [
        { href: "/", label: "Home" },
        { href: "/discover", label: "Discover" },
        { href: "/watchlist", label: `Watchlist (${savedCount})` },
        { href: "/account", label: "Account" },
    ];

    return (
        <header className="flex flex-col items-start gap-3 border-b border-slate-700 bg-slate-900 px-[5%] py-5
        sm:flex-row sm:items-center sm:justify-between">

            <Link href="/" className="text-2xl font-extrabold text-amber-400">
                Movie Vault
            </Link>

            <nav className="flex flex-wrap gap-4 sm:gap-5" aria-label="Main navigation">
                {
                    links.map(({ href, label }) => (
                        <Link key={ href } href={ href }
                        className={ activePath === href ? "font-semibold text-amber-400" : "hover:text-amber-300" }
                        aria-current={ pathname === href ? "page" : undefined }>
                            { label }
                        </Link>
                    ))
                }
            </nav>
        </header>
    );
}
