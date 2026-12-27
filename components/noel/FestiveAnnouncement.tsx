"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import "./festive.css";

// Habillage « fêtes » du modal d'annonce : nuit, neige et guirlande lumineuse.
// S'active avec  festive: true  dans l'annonce (components/AnnouncementModal.tsx).

const BULB_COLORS = ["#f7931e", "#5eb4ae", "#ffffff", "#e8501a"];
// Position des 3 ampoules dans un feston de 353 × 120
const BULBS = [
    { x: 78, y: 77 },
    { x: 177, y: 98 },
    { x: 276, y: 77 },
];
const SWAG_W = 353.5;

function Bulbs({ swag, lightsOnly = false }: { swag: number; lightsOnly?: boolean }) {
    return BULBS.map((b, i) => {
        const n = swag * BULBS.length + i;
        const color = BULB_COLORS[n % BULB_COLORS.length];
        return (
            <g key={i} transform={`translate(${b.x} ${b.y})`}>
                {!lightsOnly && <rect x="-4" y="-18" width="8" height="9" rx="1.5" fill="#e6efee" />}
                <g className="fst-bulb" style={{ animationDelay: `${-(n % 4) * 0.6}s` }}>
                    <circle r="30" fill={color} opacity="0.18" />
                    <circle r="19" fill={color} opacity="0.35" />
                    <ellipse rx="7.5" ry="11" fill={color} />
                </g>
            </g>
        );
    });
}

/** Guirlande suspendue en haut de l'écran */
function Garland() {
    return (
        <div className="fst-garland" aria-hidden>
            {Array.from({ length: 12 }, (_, s) => (
                <svg key={s} viewBox="0 0 353.5 130">
                    <path d="M0 11 Q176.75 151 353.5 11" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth="2.5" />
                    <Bulbs swag={s} />
                </svg>
            ))}
        </div>
    );
}

/** Ampoules animées, calées sur la guirlande déjà imprimée sur la carte */
function CardLights() {
    return (
        <svg className="fst-lights" viewBox="0 0 1414 904" aria-hidden>
            {[0, 1, 2, 3].map((s) => (
                <g key={s} transform={`translate(${s * SWAG_W} 0)`}>
                    <Bulbs swag={s} lightsOnly />
                </g>
            ))}
        </svg>
    );
}

// Valeurs dispersées mais fixes : le rendu reste pur
const spread = (i: number, k: number) => (((i + 1) * k) % 1 + 1) % 1;

function Snow({ count, seed, front = false }: { count: number; seed: number; front?: boolean }) {
    return (
        <div className={front ? "fst-snow is-front" : "fst-snow"} aria-hidden>
            {Array.from({ length: count }, (_, j) => {
                const i = j + seed;
                const size = 3 + spread(i, 0.7548) * 6;
                const duration = 16 - size + spread(i, 0.5698) * 5;
                return (
                    <span
                        key={j}
                        style={
                            {
                                left: `${spread(i, 0.618034) * 100}%`,
                                width: size,
                                height: size,
                                opacity: 0.45 + spread(i, 0.3247) * 0.5,
                                animationDuration: `${duration}s`,
                                animationDelay: `${-spread(i, 0.4142) * duration}s`,
                                "--drift": `${(spread(i, 0.2361) - 0.5) * 140}px`,
                                "--rest": `${spread(i, 0.8191) * 100}vh`,
                            } as CSSProperties
                        }
                    />
                );
            })}
        </div>
    );
}

export function FestiveAnnouncement({
    image,
    imageAlt,
    label,
    title,
    body,
    actions,
    closing,
    onClose,
    onDismiss,
}: {
    image: string;
    imageAlt: string;
    label?: string;
    title: string;
    body: ReactNode;
    actions?: ReactNode;
    closing: boolean;
    /** Ferme pour cette visite */
    onClose: () => void;
    /** Ferme et ne réaffiche plus */
    onDismiss: () => void;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        cardRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, []);

    return (
        <div className={closing ? "fst-backdrop is-closing" : "fst-backdrop"} onClick={onDismiss}>
            <Snow count={46} seed={0} />
            <Garland />
            <div
                ref={cardRef}
                className="fst-card"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                tabIndex={-1}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="fst-scroll">
                    <div className="fst-media">
                        <Image src={assetPath(image)} alt={imageAlt} fill sizes="560px" priority />
                        <CardLights />
                    </div>
                    <div className="fst-body">
                        {label && <p className="fst-label">{label}</p>}
                        <h2 className="fst-title">{title}</h2>
                        <div className="fst-text">{body}</div>
                        {actions}
                        <button type="button" className="fst-dismiss" onClick={onDismiss}>
                            Ne plus afficher
                        </button>
                    </div>
                </div>
                <button type="button" className="fst-close" onClick={onClose} aria-label="Fermer">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            </div>
            <Snow count={14} seed={46} front />
        </div>
    );
}
