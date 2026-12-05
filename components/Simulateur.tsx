"use client";

import { useState, useCallback } from "react";
import {
    REPRISES_BY_LEVEL,
    FORFAITS_PRICING,
    COTISATIONS,
    getMount,
} from "@/lib/planning-data";
import { SAISON } from "@/lib/theme";
import { Sheet } from "@/components/sheet/Sheet";

const ACCOUNT = "https://cloud6.kavalog.fr/SHEVA/";

type Formule = "annuel" | "s1" | "s2";
type Reprise = (typeof REPRISES_BY_LEVEL)[string][number];

interface MemberData {
    age: string;
    height: string;
    weight: string;
    level: string;
    forfait: string;
    formule: Formule;
    reprise: string;
}

interface MemberResult {
    index: number;
    forfaitName: string;
    formuleLabel: string;
    forfaitPrice: number;
    reprise: string;
    cotisation: number;
    cotisationDiscount: number;
    licence: number;
    total: number;
}

const FORMULES: { key: Formule; label: string; sub: string }[] = [
    { key: "annuel", label: "Annuel", sub: "août → juillet" },
    { key: "s1", label: "1er semestre", sub: "août → janvier" },
    { key: "s2", label: "2nd semestre", sub: "janvier → juillet" },
];

const PONEY_LEVELS = [
    { val: "debutant", label: "Débutant" },
    { val: "bronze", label: "Galop Bronze" },
    { val: "argent", label: "Galop Argent" },
    { val: "or", label: "Galop Or" },
];
const CHEVAL_LEVELS = [
    { val: "debutant_cheval", label: "Débutant" },
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ val: `galop${n}`, label: `Galop ${n}` })),
];

const emptyMember = (): MemberData => ({
    age: "",
    height: "",
    weight: "",
    level: "",
    forfait: "",
    formule: "annuel",
    reprise: "",
});

// ─── Règles ───────────────────────────────────────────────────────────────────

function mountOf(m: MemberData) {
    return getMount(parseInt(m.age), parseInt(m.height) || undefined, parseInt(m.weight) || undefined);
}

function levelsOf(m: MemberData) {
    const mt = mountOf(m);
    if (mt === "poney") return PONEY_LEVELS;
    if (mt === "cheval") return CHEVAL_LEVELS;
    return [];
}

function forfaitsOf(m: MemberData): string[] {
    const age = parseInt(m.age);
    const mt = mountOf(m);
    if (!age || !mt) return [];
    if (mt === "baby") return ["baby"];
    if (!m.level) return [];
    if (mt === "poney") return [m.level === "debutant" ? "poney_debutant" : "poney"];
    const list = [age < 16 ? "cheval_under16" : "cheval_over16"];
    if (m.level === "galop6" || m.level === "galop7") list.push("perfectionnement");
    return list;
}

function repriseKey(m: MemberData): string | null {
    if (m.forfait === "baby") return "baby_rep";
    if (m.forfait === "poney_debutant") return "debutant";
    if (m.forfait === "poney") return m.level;
    if (m.forfait === "cheval_under16" || m.forfait === "cheval_over16") return m.level;
    if (m.forfait === "perfectionnement") return m.level === "galop6" ? "perf_g6" : "perf_g7";
    return null;
}

function repriseOf(m: MemberData): Reprise[] {
    const k = repriseKey(m);
    return k ? (REPRISES_BY_LEVEL[k] ?? []) : [];
}

function priceOf(fk: string, formule: Formule): number | null {
    const f = FORFAITS_PRICING[fk];
    if (!f) return null;
    if (formule === "annuel") return f.price;
    return f[formule] ?? null;
}

/** Complète automatiquement le forfait s'il n'y a qu'un seul choix possible */
function normalize(m: MemberData): MemberData {
    const list = forfaitsOf(m);
    let next = m;
    if (!list.includes(next.forfait)) next = { ...next, forfait: list.length === 1 ? list[0] : "", reprise: "" };
    if (next.forfait && priceOf(next.forfait, next.formule) === null) next = { ...next, formule: "annuel" };
    return next;
}

function groupByDay(list: Reprise[]) {
    const days: { day: string; items: Reprise[] }[] = [];
    for (const r of list) {
        const d = days.find((x) => x.day === r.day);
        if (d) d.items.push(r);
        else days.push({ day: r.day, items: [r] });
    }
    return days;
}

const lieuLabel = (r: Reprise) => `${r.lieu === "gm" ? "Grand" : "Petit"} manège${r.duree !== 60 ? ` · ${r.duree === 90 ? "1h30" : `${r.duree} min`}` : ""}`;

// ─── Composant ────────────────────────────────────────────────────────────────

