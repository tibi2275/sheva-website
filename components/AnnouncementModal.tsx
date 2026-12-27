"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { Simulateur } from "@/components/Simulateur";
import { FestiveAnnouncement } from "@/components/noel/FestiveAnnouncement";

// ─────────────────────────────────────────────────────────────────────────────
// CONTENU DE L'ANNONCE — modifiez uniquement cette section
//
//  • id     : changez cette valeur pour forcer le modal à réapparaître
//             (même pour les utilisateurs qui l'avaient fermé)
//  • emoji  : grand emoji affiché dans l'en-tête
//  • label  : petit badge au-dessus du titre (ex: "Nouveau", "Important"…)
//  • title  : titre principal (court et percutant)
//  • body   : texte explicatif
//  • festive: true → ambiance de fêtes (neige + guirlande), sinon modal classique
//  • ctas   : liste de boutons d'action (0, 1 ou 2 boutons)
//             - 1 bouton → pleine largeur
//             - 2 boutons → côte à côte (1er = primaire orange, 2e = secondaire)
//             - href peut être interne (/activites) ou externe (https://…)
// ─────────────────────────────────────────────────────────────────────────────

export type CtaItem = {
    label: string;
    /** facultatif si `simulateur` est activé */
    href?: string;
    external?: boolean;
    /** true → le bouton ouvre le simulateur d'inscription au lieu de naviguer */
    simulateur?: boolean;
};

export type Announcement = {
    id: string;
    emoji?: string;
    image?: string;
    /** Description de l'image (habillage festif) */
    imageAlt?: string;
    /** true → habillage « fêtes » : neige et guirlande (nécessite une image) */
    festive?: boolean;
    /** Position CSS de l'image (object-position), ex: "center bottom" si le sujet est en bas de la photo */
    imagePosition?: string;
    label?: string;
    title: string;
    body: React.ReactNode;
    ctas?: CtaItem[];
};

// ★ MODIFIEZ ICI pour changer l'annonce
export const currentAnnouncement: Announcement = {
    id: "joyeuses_fetes_2026", // changez cette valeur pour forcer l'annonce à réapparaître
    festive: true, // neige et guirlande : à retirer après les fêtes
    image: "/images/Images-illustrations/carte-noel-2026-photo.jpg",
    imageAlt:
        "Joyeuses fêtes : un cheval de la SHEVA en bonnet de Noël, le club sous la neige et le père Noël au club house",
    label: "Noël 2026",
    title: "Toute l'équipe de la SHEVA vous souhaite de joyeuses fêtes !",
    body: (
        <>
            Merci de faire vivre le club, au manège, aux écuries comme au club
            house. Profitez bien de ces fêtes avec vos proches, et que 2027 vous
            apporte de beaux progrès en selle.
        </>
    ),
    ctas: [
        {
            label: "Voir la carte",
            href: assetPath("/images/Images-illustrations/carte-noel-2026.jpg"),
            external: true,
        },
    ],
};

// ─────────────────────────────────────────────────────────────────────────────

interface Props {
    announcement?: Announcement;
}

// Rendu d'un bouton CTA (interne ou externe, primaire ou secondaire)
function CtaButton({
    cta,
    primary,
    onClose,
    onSimulateur,
}: {
    cta: CtaItem;
    primary: boolean;
    onClose: () => void;
    onSimulateur: () => void;
}) {
    const href = cta.href ?? "#";
    const isExternal = cta.external || href.startsWith("http");

    const primaryStyle: React.CSSProperties = {
        display: "block",
        width: "100%",
        padding: "13px 16px",
        borderRadius: 12,
        background: "linear-gradient(135deg, #ff6b35, #f7931e)",
        color: "white",
        fontWeight: 700,
        fontSize: 14,
        textAlign: "center",
        textDecoration: "none",
        letterSpacing: "0.2px",
        boxShadow: "0 4px 16px rgba(255,107,53,0.35)",
        transition: "opacity 0.15s ease",
        cursor: "pointer",
        border: "none",
    };

    const secondaryStyle: React.CSSProperties = {
        display: "block",
        width: "100%",
        padding: "13px 16px",
        borderRadius: 12,
        background: "transparent",
        color: "rgb(45,120,128)",
        fontWeight: 700,
        fontSize: 14,
        textAlign: "center",
        textDecoration: "none",
        letterSpacing: "0.2px",
        border: "2px solid rgb(94,180,174)",
        transition: "background 0.15s ease, color 0.15s ease",
        cursor: "pointer",
    };

    const style = primary ? primaryStyle : secondaryStyle;

    const hoverIn = (e: React.MouseEvent<HTMLElement>) => {
        if (primary) {
            e.currentTarget.style.opacity = "0.88";
        } else {
            e.currentTarget.style.background = "rgba(94,180,174,0.1)";
        }
    };
    const hoverOut = (e: React.MouseEvent<HTMLElement>) => {
        if (primary) {
            e.currentTarget.style.opacity = "1";
        } else {
            e.currentTarget.style.background = "transparent";
        }
    };

    if (cta.simulateur) {
        return (
            <button
                type="button"
                onClick={onSimulateur}
                style={style}
                onMouseEnter={hoverIn}
                onMouseLeave={hoverOut}
            >
                {cta.label} →
            </button>
        );
    }

    if (isExternal) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                style={style}
                onMouseEnter={hoverIn}
                onMouseLeave={hoverOut}
            >
                {cta.label} →
            </a>
        );
    }

    return (
        <Link
            href={href}
            onClick={onClose}
            style={style}
            onMouseEnter={hoverIn}
            onMouseLeave={hoverOut}
        >
            {cta.label} →
        </Link>
    );
}

