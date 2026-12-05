"use client";

import { useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";

export type Course = {
    img: string;
    title: string;
    tags: string[];
    desc: string;
    objectives: string[];
    note?: string;
};

export type CourseGroup = {
    id: string;
    label: string;
    age: string;
    courses: Course[];
    /** Encadré « dates » affiché à côté des cours (Éveil poney) */
    dates?: { title: string; list: string[]; price: string; signup: string };
};

function CourseCard({ c }: { c: Course }) {
    const [open, setOpen] = useState(false);
    return (
        <article className={`ac-course${open ? " is-open" : ""}`}>
            <div className="ac-course-photo">
                <Image
                    src={assetPath(c.img)}
                    alt={c.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px"
                    style={{ objectFit: "cover" }}
                />
            </div>
            <div className="ac-course-body">
                <div className="ac-course-head">
                    <h4 className="ac-course-t hm-display">{c.title}</h4>
                    <button
                        type="button"
                        className="ac-plus"
                        aria-expanded={open}
                        aria-label={`${open ? "Masquer" : "Voir"} le programme : ${c.title}`}
                        onClick={() => setOpen(!open)}
                    >
                        <span aria-hidden>+</span>
                    </button>
                </div>
                <div className="ac-tags">
                    {c.tags.map((t) => (
                        <span key={t} className="ac-tag">
                            {t}
                        </span>
                    ))}
                </div>
                <p className="ac-course-d">{c.desc}</p>
                <div className="ac-course-more" hidden={!open}>
                    <p className="ac-mini">Au programme</p>
                    <ul className="ac-checks">
                        {c.objectives.map((o) => (
                            <li key={o}>{o}</li>
                        ))}
                    </ul>
                    {c.note && <p className="ac-note">{c.note}</p>}
                </div>
            </div>
        </article>
    );
}

/** Onglets par tranche d'âge + fiches de cours. */
export function CourseTabs({ groups }: { groups: CourseGroup[] }) {
    const [tab, setTab] = useState(groups[0].id);
    const g = groups.find((x) => x.id === tab) ?? groups[0];
    return (
        <div>
            <div className="ac-tabs" role="tablist" aria-label="Choisir une tranche d'âge">
                {groups.map((x) => (
                    <button
                        key={x.id}
                        type="button"
                        role="tab"
                        aria-selected={x.id === tab}
                        className={`ac-tab${x.id === tab ? " is-on" : ""}`}
                        onClick={() => setTab(x.id)}
                    >
                        <span className="ac-tab-l">{x.label}</span>
                        <span className="ac-tab-a">{x.age}</span>
                    </button>
                ))}
            </div>
            <div className="ac-courses" role="tabpanel" key={g.id}>
                {g.courses.map((c) => (
                    <CourseCard key={c.title} c={c} />
                ))}
                {g.dates && (
                    <aside className="ac-dates">
                        <p className="ac-mini ac-mini-light">Dates & fonctionnement</p>
                        <h4 className="ac-course-t hm-display">{g.dates.title}</h4>
                        <ol className="ac-dates-list">
                            {g.dates.list.map((d) => (
                                <li key={d}>{d}</li>
                            ))}
                        </ol>
                        <div className="ac-dates-info">
                            <p>
                                <strong>Tarif</strong> {g.dates.price}
                            </p>
                            <p>
                                <strong>Inscription</strong> {g.dates.signup}
                            </p>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
}
