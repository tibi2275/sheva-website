"use client";

import { useState } from "react";
import Link from "next/link";
import { REPRISES_BY_LEVEL, getMount } from "@/lib/planning-data";
import { Sheet } from "@/components/sheet/Sheet";

const ACCOUNT = "https://cloud6.kavalog.fr/SHEVA/";

type Reprise = (typeof REPRISES_BY_LEVEL)[string][number];
type Quiz = { question: string; okLabel: string; koLabel: string; okLevel: string | null; koLevel: string | null; okNext: number | null; koNext: number | null }[];

// ─── QUIZ PONEY ───────────────────────────────────────────────────────────────
const PONEY_QUIZ: Quiz = [
    { question: "Est-ce que tu sais trotter seul(e), sans aide ?", okLabel: "Oui", koLabel: "Non / je débute", okNext: 1, koNext: null, okLevel: null, koLevel: "debutant" },
    { question: "Est-ce que tu sais galoper quelques foulées ?", okLabel: "Oui", koLabel: "Pas encore", okNext: 2, koNext: null, okLevel: null, koLevel: "bronze" },
    { question: "Tu contrôles les 3 allures et tu as déjà sauté 1 ou 2 obstacles ?", okLabel: "Oui", koLabel: "Pas vraiment", okNext: 3, koNext: null, okLevel: null, koLevel: "bronze" },
    { question: "Tu es autonome sur les 3 allures et tu enchaînes 2-3 obstacles ?", okLabel: "Oui", koLabel: "Non, pas encore", okNext: null, koNext: null, okLevel: "or", koLevel: "argent" },
];

// ─── QUIZ CHEVAL ──────────────────────────────────────────────────────────────
const CHEVAL_QUIZ: Quiz = [
    { question: "Tu sais trotter enlevé et t'arrêter seul(e) ?", okLabel: "Oui", koLabel: "Non", okNext: 1, koNext: null, okLevel: null, koLevel: "debutant_cheval" },
    { question: "Tu sais galoper et tu as déjà sauté un petit obstacle ?", okLabel: "Oui", koLabel: "Non", okNext: 2, koNext: null, okLevel: null, koLevel: "galop1" },
    { question: "Tu as une bonne position et tu es à l'aise pour diriger au pas et au trot ?", okLabel: "Oui", koLabel: "Non", okNext: 3, koNext: null, okLevel: null, koLevel: "galop2" },
    { question: "Tu es autonome et tu fais du travail latéral au pas et tu es à l'aise sur des obstacles isolés ?", okLabel: "Oui", koLabel: "Non", okNext: 4, koNext: null, okLevel: null, koLevel: "galop3" },
    { question: "Tu travailles l'incurvation et la cession à la jambe au pas et tu as déjà enchainé quelques obstacles ?", okLabel: "Oui", koLabel: "Non", okNext: 5, koNext: null, okLevel: null, koLevel: "galop4" },
    { question: "Tu fais de la cession à la jambe au trot et saute sans problème un parcours d'obstacles entier?", okLabel: "Oui", koLabel: "Non", okNext: 6, koNext: null, okLevel: null, koLevel: "galop5" },
    { question: "Tu travailles l'épaule en dedans, tu te détends de façon autonome et peut enchainer un parcours complet à 80cm ?", okLabel: "Oui", koLabel: "Non", okNext: null, koNext: null, okLevel: "galop7", koLevel: "galop6" },
];

const PONEY_LEVELS = [
    { val: "baby_rep", label: "Baby", sub: "4-6 ans" },
    { val: "debutant", label: "Débutant" },
    { val: "bronze", label: "Galop Bronze" },
    { val: "argent", label: "Galop Argent" },
    { val: "or", label: "Galop Or" },
];
const CHEVAL_LEVELS = [
    { val: "debutant_cheval", label: "Débutant", sub: "Galop 0" },
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ val: `galop${n}`, label: `Galop ${n}` })),
];

const LEVEL_LABELS: Record<string, string> = {
    baby_rep: "Baby",
    debutant: "Poney Débutant",
    bronze: "Galop Bronze",
    argent: "Galop Argent",
    or: "Galop Or",
    debutant_cheval: "Cheval Débutant",
    galop1: "Galop 1",
    galop2: "Galop 2",
    galop3: "Galop 3",
    galop4: "Galop 4",
    galop5: "Galop 5",
    galop6: "Galop 6",
    galop7: "Galop 7",
};

