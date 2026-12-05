"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./sheet.css";

/**
 * Panneau latéral (plein écran sur mobile) partagé par le simulateur
 * et « Trouver ma reprise ».
 */
export function Sheet({
    kicker,
    title,
    subtitle,
    progress,
    onClose,
    onBack,
    footer,
    children,
    scrollKey,
}: {
    kicker: string;
    title: string;
    subtitle?: ReactNode;
    /** 0 → 1 : barre de progression sous l'en-tête */
    progress?: number;
    onClose: () => void;
    onBack?: () => void;
    footer?: ReactNode;
    children: ReactNode;
    /** change → le contenu remonte en haut */
    scrollKey?: string | number;
}) {
    const bodyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    useEffect(() => {
        bodyRef.current?.scrollTo({ top: 0 });
    }, [scrollKey]);

    return (
        <>
            <div className="sh-overlay" onClick={onClose} aria-hidden />
            <div className="sh-panel" role="dialog" aria-modal="true" aria-label={title}>
                <header className="sh-head">
                    <div className="sh-head-row">
                        {onBack ? (
                            <button type="button" className="sh-icon" onClick={onBack} aria-label="Retour">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>
                        ) : (
                            <span className="sh-icon-spacer" />
                        )}
                        <p className="sh-kicker">{kicker}</p>
                        <button type="button" className="sh-icon" onClick={onClose} aria-label="Fermer">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>
                    <h2 className="sh-title">{title}</h2>
                    {subtitle && <p className="sh-sub">{subtitle}</p>}
                    {progress !== undefined && (
                        <div className="sh-progress" aria-hidden>
                            <span style={{ width: `${Math.max(4, Math.min(1, progress) * 100)}%` }} />
                        </div>
                    )}
                </header>
                <div className="sh-body" ref={bodyRef}>
                    {children}
                </div>
                {footer && <footer className="sh-foot">{footer}</footer>}
            </div>
        </>
    );
}
