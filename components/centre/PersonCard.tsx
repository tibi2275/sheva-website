"use client";

import { useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";

export type Person = {
    img?: string;
    name: string;
    role: string;
    specs?: string[];
    /** Texte de présentation (HTML simple autorisé : <br/>, <strong>) */
    bio?: string;
};

const initials = (name: string) =>
    name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("");

/** Fiche d'une personne (équipe, CA) : photo, rôle, spécialités, bio repliée derrière le « + ». */
export function PersonCard({ person }: { person: Person }) {
    const [open, setOpen] = useState(false);
    const p = person;
    return (
        <article className={`ct-person${open ? " is-open" : ""}${p.img ? "" : " no-photo"}`}>
            <div className="ct-person-photo">
                {p.img ? (
                    <Image
                        src={assetPath(p.img)}
                        alt={p.name}
                        fill
                        sizes="(max-width: 639px) 96px, 400px"
                        style={{ objectFit: "cover", objectPosition: "center 20%" }}
                    />
                ) : (
                    <span className="ct-initials" aria-hidden>
                        {initials(p.name)}
                    </span>
                )}
            </div>
            <div className="ct-person-head">
                <div>
                    <h3 className="ct-person-name hm-display">{p.name}</h3>
                    <p className="ct-person-role">{p.role}</p>
                </div>
                {p.bio && (
                    <button
                        type="button"
                        className="ct-plus"
                        aria-expanded={open}
                        aria-label={`${open ? "Masquer" : "Lire"} la présentation de ${p.name}`}
                        onClick={() => setOpen(!open)}
                    >
                        <span aria-hidden>+</span>
                    </button>
                )}
            </div>
            {p.specs && p.specs.length > 0 && (
                <div className="ct-person-specs">
                    {p.specs.map((s) => (
                        <span key={s} className="ct-tag">
                            {s}
                        </span>
                    ))}
                </div>
            )}
            {p.bio && (
                <div
                    className="ct-person-bio"
                    hidden={!open}
                    dangerouslySetInnerHTML={{ __html: p.bio }}
                />
            )}
        </article>
    );
}