type Mount = "poney" | "cheval" | "baby";
type FinderStep =
    | { type: "knowLevel" }
    | { type: "knowMount" }
    | { type: "knowMountLevel"; mount: "poney" | "cheval" }
    | { type: "unknownAge" }
    | { type: "unknownMorpho"; age: number }
    | { type: "quizPoney"; qIndex: number }
    | { type: "quizCheval"; qIndex: number }
    | { type: "result"; level: string; mount: Mount };

const STEP_TITLES: Record<FinderStep["type"], string> = {
    knowLevel: "Trouver ma reprise",
    knowMount: "Poney ou cheval ?",
    knowMountLevel: "Mon niveau",
    unknownAge: "Mon âge",
    unknownMorpho: "Ma morphologie",
    quizPoney: "Petit test à poney",
    quizCheval: "Petit test à cheval",
    result: "Ta reprise",
};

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

function Option({ badge, title, desc, accent, onClick }: { badge: string; title: string; desc?: string; accent?: boolean; onClick: () => void }) {
    return (
        <button type="button" className={`sh-option${accent ? " is-accent" : ""}`} onClick={onClick}>
            <span className="sh-option-badge">{badge}</span>
            <span>
                <span className="sh-option-t">{title}</span>
                {desc && <span className="sh-option-d">{desc}</span>}
            </span>
            <span className="sh-option-arrow" aria-hidden>
                →
            </span>
        </button>
    );
}

