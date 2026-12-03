"use client";

import { useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import "./HorseGrid.css";

export type Horse = {
    name: string;
    img?: string;
    nickname?: string;
    year?: string;
    age?: string;
    level?: string;
    breed?: string;
    color?: string;
    height?: string;
    bio?: string;
    instagram?: string;
};

export type CardVariant = "depliant" | "identite";

// Niveau → famille de couleur (bande, pastille, filtre)
type Tone = "g03" | "g45" | "g67" | "pbronze" | "pargent" | "por" | "tous" | "na";

function toneOf(level?: string): Tone {
    const l = (level ?? "").toLowerCase();
    if (!l) return "na";
    if (l.includes("tous")) return "tous";
    if (l.includes("bronze")) return "pbronze";
    if (l.includes("argent")) return "pargent";
    if (l.includes(" or")) return "por";
    if (/\b0\b|0 -|0-/.test(l)) return "g03";
    if (l.includes("4")) return "g45";
    if (l.includes("6")) return "g67";
    return "na";
}

const FILTERS: Record<"cheval" | "poney", { tone: Tone | "all"; label: string }[]> = {
    cheval: [
        { tone: "all", label: "Tous" },
        { tone: "g03", label: "Galop 0 à 3" },
        { tone: "g45", label: "Galop 4 & 5" },
        { tone: "g67", label: "Galop 6 & 7" },
    ],
    poney: [
        { tone: "all", label: "Tous" },
        { tone: "tous", label: "Tous niveaux" },
        { tone: "pbronze", label: "Bronze et +" },
        { tone: "pargent", label: "Argent et +" },
        { tone: "por", label: "Or" },
    ],
};

function LevelPill({ level }: { level?: string }) {
    return (
        <span className={`hg-pill hg-t-${toneOf(level)}`}>
            {level ?? "Niveau à préciser"}
        </span>
    );
}

function InstagramLink({ href }: { href: string }) {
    return (
        <a className="hg-insta" href={href} target="_blank" rel="noopener noreferrer">
            Suivre sur Instagram →
        </a>
    );
}

function Photo({ horse }: { horse: Horse }) {
    return (
        <div className="hg-photo">
            {horse.img ? (
                <Image
                    src={assetPath(horse.img)}
                    alt={horse.name}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px"
                    style={{ objectFit: "cover" }}
                />
            ) : (
                <span className="hg-photo-empty">Photo à venir</span>
            )}
        </div>
    );
}

// ── Piste « Dépliant » ──────────────────────────────────────────────────────
function CardDepliant({ horse }: { horse: Horse }) {
    const [open, setOpen] = useState(false);
    const meta = [horse.breed, horse.color, horse.year && `né en ${horse.year}`, horse.height]
        .filter(Boolean)
        .join(" · ");
    return (
        <article className={`hg-card hg-dep${open ? " is-open" : ""}`}>
            <Photo horse={horse} />
            <div className="hg-body">
                <div className="hg-head">
                    <div>
                        <h3 className="hg-name">{horse.name}</h3>
                        {horse.nickname && <p className="hg-nick">« {horse.nickname} »</p>}
                    </div>
                    {horse.bio && (
                        <button
                            type="button"
                            className="hg-plus"
                            aria-expanded={open}
                            aria-label={`${open ? "Masquer" : "Lire"} l'histoire de ${horse.name}`}
                            onClick={() => setOpen(!open)}
                        >
                            <span aria-hidden>+</span>
                        </button>
                    )}
                </div>
                <div className="hg-line">
                    <LevelPill level={horse.level} />
                    {meta && <span className="hg-meta">{meta}</span>}
                </div>
                {horse.bio && (
                    <div className="hg-bio-wrap" hidden={!open}>
                        <p className="hg-bio">{horse.bio}</p>
                        {horse.instagram && <InstagramLink href={horse.instagram} />}
                    </div>
                )}
            </div>
        </article>
    );
}

// ── Piste « Carte d'identité » ─────────────────────────────────────────────
function CardIdentite({ horse }: { horse: Horse }) {
    const [open, setOpen] = useState(false);
    const fields: [string, string | undefined][] = [
        ["Né en", horse.year ?? horse.age],
        ["Race", horse.breed],
        ["Robe", horse.color],
        ["Taille", horse.height],
    ];
    const shown = fields.filter(([, v]) => v);
    return (
        <article className={`hg-card hg-id hg-t-${toneOf(horse.level)}${open ? " is-open" : ""}`}>
            <div className="hg-id-photo">
                <Photo horse={horse} />
                <span className="hg-id-level">{horse.level ?? "Niveau à préciser"}</span>
            </div>
            <div className="hg-body">
                <p className="hg-id-kicker">Fiche signalétique</p>
                <h3 className="hg-name">{horse.name}</h3>
                {horse.nickname && <p className="hg-nick">« {horse.nickname} »</p>}
                {shown.length > 0 && (
                    <dl className="hg-id-fields">
                        {shown.map(([k, v]) => (
                            <div key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {horse.bio && (
                    <>
                        <p className="hg-bio hg-clamp">{horse.bio}</p>
                        {open && horse.instagram && <InstagramLink href={horse.instagram} />}
                        <button
                            type="button"
                            className="hg-more"
                            aria-expanded={open}
                            onClick={() => setOpen(!open)}
                        >
                            {open ? "Réduire" : "Lire la suite"}
                        </button>
                    </>
                )}
            </div>
        </article>
    );
}

export function HorseGrid({
    horses,
    kind,
    variant,
}: {
    horses: Horse[];
    kind: "cheval" | "poney";
    variant: CardVariant;
}) {
    const [filter, setFilter] = useState<Tone | "all">("all");
    const filters = FILTERS[kind].filter(
        (f) => f.tone === "all" || horses.some((h) => toneOf(h.level) === f.tone),
    );
    const list = filter === "all" ? horses : horses.filter((h) => toneOf(h.level) === filter);
    const Card = variant === "identite" ? CardIdentite : CardDepliant;

    return (
        <div>
            <div className="hg-filters" role="group" aria-label="Filtrer par niveau">
                {filters.map((f) => (
                    <button
                        key={f.tone}
                        type="button"
                        className={`hg-chip${filter === f.tone ? " is-on" : ""}`}
                        aria-pressed={filter === f.tone}
                        onClick={() => setFilter(f.tone)}
                    >
                        {f.label}
                        <span className="hg-count">
                            {f.tone === "all"
                                ? horses.length
                                : horses.filter((h) => toneOf(h.level) === f.tone).length}
                        </span>
                    </button>
                ))}
            </div>
            <div className="hg-grid">
                {list.map((h) => (
                    <Card key={h.name} horse={h} />
                ))}
            </div>
        </div>
    );
}