export function Simulateur({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [step, setStep] = useState<"count" | "member" | "result">("count");
    const [members, setMembers] = useState<MemberData[]>([]);
    const [current, setCurrent] = useState(0);
    const [results, setResults] = useState<MemberResult[] | null>(null);

    const update = useCallback(
        (patch: Partial<MemberData>) => {
            setMembers((prev) => {
                const list = [...prev];
                const cur = list[current];
                let next: MemberData;
                if ("age" in patch) next = { ...emptyMember(), age: patch.age ?? "", formule: cur.formule };
                else if ("height" in patch || "weight" in patch) next = { ...cur, ...patch, level: "", forfait: "", reprise: "" };
                else if ("level" in patch) next = { ...cur, level: patch.level ?? "", forfait: "", reprise: "" };
                else if ("forfait" in patch) next = { ...cur, forfait: patch.forfait ?? "", reprise: "" };
                else next = { ...cur, ...patch };
                list[current] = normalize(next);
                return list;
            });
        },
        [current],
    );

    const reset = () => {
        setStep("count");
        setMembers([]);
        setCurrent(0);
        setResults(null);
    };

    const close = useCallback(() => {
        onClose();
    }, [onClose]);

    if (!isOpen) return null;

    const n = members.length;
    const m = members[current] ?? emptyMember();
    const age = parseInt(m.age);
    const mt = mountOf(m);
    const needsMorpho = age >= 10 && age <= 12;
    const levels = levelsOf(m);
    const forfaits = forfaitsOf(m);
    const reprises = repriseOf(m);
    const memberReady = !!m.forfait;
    const allReady = n > 0 && members.every((x) => !!x.forfait);
    const isLast = current === n - 1;

    const start = (count: number) => {
        setMembers(Array.from({ length: count }, emptyMember));
        setCurrent(0);
        setStep("member");
    };

    const calc = () => {
        const raw = members.map((x, i) => {
            const a = parseInt(x.age);
            const f = FORFAITS_PRICING[x.forfait];
            const r = repriseOf(x).find((y) => y.id === x.reprise);
            return {
                index: i + 1,
                forfaitName: f.name,
                formuleLabel: FORMULES.find((y) => y.key === x.formule)!.label,
                forfaitPrice: priceOf(x.forfait, x.formule) ?? f.price,
                reprise: r ? `${r.day} ${r.time}` : "À choisir à l'inscription",
                cotisationBase: a < 16 ? COTISATIONS.under16 : COTISATIONS.over16,
                licence: a < 18 ? COTISATIONS.licenceUnder18 : COTISATIONS.licenceOver18,
            };
        });
        // Réduction familiale : −50 % pour le 3ème membre, −75 % à partir du 4ème (sur les cotisations les moins chères)
        const order = [...raw].sort((a, b) => b.cotisationBase - a.cotisationBase).map((x) => x.index);
        const out: MemberResult[] = raw.map((x) => {
            const rank = order.indexOf(x.index);
            const disc = rank === 2 ? 0.5 : rank >= 3 ? 0.75 : 0;
            const cotisation = x.cotisationBase * (1 - disc);
            return {
                index: x.index,
                forfaitName: x.forfaitName,
                formuleLabel: x.formuleLabel,
                forfaitPrice: x.forfaitPrice,
                reprise: x.reprise,
                cotisation,
                cotisationDiscount: disc,
                licence: x.licence,
                total: cotisation + x.licence + x.forfaitPrice,
            };
        });
        setResults(out);
        setStep("result");
    };

    const back = () => {
        if (step === "result") setStep("member");
        else if (step === "member") {
            if (current > 0) setCurrent(current - 1);
            else reset();
        }
    };

    const progress = step === "count" ? 0.08 : step === "result" ? 1 : (current + 1) / (n + 1);
    const total = results?.reduce((s, r) => s + r.total, 0) ?? 0;

    // ── Contenu ──
    let body: React.ReactNode = null;
    let footer: React.ReactNode = null;

    if (step === "count") {
        body = (
            <div className="sh-step">
                <div>
                    <p className="sh-q">Combien de membres à inscrire&nbsp;?</p>
                    <p className="sh-help">
                        Réduction sur la cotisation : <strong>−50 %</strong> pour le 3ème membre, <strong>−75 %</strong> à partir du 4ème.
                    </p>
                </div>
                <div className="sh-count">
                    {[1, 2, 3, 4].map((c) => (
                        <button key={c} type="button" onClick={() => start(c)}>
                            {c >= 3 && <span className="sh-count-b">−{c === 3 ? 50 : 75} %</span>}
                            <span className="sh-count-n">{c}</span>
                            <span className="sh-count-l">{c === 1 ? "membre" : "membres"}</span>
                        </button>
                    ))}
                </div>
                <p className="sh-note">Pour plus de 4 membres, choisissez 4 et contactez-nous pour la suite.</p>
            </div>
        );
    }

    if (step === "member") {
        const price = m.forfait ? priceOf(m.forfait, m.formule) : null;
        body = (
            <div className="sh-step" key={current}>
                {n > 1 && (
                    <div className="sh-members" role="tablist" aria-label="Membres">
                        {members.map((x, i) => (
                            <button
                                key={i}
                                type="button"
                                role="tab"
                                aria-selected={i === current}
                                className={`sh-member${i === current ? " is-on" : ""}${x.forfait ? " is-done" : ""}`}
                                onClick={() => setCurrent(i)}
                            >
                                {x.forfait && i !== current && <span className="sh-member-dot" />}
                                Membre {i + 1}
                            </button>
                        ))}
                    </div>
                )}

                <div className="sh-field">
                    <label className="sh-label" htmlFor="sim-age">
                        Âge du cavalier
                    </label>
                    <div className="sh-input-wrap">
                        <input
                            id="sim-age"
                            className="sh-input"
                            type="number"
                            inputMode="numeric"
                            min={4}
                            max={99}
                            placeholder="Ex : 12"
                            value={m.age}
                            onChange={(e) => update({ age: e.target.value })}
                        />
                        <span className="sh-input-unit">ans</span>
                    </div>
                </div>

                {age > 0 && age < 4 && (
                    <div className="sh-hint">
                        Les forfaits commencent à 4 ans. Pour les 3-4 ans, découvrez l&apos;<strong>éveil poney</strong> sur la page Activités.
                    </div>
                )}

                {needsMorpho && (
                    <div className="sh-field">
                        <span className="sh-label">Taille et poids</span>
                        <p className="sh-help" style={{ margin: "-4px 0 10px" }}>
                            Entre 10 et 12 ans, poney ou cheval dépend de la morphologie.
                        </p>
                        <div className="sh-grid-2">
                            <div className="sh-input-wrap">
                                <input className="sh-input" type="number" inputMode="numeric" placeholder="145" aria-label="Taille en cm" value={m.height} onChange={(e) => update({ height: e.target.value })} />
                                <span className="sh-input-unit">cm</span>
                            </div>
                            <div className="sh-input-wrap">
                                <input className="sh-input" type="number" inputMode="numeric" placeholder="40" aria-label="Poids en kg" value={m.weight} onChange={(e) => update({ weight: e.target.value })} />
                                <span className="sh-input-unit">kg</span>
                            </div>
                        </div>
                    </div>
                )}

                {mt && age >= 4 && (
                    <div className="sh-hint">
                        <span className={`sh-hint-tag is-${mt}`}>{mt === "baby" ? "Baby" : mt === "poney" ? "Poney" : "Cheval"}</span>
                        <span>
                            {mt === "baby" ? (
                                <>Forfait <strong>Baby</strong> : éveil équestre, séances de 30 min.</>
                            ) : mt === "poney" ? (
                                <>Le cavalier montera <strong>à poney</strong>.</>
                            ) : (
                                <>Le cavalier montera <strong>à cheval</strong>.</>
                            )}
                        </span>
                    </div>
                )}

                {levels.length > 0 && (
                    <div className="sh-field">
                        <span className="sh-label">Niveau acquis</span>
                        <div className="sh-chips">
                            {levels.map((l) => (
                                <button key={l.val} type="button" className={`sh-chip${m.level === l.val ? " is-on" : ""}`} onClick={() => update({ level: l.val })}>
                                    {l.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {forfaits.length > 1 && (
                    <div className="sh-field">
                        <span className="sh-label">Forfait</span>
                        <div className="sh-options">
                            {forfaits.map((fk) => {
                                const f = FORFAITS_PRICING[fk];
                                return (
                                    <button key={fk} type="button" className={`sh-option${m.forfait === fk ? " is-on" : ""}`} onClick={() => update({ forfait: fk })}>
                                        <span className="sh-option-badge">{fk === "perfectionnement" ? "1h30" : "1h"}</span>
                                        <span>
                                            <span className="sh-option-t">{f.name}</span>
                                            <span className="sh-option-d">{f.desc}</span>
                                        </span>
                                        <span className="sh-option-r">{f.price} €</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {m.forfait && (
                    <div className="sh-field">
                        <span className="sh-label">Formule · {FORFAITS_PRICING[m.forfait].name}</span>
                        <div className="sh-seg" role="radiogroup" aria-label="Durée du forfait">
                            {FORMULES.map((fo) => {
                                const p = priceOf(m.forfait, fo.key);
                                return (
                                    <button
                                        key={fo.key}
                                        type="button"
                                        role="radio"
                                        aria-checked={m.formule === fo.key}
                                        disabled={p === null}
                                        className={m.formule === fo.key ? "is-on" : ""}
                                        onClick={() => update({ formule: fo.key })}
                                    >
                                        {fo.label}
                                        <small>{p === null ? "non proposé" : `${p} €`}</small>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="sh-note" style={{ marginTop: 8 }}>
                            {FORMULES.find((x) => x.key === m.formule)!.sub}
                            {price !== null && <> · forfait <strong>{price} €</strong>, hors cotisation et licence</>}
                        </p>
                    </div>
                )}

                {reprises.length > 0 && (
                    <div className="sh-field">
                        <span className="sh-label">Créneaux possibles · facultatif</span>
                        <p className="sh-help" style={{ margin: "-4px 0 10px" }}>
                            Pour information : le prix ne dépend pas du créneau. Sous réserve de places lors de l&apos;inscription en ligne.
                        </p>
                        <div className="sh-days">
                            {groupByDay(reprises).map((d) => (
                                <div key={d.day} className="sh-day">
                                    <span className="sh-day-n">{d.day}</span>
                                    <div className="sh-slots">
                                        {d.items.map((r) => (
                                            <button
                                                key={r.id}
                                                type="button"
                                                className={`sh-slot${m.reprise === r.id ? " is-on" : ""}`}
                                                aria-pressed={m.reprise === r.id}
                                                onClick={() => update({ reprise: m.reprise === r.id ? "" : r.id })}
                                            >
                                                <span className="sh-slot-t">{r.time}</span>
                                                <span className="sh-slot-l">{lieuLabel(r)}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
        footer = (
            <>
                <button type="button" className="sh-btn sh-btn-line" onClick={back}>
                    Retour
                </button>
                {isLast ? (
                    <button type="button" className="sh-btn sh-btn-primary" disabled={!allReady} onClick={calc}>
                        Calculer mon tarif
                    </button>
                ) : (
                    <button type="button" className="sh-btn sh-btn-ink" disabled={!memberReady} onClick={() => setCurrent(current + 1)}>
                        Membre suivant →
                    </button>
                )}
            </>
        );
    }

    if (step === "result" && results) {
        body = (
            <div className="sh-step">
                <div className="sh-result">
                    <p className="sh-result-k">Estimation totale</p>
                    <p className="sh-result-v">{total.toFixed(0)} €</p>
                    <p className="sh-result-s">
                        {results.length} membre{results.length > 1 ? "s" : ""} · saison {SAISON}
                    </p>
                </div>
                {results.map((r) => (
                    <div key={r.index} className="sh-card">
                        <div className="sh-card-head">
                            <p className="sh-card-t">Membre {r.index}</p>
                            <span className="sh-card-v">{r.total.toFixed(0)} €</span>
                        </div>
                        <ul className="sh-lines">
                            <li>
                                <span>
                                    {r.forfaitName} · {r.formuleLabel}
                                </span>
                                <strong>{r.forfaitPrice} €</strong>
                            </li>
                            <li className={r.cotisationDiscount > 0 ? "is-discount" : ""}>
                                <span>Cotisation{r.cotisationDiscount > 0 ? ` (−${r.cotisationDiscount * 100} %)` : ""}</span>
                                <strong>{r.cotisation.toFixed(0)} €</strong>
                            </li>
                            <li>
                                <span>Licence FFE</span>
                                <strong>{r.licence} €</strong>
                            </li>
                            <li className="is-muted">
                                <span>Créneau</span>
                                <strong>{r.reprise}</strong>
                            </li>
                        </ul>
                    </div>
                ))}
                <p className="sh-note">
                    Simulation indicative : les tarifs exacts sont confirmés lors de l&apos;inscription en ligne. Paiement en 1× ou 4× sans frais (min. 500 €).
                </p>
            </div>
        );
        footer = (
            <div className="sh-actions" style={{ width: "100%" }}>
                <a href={ACCOUNT} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn-primary sh-btn-full">
                    S&apos;inscrire en ligne →
                </a>
                <div style={{ display: "flex", gap: 10 }}>
                    <button type="button" className="sh-btn sh-btn-line" style={{ flex: 1 }} onClick={back}>
                        Modifier
                    </button>
                    <button type="button" className="sh-btn sh-btn-line" style={{ flex: 1 }} onClick={reset}>
                        Nouvelle simulation
                    </button>
                </div>
            </div>
        );
    }

    return (
        <Sheet
            kicker="Simulateur de tarif"
            title={step === "result" ? "Votre estimation" : step === "member" ? (n > 1 ? `Membre ${current + 1} sur ${n}` : "Le cavalier") : "Simuler mon inscription"}
            subtitle={`Estimation indicative · saison ${SAISON}`}
            progress={progress}
            onClose={close}
            onBack={step === "count" ? undefined : back}
            footer={footer}
            scrollKey={`${step}-${current}`}
        >
            {body}
        </Sheet>
    );
}
