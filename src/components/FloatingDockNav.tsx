import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from "@/lib/utils";
import { routeLoaders } from "@/lib/routeLoaders";
import VoxTitle from "./VoxHero/VoxTitle";
import "./VoxHero/VoxHero.css";
import "./voxNav.css";

const prefetchedRoutes = new Set<string>();
function prefetchRoute(path: string) {
    if (prefetchedRoutes.has(path)) return;
    const loader = routeLoaders[path as keyof typeof routeLoaders];
    if (loader) {
        prefetchedRoutes.add(path);
        loader().catch(() => prefetchedRoutes.delete(path));
    }
}

const FloatingDockNav = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const navLinks = [
        { label: "Home", path: "/" },
        { label: "Globus", path: "/globus" },
        { label: "Events", path: "/events" },
        { label: "Films", path: "/films" },
        { label: "Gallery", path: "/gallery" },
        { label: "Team", path: "/team" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        <div className="vox-nav fixed top-0 left-0 w-full h-[60px] md:h-[80px] z-50 hidden md:flex items-center px-4 md:px-8 pointer-events-none">

            {/* Left: logo on a black cut-paper chip + name on a paper label */}
            <button
                type="button"
                className="vox-nav__brand pointer-events-auto mr-auto"
                onClick={() => navigate('/')}
                aria-label="VITSION home"
            >
                <span className="vox-nav__chip">
                    <img src="/vitsion%20white.webp" alt="" draggable={false} />
                </span>
                <span className="vox-nav__name"><VoxTitle as="span" entered hoverOnly /></span>
            </button>

            {/* Center: links pasted on a torn newsprint strip */}
            <nav className="vox-nav__strip pointer-events-auto mx-auto shrink" aria-label="Main">
                <span className="vox-nav__tape vox-nav__tape--l" aria-hidden="true" />
                <span className="vox-nav__tape vox-nav__tape--r" aria-hidden="true" />
                {navLinks.map((link, i) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <button
                            key={link.label}
                            type="button"
                            onClick={() => navigate(link.path)}
                            onMouseEnter={() => prefetchRoute(link.path)}
                            onFocus={() => prefetchRoute(link.path)}
                            aria-current={isActive ? 'page' : undefined}
                            className={cn("vox-nav__link", `vox-nav__link--${i % 3}`, isActive && "is-active")}
                        >
                            <span>{link.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* Right spacer mirrors the brand so the strip stays centred */}
            <div className="hidden md:block w-8 md:w-[150px] shrink-0 ml-auto"></div>

        </div>
    );
};

export default FloatingDockNav;
