"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import "./Nav.css";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const navLinks = [
    {
        label: "Le centre",
        href: "/centre",
        emoji: "🏛️",
        sub: [
            { label: "Notre histoire", href: "/centre#histoire" },
            { label: "L'association", href: "/centre#association" },
            { label: "Les installations", href: "/centre#installations" },
            { label: "L'équipe", href: "/centre#equipe" },
        ],
    },
    {
        label: "Activités",
        href: "/activites",
        emoji: "🏇",
        sub: [
            { label: "Cours d'équitation", href: "/activites#cours" },
            { label: "Compétition", href: "/activites#competition" },
            { label: "Examens & galops", href: "/activites#galops" },
            { label: "Stages & sorties", href: "/activites#activites" },
            { label: "Équicoaching", href: "/equicoaching" },
        ],
    },
    {
        label: "Chevaux & poneys",
        href: "/chevaux",
        emoji: "🐴",
        sub: [
            { label: "Chevaux", href: "/chevaux#chevaux" },
            { label: "Poneys", href: "/chevaux#poneys" },
            { label: "Bien-être", href: "/chevaux#bien-etre" },
            { label: "L'Après SHEVA", href: "/chevaux#apres-sheva" },
        ],
    },
    {
        label: "Planning & tarifs",
        href: "/planning",
        emoji: "📅",
        sub: [
            { label: "Planning des cours", href: "/planning#planning" },
            { label: "Nos tarifs", href: "/planning#tarifs" },
            { label: "Assurance & annulations", href: "/planning#annulation" },
        ],
    },
    {
        label: "Infos pratiques",
        href: "/infos",
        emoji: "ℹ️",
        sub: [
            { label: "Contact & accès", href: "/infos#contact" },
            { label: "Fonctionnement", href: "/infos#fonctionnement" },
            { label: "Matériel", href: "/infos#materiel" },
            { label: "Inscriptions", href: "/infos#inscriptions" },
            { label: "Espace Personnel", href: "/infos#espace" },
            { label: "FAQ", href: "/infos#faq" },
        ],
    },
];

const iconProps = (active: boolean) => ({
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: active ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
});

const bottomItems = [
    {
        label: "Accueil",
        href: "/",
        icon: (active: boolean) => (
            <svg {...iconProps(active)}>
                <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5.5H5.5A1.5 1.5 0 0 1 4 19z" />
            </svg>
        ),
    },
    {
        label: "Planning & tarifs",
        href: "/planning",
        icon: (active: boolean) => (
            <svg {...iconProps(false)}>
                <rect
                    x="3.5"
                    y="5"
                    width="17"
                    height="15.5"
                    rx="3.5"
                    fill={active ? "currentColor" : "none"}
                />
                <path d="M8 3v4M16 3v4" />
                <path
                    d="M3.5 10h17"
                    stroke={active ? "white" : "currentColor"}
                />
            </svg>
        ),
    },
    {
        label: "Activités",
        href: "/activites",
        icon: (active: boolean) => (
            <svg {...iconProps(false)}>
                <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    fill={active ? "currentColor" : "none"}
                />
                <path
                    d="m15.5 8.5-2 5-5 2 2-5z"
                    stroke={active ? "white" : "currentColor"}
                    fill={active ? "white" : "none"}
                />
            </svg>
        ),
    },
    {
        label: "Mon compte",
        href: "https://cloud6.kavalog.fr/SHEVA/",
        icon: (active: boolean) => (
            <svg {...iconProps(active)}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0z" />
            </svg>
        ),
    },
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

const socials = [
    { label: "Instagram", href: "https://www.instagram.com/centreequestresheva/" },
    { label: "Facebook", href: "https://www.facebook.com/ClubSheva" },
];

const Chevron = ({ className }: { className?: string }) => (
    <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m6 9 6 6 6-6" />
    </svg>
);

const UserIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </svg>
);