export function TrouverReprise({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [history, setHistory] = useState<FinderStep[]>([{ type: "knowLevel" }]);
    const [ageInput, setAgeInput] = useState("");
    const [heightInput, setHeightInput] = useState("");
    const [weightInput, setWeightInput] = useState("");
    const step = history[history.length - 1];

    const push = (s: FinderStep) => setHistory((h) => [...h, s]);
    const back = () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
    const reset = () => setHistory([{ type: "knowLevel" }]);

    // À la fermeture, on repart de zéro pour la prochaine ouverture
    const close = () => {
        reset();
        setAgeInput("");
        setHeightInput("");
        setWeightInput("");
        onClose();
    };

    if (!isOpen) return null;

    // Progression approximative
    const progress =
        step.type === "result"
            ? 1
            : step.type === "quizPoney"
              ? 0.35 + (step.qIndex / PONEY_QUIZ.length) * 0.6
              : step.type === "quizCheval"
                ? 0.35 + (step.qIndex / CHEVAL_QUIZ.length) * 0.6
                : Math.min(0.3, history.length * 0.1);

    const answer = (quiz: Quiz, kind: "quizPoney" | "quizCheval", qIndex: number, ok: boolean) => {
        const q = quiz[qIndex];
        const level = ok ? q.okLevel : q.koLevel;
        const next = ok ? q.okNext : q.koNext;
        const mount = kind === "quizPoney" ? "poney" : "cheval";
        if (level) push({ type: "result", level, mount });
        else if (next !== null) push({ type: kind, qIndex: next });
    };

    let body: React.ReactNode = null;
    let footer: React.ReactNode = null;

    if (step.type === "knowLevel") {
        body = (
            <div className="sh-step">
                <div>
                    <p className="sh-q">Tu connais déjà ton niveau&nbsp;?</p>
                    <p className="sh-help">On t&apos;aide à trouver les reprises qui te correspondent dans le planning de la saison.</p>
                </div>
                <div className="sh-options">
                    <Option badge="✓" title="Oui, je connais mon niveau" desc="Je choisis mon galop et je vois les créneaux" onClick={() => push({ type: "knowMount" })} />
                    <Option badge="?" accent title="Non, je veux le découvrir" desc="Quelques questions rapides pour l'estimer" onClick={() => push({ type: "unknownAge" })} />
                </div>
            </div>
        );
    }

    if (step.type === "knowMount") {
        body = (
            <div className="sh-step">
                <p className="sh-q">Tu montes à poney ou à cheval&nbsp;?</p>
                <div className="sh-options">
                    <Option badge="P" title="Poney" desc="Baby, débutant, galops Bronze / Argent / Or" onClick={() => push({ type: "knowMountLevel", mount: "poney" })} />
                    <Option badge="C" title="Cheval" desc="Débutant (Galop 0) à Galop 7" onClick={() => push({ type: "knowMountLevel", mount: "cheval" })} />
                </div>
            </div>
        );
    }

    if (step.type === "knowMountLevel") {
        const levels = step.mount === "poney" ? PONEY_LEVELS : CHEVAL_LEVELS;
        body = (
            <div className="sh-step">
                <p className="sh-q">Quel est ton niveau&nbsp;?</p>
                <div className="sh-chips">
                    {levels.map((l) => (
                        <button
                            key={l.val}
                            type="button"
                            className="sh-chip"
                            onClick={() => push({ type: "result", level: l.val, mount: l.val === "baby_rep" ? "baby" : step.mount })}
                        >
                            {l.label}
                            {"sub" in l && l.sub ? <span style={{ opacity: 0.6, fontWeight: 500 }}> · {l.sub}</span> : null}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    if (step.type === "unknownAge") {
        const age = parseInt(ageInput);
        const valid = age >= 4 && age <= 99;
        const go = () => {
            const mt = getMount(age);
            if (mt === "baby") push({ type: "result", level: "baby_rep", mount: "baby" });
            else if (mt === "poney") push({ type: "quizPoney", qIndex: 0 });
            else if (mt === "cheval") push({ type: "quizCheval", qIndex: 0 });
            else push({ type: "unknownMorpho", age });
        };
        body = (
            <div className="sh-step">
                <div>
                    <p className="sh-q">Quel âge as-tu&nbsp;?</p>
                    <p className="sh-help">Ou l&apos;âge du cavalier à inscrire.</p>
                </div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (valid) go();
                    }}
                >
                    <div className="sh-input-wrap">
                        <input className="sh-input" type="number" inputMode="numeric" min={4} max={99} placeholder="Ex : 8" aria-label="Âge" value={ageInput} onChange={(e) => setAgeInput(e.target.value)} autoFocus />
                        <span className="sh-input-unit">ans</span>
                    </div>
                </form>
                {age > 0 && age < 4 && (
                    <div className="sh-hint">
                        Les reprises commencent à 4 ans. Pour les 3-4 ans, découvrez l&apos;<strong>éveil poney</strong> sur la page Activités.
                    </div>
                )}
            </div>
        );
        footer = (
            <button type="button" className="sh-btn sh-btn-primary" disabled={!valid} onClick={go}>
                Continuer →
            </button>
        );
    }

    if (step.type === "unknownMorpho") {
        const h = parseInt(heightInput),
            w = parseInt(weightInput);
        const valid = h >= 100 && h <= 220 && w >= 20 && w <= 150;
        const go = () => {
            const mt = getMount(step.age, h, w);
            push(mt === "poney" ? { type: "quizPoney", qIndex: 0 } : { type: "quizCheval", qIndex: 0 });
        };
        body = (
            <div className="sh-step">
                <div>
                    <p className="sh-q">Ta taille et ton poids&nbsp;?</p>
                    <p className="sh-help">À {step.age} ans, poney ou cheval dépend de la morphologie.</p>
                </div>
                <div className="sh-grid-2">
                    <div className="sh-input-wrap">
                        <input className="sh-input" type="number" inputMode="numeric" placeholder="152" aria-label="Taille en cm" value={heightInput} onChange={(e) => setHeightInput(e.target.value)} />
                        <span className="sh-input-unit">cm</span>
                    </div>
                    <div className="sh-input-wrap">
                        <input className="sh-input" type="number" inputMode="numeric" placeholder="40" aria-label="Poids en kg" value={weightInput} onChange={(e) => setWeightInput(e.target.value)} />
                        <span className="sh-input-unit">kg</span>
                    </div>
                </div>
            </div>
        );
        footer = (
            <button type="button" className="sh-btn sh-btn-primary" disabled={!valid} onClick={go}>
                Continuer →
            </button>
        );
    }

    if (step.type === "quizPoney" || step.type === "quizCheval") {
        const quiz = step.type === "quizPoney" ? PONEY_QUIZ : CHEVAL_QUIZ;
        const q = quiz[step.qIndex];
        body = (
            <div className="sh-step" key={`${step.type}-${step.qIndex}`}>
                <div>
                    <p className="sh-quiz-n">
                        Question {step.qIndex + 1} · {step.type === "quizPoney" ? "poney" : "cheval"}
                    </p>
                    <p className="sh-q">{q.question}</p>
                </div>
                <div className="sh-yesno">
                    <button type="button" onClick={() => answer(quiz, step.type as "quizPoney", step.qIndex, true)}>
                        <span className="sh-yesno-i">✓</span>
                        {q.okLabel}
                    </button>
                    <button type="button" className="is-no" onClick={() => answer(quiz, step.type as "quizPoney", step.qIndex, false)}>
                        <span className="sh-yesno-i">✕</span>
                        {q.koLabel}
                    </button>
                </div>
                <p className="sh-note">Réponds honnêtement : le niveau sera de toute façon confirmé par l&apos;enseignant.</p>
            </div>
        );
    }

    if (step.type === "result") {
        const base = REPRISES_BY_LEVEL[step.level] ?? [];
        const perfKey = step.level === "galop7" ? "perf_g7" : step.level === "galop6" ? "perf_g6" : null;
        const perf = perfKey ? (REPRISES_BY_LEVEL[perfKey] ?? []) : [];
        const label = LEVEL_LABELS[step.level] ?? step.level;
        body = (
            <div className="sh-step">
                <div className="sh-result">
                    <p className="sh-result-k">Niveau recommandé</p>
                    <p className="sh-result-v is-text">{label}</p>
                    <p className="sh-result-s">
                        {step.mount === "baby" ? "Éveil équestre à poney · séances de 30 min" : step.mount === "poney" ? "Reprises à poney" : "Reprises à cheval"}
                    </p>
                </div>

                {base.length > 0 ? (
                    <div className="sh-field">
                        <span className="sh-label">
                            {base.length} créneau{base.length > 1 ? "x" : ""} dans la semaine
                        </span>
                        <div className="sh-days">
                            {groupByDay(base).map((d) => (
                                <div key={d.day} className="sh-day">
                                    <span className="sh-day-n">{d.day}</span>
                                    <div className="sh-slots">
                                        {d.items.map((r) => (
                                            <span key={r.id} className="sh-slot is-static">
                                                <span className="sh-slot-t">{r.time}</span>
                                                <span className="sh-slot-l">{lieuLabel(r)}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="sh-hint">Aucun créneau trouvé pour ce niveau. Contacte-nous pour plus d&apos;infos.</div>
                )}

                {perf.length > 0 && (
                    <div className="sh-field">
                        <span className="sh-label">Aussi possible : perfectionnement 1h30</span>
                        <div className="sh-days">
                            {groupByDay(perf).map((d) => (
                                <div key={d.day} className="sh-day">
                                    <span className="sh-day-n">{d.day}</span>
                                    <div className="sh-slots">
                                        {d.items.map((r) => (
                                            <span key={r.id} className="sh-slot is-static">
                                                <span className="sh-slot-t">{r.time}</span>
                                                <span className="sh-slot-l">{lieuLabel(r)}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <p className="sh-note">Créneaux sous réserve de places disponibles au moment de l&apos;inscription en ligne.</p>
            </div>
        );
        footer = (
            <div className="sh-actions" style={{ width: "100%" }}>
                <a href={ACCOUNT} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn-primary sh-btn-full">
                    S&apos;inscrire en ligne →
                </a>
                <div style={{ display: "flex", gap: 10 }}>
                    <Link href="/planning#planning" className="sh-btn sh-btn-line" style={{ flex: 1 }} onClick={close}>
                        Voir le planning
                    </Link>
                    <button type="button" className="sh-btn sh-btn-line" style={{ flex: 1 }} onClick={reset}>
                        Recommencer
                    </button>
                </div>
            </div>
        );
    }

    return (
        <Sheet
            kicker="Trouver ma reprise"
            title={STEP_TITLES[step.type]}
            subtitle={step.type === "knowLevel" ? "Ton niveau et tes créneaux en moins d'une minute" : undefined}
            progress={progress}
            onClose={close}
            onBack={history.length > 1 ? back : undefined}
            footer={footer}
            scrollKey={history.length}
        >
            {body}
        </Sheet>
    );
}