// ─────────────────────────────────────────────────────────────────────────────

export function AnnouncementModal({
    announcement = currentAnnouncement,
}: Props) {
    const [visible, setVisible] = useState(false);
    const [closing, setClosing] = useState(false);
    const [simOpen, setSimOpen] = useState(false);

    useEffect(() => {
        const key = `sheva-annonce-${announcement.id}`;
        if (!localStorage.getItem(key)) {
            const t = setTimeout(() => setVisible(true), 700);
            return () => clearTimeout(t);
        }
    }, [announcement.id]);

    const close = (permanent = true) => {
        setClosing(true);
        if (permanent) {
            localStorage.setItem(`sheva-annonce-${announcement.id}`, "1");
        }
        setTimeout(() => {
            setVisible(false);
            setClosing(false);
        }, 300);
    };

    // Ferme l'annonce puis ouvre le simulateur (le modal est au-dessus, on
    // attend la fin de son animation de sortie).
    const openSimulateur = () => {
        close();
        setTimeout(() => setSimOpen(true), 330);
    };

    const ctas = announcement.ctas ?? [];
    // 2 boutons côte à côte, sauf si un libellé est trop long pour la moitié
    // de la carte (420px) — dans ce cas on les empile en pleine largeur.
    const hasTwoCtas =
        ctas.length >= 2 && !ctas.some((c) => c.label.length > 16);

    const ctaButtons = ctas.length > 0 && (
        <div
            style={{
                display: "flex",
                flexDirection: hasTwoCtas
                    ? "row"
                    : "column",
                gap: 10,
            }}
        >
            {ctas.slice(0, 2).map((cta, i) => (
                <CtaButton
                    key={i}
                    cta={cta}
                    primary={i === 0}
                    onClose={close}
                    onSimulateur={openSimulateur}
                />
            ))}
        </div>
    );

    return (
        <>
            {/* Portal sur <body> : sans ça le drawer passerait sous le menu */}
            {simOpen &&
                createPortal(
                    <Simulateur isOpen onClose={() => setSimOpen(false)} />,
                    document.body,
                )}

            {visible && announcement.festive && announcement.image && (
                <FestiveAnnouncement
                    image={announcement.image}
                    imageAlt={announcement.imageAlt ?? ""}
                    label={announcement.label}
                    title={announcement.title}
                    body={announcement.body}
                    actions={ctaButtons}
                    closing={closing}
                    onClose={() => close(false)}
                    onDismiss={() => close()}
                />
            )}

            {visible && !(announcement.festive && announcement.image) && (
                <>
                    <style>{`
                @keyframes backdropIn {
                    from { opacity: 0; }
                    to   { opacity: 1; }
                }
                @keyframes cardIn {
                    from { opacity: 0; transform: scale(0.92) translateY(16px); }
                    to   { opacity: 1; transform: scale(1) translateY(0); }
                }
                @keyframes backdropOut {
                    from { opacity: 1; }
                    to   { opacity: 0; }
                }
                @keyframes gaugePop {
                    0%   { transform: scale(1); }
                    45%  { transform: scale(1.18); }
                    100% { transform: scale(1); }
                }
                @keyframes cardOut {
                    from { opacity: 1; transform: scale(1) translateY(0); }
                    to   { opacity: 0; transform: scale(0.94) translateY(12px); }
                }
            `}</style>

                    {/* Backdrop */}
                    <div
                        onClick={() => close()}
                        style={{
                            position: "fixed",
                            inset: 0,
                            zIndex: 300,
                            background: "rgba(15,23,42,0.55)",
                            backdropFilter: "blur(6px)",
                            WebkitBackdropFilter: "blur(6px)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "20px 16px",
                            animation: closing
                                ? "backdropOut 0.3s ease forwards"
                                : "backdropIn 0.35s ease forwards",
                        }}
                    >
                        {/* Card */}
                        <div
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                width: "100%",
                                maxWidth: 420,
                                maxHeight: "90svh",
                                borderRadius: 24,
                                overflow: "hidden",
                                overflowY: "auto",
                                background: "white",
                                boxShadow:
                                    "0 32px 80px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.08)",
                                animation: closing
                                    ? "cardOut 0.3s ease forwards"
                                    : "cardIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                                position: "relative",
                            }}
                        >
                            {/* ── En-tête ──────────────────────────────── */}
                            <div
                                style={{
                                    position: "relative",
                                    overflow: "hidden",
                                    ...(announcement.image
                                        ? { height: 190 }
                                        : {
                                              background:
                                                  "linear-gradient(135deg, rgb(94,180,174) 0%, rgb(69,144,150) 60%, rgb(45,120,128) 100%)",
                                              padding: "24px 28px 20px",
                                              textAlign: "center" as const,
                                          }),
                                }}
                            >
                                {/* Photo d'illustration */}
                                {announcement.image && (
                                    <>
                                        <Image
                                            src={assetPath(announcement.image)}
                                            alt={announcement.title}
                                            fill
                                            style={{
                                                objectFit: "cover",
                                                objectPosition:
                                                    announcement.imagePosition ??
                                                    "center",
                                            }}
                                            sizes="420px"
                                            priority
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background:
                                                    "linear-gradient(to bottom, rgba(45,120,128,0.15) 0%, rgba(20,50,55,0.78) 100%)",
                                            }}
                                        />
                                    </>
                                )}

                                {/* Cercles décoratifs (uniquement sans photo) */}
                                {!announcement.image && (
                                    <>
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: -40,
                                                right: -40,
                                                width: 160,
                                                height: 160,
                                                borderRadius: "50%",
                                                background:
                                                    "rgba(255,255,255,0.07)",
                                                pointerEvents: "none",
                                            }}
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                bottom: -30,
                                                left: -30,
                                                width: 120,
                                                height: 120,
                                                borderRadius: "50%",
                                                background:
                                                    "rgba(255,255,255,0.06)",
                                                pointerEvents: "none",
                                            }}
                                        />
                                    </>
                                )}

                                <div
                                    style={
                                        announcement.image
                                            ? {
                                                  position: "absolute",
                                                  inset: 0,
                                                  display: "flex",
                                                  flexDirection: "column",
                                                  alignItems: "center",
                                                  justifyContent: "flex-end",
                                                  padding: "0 28px 18px",
                                                  textAlign: "center",
                                              }
                                            : undefined
                                    }
                                >
                                    {/* Badge label */}
                                    {announcement.label && (
                                        <span
                                            style={{
                                                display: "inline-block",
                                                padding: "4px 12px",
                                                borderRadius: 20,
                                                background:
                                                    "rgba(255,255,255,0.2)",
                                                border: "1px solid rgba(255,255,255,0.3)",
                                                color: "white",
                                                fontSize: 11,
                                                fontWeight: 700,
                                                letterSpacing: "0.8px",
                                                textTransform: "uppercase",
                                                marginBottom: announcement.image
                                                    ? 10
                                                    : 14,
                                            }}
                                        >
                                            {announcement.label}
                                        </span>
                                    )}

                                    {/* Emoji */}
                                    {announcement.emoji && (
                                        <div
                                            style={{
                                                fontSize: announcement.image
                                                    ? 34
                                                    : 40,
                                                lineHeight: 1,
                                                marginBottom: 4,
                                            }}
                                        >
                                            {announcement.emoji}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* ── Contenu ───────────────────────────────── */}
                            <div style={{ padding: "28px 28px 32px" }}>
                                <h2
                                    style={{
                                        fontSize: 20,
                                        fontWeight: 800,
                                        color: "rgb(15,23,42)",
                                        margin: "0 0 12px",
                                        lineHeight: 1.3,
                                        letterSpacing: "-0.2px",
                                    }}
                                >
                                    {announcement.title}
                                </h2>
                                <p
                                    style={{
                                        fontSize: 14,
                                        color: "#4b5563",
                                        lineHeight: 1.75,
                                        margin: "0 0 24px",
                                    }}
                                >
                                    {announcement.body}
                                </p>

                                {/* CTAs — 1 bouton : pleine largeur / 2 boutons : côte à côte */}
                                {ctaButtons}

                                {/* Fermer définitivement */}
                                <button
                                    onClick={() => close()}
                                    style={{
                                        display: "block",
                                        width: "100%",
                                        marginTop: 12,
                                        padding: "10px",
                                        borderRadius: 10,
                                        border: "none",
                                        background: "transparent",
                                        color: "#9ca3af",
                                        fontSize: 13,
                                        cursor: "pointer",
                                        transition: "color 0.15s ease",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.color =
                                            "#374151")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.color =
                                            "#9ca3af")
                                    }
                                >
                                    Ne plus afficher
                                </button>
                            </div>

                            {/* Bouton ✕ coin */}
                            <button
                                onClick={() => close(false)}
                                aria-label="Fermer"
                                style={{
                                    position: "absolute",
                                    top: 14,
                                    right: 14,
                                    width: 32,
                                    height: 32,
                                    borderRadius: "50%",
                                    border: "none",
                                    background: "rgba(255,255,255,0.2)",
                                    color: "white",
                                    fontSize: 15,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    backdropFilter: "blur(4px)",
                                    transition: "background 0.15s ease",
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.background =
                                        "rgba(255,255,255,0.32)")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.background =
                                        "rgba(255,255,255,0.2)")
                                }
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