export function Nav({ transparent = false }: { transparent?: boolean }) {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [openSection, setOpenSection] = useState<string | null>(null);
    const [hovered, setHovered] = useState<string | null>(null);
    const [navHidden, setNavHidden] = useState(false);

    // Barre du bas (mobile) : se cache au scroll ↓, réapparaît au scroll ↑
    useEffect(() => {
        let lastY = window.scrollY;
        let ticking = false;
        const update = () => {
            ticking = false;
            const y = window.scrollY;
            const dy = y - lastY;
            const nearBottom =
                window.innerHeight + y >= document.documentElement.scrollHeight - 24;
            if (y < 80 || nearBottom) setNavHidden(false);
            else if (dy > 6) setNavHidden(true);
            else if (dy < -6) setNavHidden(false);
            else return;
            lastY = y;
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Scroll → barre « verre » opaque
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40);
        fn();
        window.addEventListener("scroll", fn, { passive: true });
        return () => window.removeEventListener("scroll", fn);
    }, []);

    // Bloque le scroll de la page quand le menu mobile est ouvert
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        document.body.classList.toggle("nv-menu-open", menuOpen);
        return () => {
            document.body.style.overflow = "";
            document.body.classList.remove("nv-menu-open");
        };
    }, [menuOpen]);

    // Ferme le menu au changement de page
    useEffect(() => {
        setMenuOpen(false);
        setOpenSection(null);
    }, [pathname]);

    const solid = (!transparent || scrolled) && !menuOpen;
    const close = () => {
        setMenuOpen(false);
        setOpenSection(null);
    };

    return (
        <>
            {/* ═══ EN-TÊTE ═══ */}
            <header className={`nv${solid ? " is-solid" : ""}${menuOpen ? " is-menu" : ""}`}>
                <div className="nv-bar">
                    <Link href="/" onClick={close} className="nv-logo" aria-label="SHEVA — accueil">
                        <span className="nv-logo-img">
                            <Image
                                src={assetPath("/images/logos/logo-sheva.jpg")}
                                alt=""
                                width={40}
                                height={40}
                            />
                        </span>
                        <span className="nv-logo-txt">
                            <span className="nv-logo-name">SHEVA</span>
                            <span className="nv-logo-sub">Pôle équestre · Paris – Val-de-Marne</span>
                        </span>
                    </Link>

                    {/* Navigation bureau (≥1024px) */}
                    <nav className="nv-links desktop-nav" aria-label="Menu" onMouseLeave={() => setHovered(null)}>
                        {navLinks.map((link) => {
                            const active = pathname.startsWith(link.href);
                            const open = hovered === link.label;
                            return (
                                <div
                                    key={link.href}
                                    className="nv-item"
                                    onMouseEnter={() => setHovered(link.label)}
                                >
                                    <Link
                                        href={link.href}
                                        className={`nv-link${active ? " is-active" : ""}${open ? " is-open" : ""}`}
                                        aria-current={active ? "page" : undefined}
                                    >
                                        {link.label}
                                        <Chevron className="nv-chev" />
                                    </Link>
                                    {open && (
                                        <div className="nv-drop">
                                            <div className="nv-drop-panel">
                                                <p className="nv-drop-kicker">{link.label}</p>
                                                {link.sub.map((s) => (
                                                    <Link
                                                        key={s.href}
                                                        href={s.href}
                                                        className="nv-drop-link"
                                                        onClick={() => setHovered(null)}
                                                    >
                                                        {s.label}
                                                        <span aria-hidden>→</span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </nav>

                    <Link href="https://cloud6.kavalog.fr/SHEVA/" className="nv-cta desktop-nav">
                        <UserIcon />
                        Mon compte
                    </Link>
                </div>
            </header>

            {/* ═══ MENU MOBILE PLEIN ÉCRAN ═══ */}
            <div className={`nvm${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
                <div className="nvm-inner">
                    <p className="nvm-kicker">Menu</p>
                    <ul className="nvm-list">
                        {navLinks.map((link, i) => {
                            const isOpen = openSection === link.label;
                            const active = pathname.startsWith(link.href);
                            return (
                                <li
                                    key={link.href}
                                    className={`nvm-row${isOpen ? " is-open" : ""}`}
                                    style={{ transitionDelay: menuOpen ? `${0.06 + i * 0.04}s` : "0s" }}
                                >
                                    <button
                                        type="button"
                                        className="nvm-toggle"
                                        aria-expanded={isOpen}
                                        tabIndex={menuOpen ? 0 : -1}
                                        onClick={() => setOpenSection(isOpen ? null : link.label)}
                                    >
                                        <span className="nvm-num">{String(i + 1).padStart(2, "0")}</span>
                                        <span className={`nvm-label${active ? " is-active" : ""}`}>{link.label}</span>
                                        <span className="nvm-plus" aria-hidden>+</span>
                                    </button>
                                    <div className="nvm-sub">
                                        <div className="nvm-sub-inner">
                                            <Link
                                                href={link.href}
                                                onClick={close}
                                                className="nvm-chip nvm-chip-all"
                                                tabIndex={isOpen ? 0 : -1}
                                            >
                                                Tout voir →
                                            </Link>
                                            {link.sub.map((s) => (
                                                <Link
                                                    key={s.href}
                                                    href={s.href}
                                                    onClick={close}
                                                    className="nvm-chip"
                                                    tabIndex={isOpen ? 0 : -1}
                                                >
                                                    {s.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="nvm-foot">
                        <Link
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            onClick={close}
                            className="nvm-account"
                            tabIndex={menuOpen ? 0 : -1}
                        >
                            <UserIcon />
                            Mon compte
                            <span aria-hidden className="nvm-account-arrow">→</span>
                        </Link>
                        <div className="nvm-contact">
                            <a href="tel:+33143768676" tabIndex={menuOpen ? 0 : -1}>01 43 76 86 76</a>
                            <a href="mailto:sheva@sheva.fr" tabIndex={menuOpen ? 0 : -1}>sheva@sheva.fr</a>
                        </div>
                        <div className="nvm-socials">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    tabIndex={menuOpen ? 0 : -1}
                                >
                                    {s.label} ↗
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ════════════════════════════════════════
          BOTTOM NAV — mobile only, pilule flottante
          Se cache au scroll vers le bas, réapparaît au scroll vers le haut
      ════════════════════════════════════════ */}
            <nav
                aria-label="Navigation principale"
                className={`lg:hidden mnav${navHidden && !menuOpen ? " mnav--hidden" : ""}`}
            >
                <div className="mnav-pill">
                    {bottomItems.map((item) => {
                        const active =
                            !menuOpen &&
                            (item.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(item.href));
                        const external = item.href.startsWith("http");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={close}
                                aria-label={item.label}
                                aria-current={active ? "page" : undefined}
                                className={`mnav-item${active ? " is-active" : ""}`}
                                {...(external
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : {})}
                            >
                                {item.icon(active)}
                            </Link>
                        );
                    })}

                    {/* Menu / Fermer */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                        aria-expanded={menuOpen}
                        className={`mnav-item${menuOpen ? " is-active" : ""}`}
                    >
                        <svg
                            width="26"
                            height="26"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.2}
                                d={
                                    menuOpen
                                        ? "M6 18L18 6M6 6l12 12"
                                        : "M4 7h16M4 12h16M4 17h10"
                                }
                            />
                        </svg>
                    </button>
                </div>
            </nav>
        </>
    );
}
