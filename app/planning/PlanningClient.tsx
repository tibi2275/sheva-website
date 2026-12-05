"use client";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { useState, useEffect, type ReactNode } from "react";
import { assetPath } from "@/lib/assetPath";
import { TrouverReprise } from "@/components/TrouverReprise";
import { Simulateur } from "@/components/Simulateur";
import { Reveal } from "@/components/home/Reveal";
import PlanningHebdo from "./PlanningHebdo";
import { COTISATIONS } from "@/lib/planning-data";
import { SAISON, SAISON_DEBUT, SAISON_FIN } from "@/lib/theme";
import { PageHero } from "@/components/PageHero";
import "@/components/home/home.css";
import "@/components/centre/centre.css";
import "@/components/planning/planning.css";

// ─── DONNÉES ──────────────────────────────────────────────────────────────────

// Vacances scolaires
// `pdf` (facultatif) : planning des reprises de vacances, affiché sous les dates
const VACANCES: {
    nom: string;
    detail?: string;
    dates: string;
    type: string;
    pdf?: string;
}[] = [
    { nom: "Reprise des cours", dates: "Le 24 août 2026", type: "normal" },
    {
        nom: "Vacances de Toussaint",
        detail: "reprises normales",
        dates: "Du 19 octobre au 1 novembre 2026",
        type: "normal",
    },
    {
        nom: "Vacances de Noël",
        detail: "reprises de vacances",
        dates: "Du 21 décembre 2026 au 3 janvier 2027",
        type: "vacances",
        pdf: "/PDF_docs/Reprises_Vacances_Noel_2026-2027.pdf",
    },
    {
        nom: "Vacances d'hiver",
        detail: "reprises de vacances",
        dates: "Du 8 février au 21 février 2027",
        type: "vacances",
        // pdf: "/PDF_docs/Reprises Vacances Hiver 2026.pdf")},
    },
    {
        nom: "Vacances de printemps",
        detail: "reprises de vacances",
        dates: "Du 5 avril au 18 avril 2027",
        type: "vacances",
    },
    {
        nom: "Vacances d'été",
        detail: "fin des reprises",
        dates: "À partir du 4 juillet",
        type: "fin",
    },
];

// Forfaits calendrier
const FORFAITS_CAL = [
    {
        nom: "Forfait Annuel",
        badges: ["39 séances", "+6 vacances"],
        dates: "Du 24 août 2026 au 4 juillet 2027",
    },
    {
        nom: "Forfait 1er Semestre",
        badges: ["20 séances", "+2 vacances"],
        dates: "Du 25 août 2026 au 24 janvier 2027",
    },
    {
        nom: "Forfait 2nd Semestre",
        badges: ["19 séances", "+4 vacances"],
        dates: "Du 25 janvier au 4 juillet 2027",
    },
];

// ─── PLANNING HEBDOMADAIRE ────────────────────────────────────────────────────
// Données centralisées dans lib/planning-data.ts — modifiez-les là-bas.

// ─── TARIFS ────────────────────────────────────────────────────────────────────
// Pour chaque forfait :
//   annuel  : prix annuel + nb de séances incluses (hors vacances)
//   s1      : forfait 1er semestre (sep → jan) — plus long
//   s2      : forfait 2nd semestre (jan → juin)
// Les séances vacances (ex: +6 annuel, +4 S1, +2 S2) sont en supplément.
// Mettez null pour les prix encore à définir.
const TARIFS_FORFAITS: {
    categorie: string;
    icon: string;
    items: {
        nom: string;
        desc: string;
        badge: string;
        note?: string;
        annuel: { prix: number | null; seances: string };
        s1: { prix: number | null; seances: string };
        s2: { prix: number | null; seances: string };
    }[];
}[] = [
    {
        categorie: "Poney",
        icon: "🐴",
        items: [
            {
                nom: "Baby (4-6 ans)",
                desc: "Éveil équestre, séances de 30 min",
                badge: "Poney",
                note: "Pas de cours pendant les vacances",
                annuel: { prix: 537, seances: "39 séances" },
                s1: { prix: null, seances: "" },
                s2: { prix: null, seances: "" },
            },
            {
                nom: "Poney Débutant",
                desc: "Apprentissage des bases à poney",
                badge: "Poney",
                note: "Pas de cours pendant les vacances",
                annuel: { prix: 671, seances: "39 séances" },
                s1: { prix: 396, seances: "20 séances" },
                s2: { prix: 376, seances: "19 séances" },
            },
            {
                nom: "Poney (Bronze/Argent/Or)",
                desc: "Perfectionnement niveau poney",
                badge: "Poney",
                annuel: { prix: 895, seances: "39 + 6 vacances" },
                s1: { prix: 503, seances: "20 + 2 vacances" },
                s2: { prix: 526, seances: "19 + 4 vacances" },
            },
        ],
    },
    {
        categorie: "Cheval",
        icon: "🐎",
        items: [
            {
                nom: "Cheval -16 ans",
                desc: "Équitation cheval pour les jeunes",
                badge: "Cheval",
                annuel: { prix: 1042, seances: "39 + 6 vacances" },
                s1: { prix: 586, seances: "20 + 2 vacances" },
                s2: { prix: 612, seances: "19 + 4 vacances" },
            },
            {
                nom: "Cheval +16 ans",
                desc: "Équitation cheval pour les adultes",
                badge: "Cheval",
                annuel: { prix: 1108, seances: "39 + 6 vacances" },
                s1: { prix: 623, seances: "20 + 2 vacances" },
                s2: { prix: 651, seances: "19 + 4 vacances" },
            },
            {
                nom: "Perfectionnement 1h30",
                desc: "Cours 1h30 pour G6-G7",
                badge: "Perf.",
                annuel: { prix: 1241, seances: "39 + 6 vacances" },
                s1: { prix: null, seances: "" },
                s2: { prix: null, seances: "" },
            },
        ],
    },
];

// COTISATIONS importées depuis lib/planning-data.ts

const TARIFS_ACTIVITES = [
    {
        categorie: "Séance à l'unité",
        items: [
            { nom: "Heure isolée adhérent", cheval: "26 €", poney: "22 €" },
            {
                nom: "Heure passager (non-adhérent)",
                cheval: "30 €",
                poney: "26 €",
            },
        ],
    },
    {
        categorie: "Stages",
        items: [
            { nom: "Obstacle / MSO", cheval: "38 €", poney: "28 €" },
            {
                nom: "Dressage / éthologie / travail à pied",
                cheval: "32 €",
                poney: "26 €",
            },
            { nom: "Longe / Longues rênes", cheval: "25 €", poney: "—" },
        ],
    },
    {
        categorie: "Passage d'examens",
        items: [
            { nom: "Théorie + pratiques G1-G4", cheval: "40 €", poney: "-" },
            { nom: "Théorie + pratiques G5-G7", cheval: "59 €", poney: "—" },
            { nom: "Théorie + pratiques Poney", cheval: "-", poney: "35€" },
            { nom: "Préparation examens", cheval: "40 €", poney: "30 €" },
        ],
    },
    {
        categorie: "Concours",
        items: [
            { nom: "1 tour (dressage/CSO)", cheval: "48 €*", poney: "35 €*" },
            { nom: "2 tours (dressage/CSO)", cheval: "18 €*", poney: "15 €*" },
            { nom: "Concours interne", cheval: "42 €", poney: "32 €" },
        ],
    },
    {
        categorie: "Autres",
        items: [
            { nom: "Challenge annuel", cheval: "190 €", poney: "136 €" },
            { nom: "Challenge équifun", cheval: "—", poney: "80 €" },
            {
                nom: "Éveil poney (3-4 ans)",
                cheval: "—",
                poney: "120 € + 29 € licence",
            },
        ],
    },
];

// REPRISES_BY_LEVEL, FORFAITS_PRICING importés depuis lib/planning-data.ts

const CGV = "/PDF_docs/Conditions Generales de Vente.pdf";

const NOTES = [
    {
        title: "Inscriptions en ligne",
        text: "Inscriptions et désinscriptions depuis votre espace personnel. L'annulation est obligatoire en cas d'imprévu.",
    },
    {
        title: "Délai d'annulation",
        text: "Annulation possible jusqu'à 24h avant la reprise. Au-delà, aucun bon n'est généré (prévenez-nous quand même).",
    },
    {
        title: "Bons de récupération",
        text: "Une annulation à temps génère un bon de récupération. Maximum 6 bons par an. Inscriptions en ligne.",
    },
    {
        title: "Bons vacances",
        text: "Les bons dédiés aux vacances sont uniquement utilisables pendant les vacances scolaires.",
    },
];

const ENGAGEMENTS = [
    "Consultez les CGV pour les conditions de vente complètes.",
    "Aucun remboursement des forfaits, cotisation et licence, quelle que soit la raison d'interruption.",
    "Aucun remboursement en cas d'abandon en cours d'année.",
    "Conseil : forfait semestriel recommandé pour les jeunes cavaliers débutants.",
    "Le choix du niveau sans validation SHEVA est sous la responsabilité de l'adhérent.",
    "Activités ponctuelles : pas de remboursement si annulation < 48h. Si ≥ 48h : remboursement ou avoir avec frais.",
];

const COTIS_ROWS = [
    { label: "Cotisation adhérent -16 ans", val: COTISATIONS.under16 },
    { label: "Cotisation adhérent +16 ans", val: COTISATIONS.over16 },
    { label: "Licence FFE -18 ans", val: COTISATIONS.licenceUnder18 },
    { label: "Licence FFE +18 ans", val: COTISATIONS.licenceOver18 },
];

const SLOTS = [
    { key: "annuel" as const, label: "Annuel", sub: "août → juillet" },
    { key: "s1" as const, label: "1er semestre", sub: "août → jan" },
    { key: "s2" as const, label: "2nd semestre", sub: "jan → juillet" },
];

// ─── PETITS COMPOSANTS ────────────────────────────────────────────────────────

function Head({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
    return (
        <Reveal>
            <div className="ct-head">
                <div>
                    <h2 className="hm-h2 hm-display">{title}</h2>
                    {lead && <p className="ct-lead">{lead}</p>}
                </div>
                {children}
            </div>
        </Reveal>
    );
}

function PdfLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
    return (
        <a href={assetPath(href)} target="_blank" rel="noopener noreferrer" className={`hm-btn pl-btn-line${light ? " is-light" : ""}`}>
            {children} <span className="pl-pdf">PDF</span>
        </a>
    );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE
// ═══════════════════════════════════════════════════════════════════════════════

export default function PlanningClient() {
    const [simOpen, setSimOpen] = useState(false);
    const [finderOpen, setFinderOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<"forfaits" | "activites">("forfaits");

    useEffect(() => {
        document.body.style.overflow = simOpen || finderOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [simOpen, finderOpen]);

    return (
        <>
            <Nav transparent />
            <main className="pl-page">
                {/* ── HERO ── */}
                <PageHero
                    crumbs={[{ label: "Planning & Tarifs" }]}
                    title="Planning & Tarifs"
                    subtitle="Retrouvez les horaires de toutes nos reprises et nos tarifs adaptés à tous les niveaux."
                    image="/images/Images-illustrations/planning-illustration.JPG"
                    imagePosition="center 40%"
                    actions={
                        <>
                            <button type="button" className="pg-btn pg-btn-primary" onClick={() => setFinderOpen(true)}>
                                Trouver ma reprise
                            </button>
                            <button type="button" className="pg-btn pg-btn-glass" onClick={() => setSimOpen(true)}>
                                Simuler mon inscription
                            </button>
                        </>
                    }
                    links={[
                        { label: "Planning", href: "#planning" },
                        { label: "Calendrier", href: "#calendrier" },
                        { label: "Tarifs", href: "#tarifs" },
                        { label: "Annulation", href: "#annulation" },
                    ]}
                />

                {/* ── PLANNING ── */}
                <section id="planning" className="ct-sec">
                    <div className="hm-wrap">
                        <Head
                            title="Planning des reprises"
                            lead={
                                <>
                                    <strong>Saison {SAISON}</strong> : du {SAISON_DEBUT} au {SAISON_FIN}. Filtrez par niveau pour voir vos créneaux.
                                </>
                            }
                        >
                            <PdfLink href="/PDF_docs/Planning_Hebdo_SHEVA_vdef.pdf">Planning hebdo</PdfLink>
                        </Head>

                        <Reveal delay={60}>
                            <p className="pl-note">
                                <span className="pl-note-k">Note</span>
                                Les derniers cours de la saison 2025-2026 ont lieu la semaine du 29 juin au 5 juillet.
                            </p>
                        </Reveal>

                        <Reveal delay={100}>
                            <div className="pl-hebdo">
                                <PlanningHebdo />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── CALENDRIER ── */}
                <section id="calendrier" className="ct-sec ct-sec-mist">
                    <div className="hm-wrap">
                        <Head title={`Calendrier ${SAISON}`} lead="Les vacances scolaires et les dates de chaque forfait, d'un coup d'œil." />

                        <div className="pl-cal">
                            <Reveal delay={80}>
                                <div className="pl-card">
                                    <p className="pl-kicker">Vacances scolaires</p>
                                    <ol className="pl-timeline">
                                        {VACANCES.map((v) => (
                                            <li key={v.nom} className={`is-${v.type}`}>
                                                <span className="pl-tl-dot" aria-hidden />
                                                <div className="pl-tl-body">
                                                    <p className="pl-tl-t">
                                                        {v.nom}
                                                        {v.detail && <span className="pl-tl-tag">{v.detail}</span>}
                                                    </p>
                                                    <p className="pl-tl-d">{v.dates}</p>
                                                    {v.pdf && (
                                                        <a href={assetPath(v.pdf)} target="_blank" rel="noopener noreferrer" className="pl-tl-pdf">
                                                            Planning des reprises <span className="pl-pdf">PDF</span>
                                                        </a>
                                                    )}
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </Reveal>

                            <Reveal delay={120}>
                                <div className="pl-cal-side">
                                    <p className="pl-kicker">Les forfaits</p>
                                    {FORFAITS_CAL.map((f, i) => (
                                        <div key={f.nom} className={`pl-forfait${i === 0 ? " is-main" : ""}`}>
                                            <p className="pl-forfait-t hm-display">{f.nom}</p>
                                            <p className="pl-forfait-d">{f.dates}</p>
                                            <div className="pl-forfait-b">
                                                {f.badges.map((b) => (
                                                    <span key={b}>{b}</span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="pl-points">
                                        <p className="pl-kicker pl-kicker-orange">Points importants</p>
                                        <ul className="pl-list">
                                            <li>Planning spécial pendant les vacances scolaires (hors Toussaint).</li>
                                            <li>Inscriptions aux reprises de vacances sur votre espace personnel.</li>
                                            <li>Les bons vacances ne s&apos;utilisent pas hors vacances.</li>
                                        </ul>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                        <Reveal delay={100}>
                            <h3 className="pl-sub hm-display">Informations importantes</h3>
                        </Reveal>
                        <div className="pl-notes">
                            {NOTES.map((n, i) => (
                                <Reveal key={n.title} delay={100 + i * 40}>
                                    <div className="pl-notecard">
                                        <span className="pl-notecard-n hm-display">{String(i + 1).padStart(2, "0")}</span>
                                        <p className="pl-notecard-t">{n.title}</p>
                                        <p className="pl-notecard-d">{n.text}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                        <Reveal delay={120}>
                            <p className="pl-more">
                                Toutes les informations importantes à connaître avant de vous inscrire sont disponibles dans la page{" "}
                                <Link href="/infos" className="faq-link">
                                    Infos pratiques
                                </Link>
                                .
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* ── TARIFS ── */}
                <section id="tarifs" className="ct-sec">
                    <div className="hm-wrap">
                        <Head
                            title="Nos tarifs"
                            lead={
                                <>
                                    Tarifs valables pour la saison {SAISON}. Consultez nos{" "}
                                    <a href={assetPath(CGV)} target="_blank" rel="noopener noreferrer" className="faq-link">
                                        CGV
                                    </a>{" "}
                                    pour les conditions de remboursement.
                                </>
                            }
                        >
                            <button type="button" className="hm-btn hm-btn-primary" onClick={() => setSimOpen(true)}>
                                Simuler mon tarif <span className="hm-arrow">→</span>
                            </button>
                        </Head>

                        <Reveal delay={60}>
                            <div className="pl-tabs" role="tablist" aria-label="Type de tarifs">
                                {[
                                    { id: "forfaits" as const, label: "Forfaits & cotisations" },
                                    { id: "activites" as const, label: "Activités ponctuelles" },
                                ].map((t) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeTab === t.id}
                                        className={`pl-tab${activeTab === t.id ? " is-on" : ""}`}
                                        onClick={() => setActiveTab(t.id)}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>
                        </Reveal>

                        {activeTab === "forfaits" && (
                            <div className="pl-panel">
                                <p className="pl-updated">Tarifs des forfaits, cotisations et licences. Mis à jour 10/04/2026.</p>

                                {TARIFS_FORFAITS.map((cat) => (
                                    <div key={cat.categorie} className="pl-cat">
                                        <h3 className="pl-cat-t hm-display">{cat.categorie}</h3>
                                        <div className="pl-prices">
                                            {cat.items.map((item) => (
                                                <div key={item.nom} className={`pl-price is-${cat.categorie.toLowerCase()}`}>
                                                    <div className="pl-price-head">
                                                        <p className="pl-price-t hm-display">{item.nom}</p>
                                                        <p className="pl-price-d">{item.desc}</p>
                                                        {item.note && <p className="pl-price-note">{item.note}</p>}
                                                    </div>
                                                    <ul className="pl-slots">
                                                        {SLOTS.map((s) => {
                                                            const slot = item[s.key];
                                                            const none = slot.prix === null;
                                                            return (
                                                                <li key={s.key} className={none ? "is-none" : ""}>
                                                                    <span className="pl-slot-l">
                                                                        {s.label}
                                                                        <small>{none ? s.sub : slot.seances}</small>
                                                                    </span>
                                                                    <span className="pl-slot-p hm-display">{none ? "—" : `${slot.prix} €`}</span>
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}

                                <div className="pl-cat">
                                    <h3 className="pl-cat-t hm-display">Cotisation & licence <span className="pl-cat-tag">à ajouter</span></h3>
                                    <div className="pl-cotis">
                                        {COTIS_ROWS.map((r) => (
                                            <div key={r.label} className="pl-cotis-i">
                                                <span className="pl-cotis-v hm-display">{r.val} €</span>
                                                <span className="pl-cotis-l">{r.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="pl-grid-2">
                                    <div className="pl-card">
                                        <p className="pl-kicker">Réductions familiales</p>
                                        <div className="pl-discounts">
                                            <div>
                                                <span className="pl-discount-v hm-display">−50 %</span>
                                                <span>3ème membre, sur la cotisation</span>
                                            </div>
                                            <div>
                                                <span className="pl-discount-v hm-display">−75 %</span>
                                                <span>4ème membre et +, sur la cotisation</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pl-card">
                                        <p className="pl-kicker">Paiement</p>
                                        <ul className="pl-list">
                                            <li>
                                                En ligne <strong>1× ou 4× sans frais</strong> (min. 500 €)
                                            </li>
                                            <li>
                                                Ou acompte CB + 1 ou 2 chèques à remettre rapidement à la SHEVA (datés au jour du règlement, à l&apos;ordre de « SHEVA », avec le nom du cavalier inscrit au dos ; encaissés fin août et fin octobre 2026).
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "activites" && (
                            <div className="pl-panel">
                                <p className="pl-updated">
                                    Tarifs des activités ponctuelles, stages et animations. Mis à jour 10/04/2026.
                                </p>
                                <div className="pl-acts">
                                    {TARIFS_ACTIVITES.map((cat) => (
                                        <div key={cat.categorie} className="pl-act">
                                            <h3 className="pl-act-t hm-display">{cat.categorie}</h3>
                                            <table className="pl-table">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Prestation</th>
                                                        <th scope="col">Cheval</th>
                                                        <th scope="col">Poney</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {cat.items.map((it) => (
                                                        <tr key={it.nom}>
                                                            <td>{it.nom}</td>
                                                            <td>{it.cheval}</td>
                                                            <td>{it.poney}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ))}
                                </div>
                                <p className="pl-foot">
                                    * Tarifs hors engagement et frais kilométriques pour les concours.{" "}
                                    <Link href="/activites" className="faq-link">
                                        Voir toutes les activités →
                                    </Link>
                                </p>
                            </div>
                        )}

                        <Reveal delay={80}>
                            <div className="pl-docs">
                                <PdfLink href="/PDF_docs/Tarifs_SHEVA_2026-2027.pdf">Tarifs 2026-2027</PdfLink>
                                <PdfLink href={CGV}>Conditions générales de vente</PdfLink>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── ANNULATION & ASSURANCE ── */}
                <section id="annulation" className="ct-sec ct-asso">
                    <div className="hm-wrap">
                        <Head
                            title="Annulation & assurance"
                            lead="Les règles d'engagement de la SHEVA, et l'assurance annulation facultative proposée par notre partenaire."
                        />
                        <div className="pl-grid-2 pl-annul">
                            <Reveal delay={80}>
                                <div className="pl-dark-card">
                                    <p className="pl-kicker">Engagements & règles SHEVA</p>
                                    <ul className="pl-list pl-list-light">
                                        {ENGAGEMENTS.map((t) => (
                                            <li key={t}>{t}</li>
                                        ))}
                                    </ul>
                                    <div className="pl-dark-actions">
                                        <PdfLink href={CGV} light>
                                            CGV
                                        </PdfLink>
                                    </div>
                                </div>
                            </Reveal>

                            <Reveal delay={120}>
                                <div className="pl-dark-card">
                                    <p className="pl-kicker">Assurance annulation (facultative)</p>
                                    <p className="pl-dark-p">
                                        Notre partenaire <strong>Helmett/Generali</strong> propose une assurance annulation facultative à la souscription (payante), directement depuis votre espace membre, en <strong>2 étapes</strong> :
                                    </p>
                                    <ol className="pl-steps">
                                        <li>
                                            <span className="pl-step-n hm-display">1</span>
                                            <p>Souscrivez à l&apos;assurance en même temps que l&apos;achat de votre forfait. Il n&apos;est pas possible de souscrire après.</p>
                                        </li>
                                        <li>
                                            <span className="pl-step-n hm-display">2</span>
                                            <p>
                                                Renvoyez par mail, scanné, le bulletin d&apos;adhésion à la SHEVA (
                                                <a href="mailto:comptasheva@gmail.com">comptasheva@gmail.com</a>) au plus tard le <strong>01/09</strong>.
                                            </p>
                                        </li>
                                    </ol>
                                    <ul className="pl-list pl-list-light">
                                        <li>En cas d&apos;annulation, le remboursement est géré exclusivement par Helmett/Generali : la SHEVA ne procède à aucun remboursement.</li>
                                        <li>Les garanties prennent effet le 1ᵉʳ septembre : tout événement survenu entre la date d&apos;inscription et le 1ᵉʳ septembre est exclu.</li>
                                        <li>Consultez attentivement la notice d&apos;information (garanties & exclusions) avant de souscrire.</li>
                                    </ul>
                                    <p className="pl-warn">
                                        <strong>Forfait semestriel :</strong> le tarif de l&apos;assurance reste identique à celui d&apos;un forfait annuel.
                                    </p>
                                    <div className="pl-dark-actions">
                                        <PdfLink href="/PDF_docs/Notice_information_ANNULATION_FORFAIT_CLUB_2026-2027.pdf" light>
                                            Notice assurance
                                        </PdfLink>
                                        <PdfLink href="/PDF_docs/bulletin_adhesion_assu.pdf" light>
                                            Bulletin d&apos;adhésion
                                        </PdfLink>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* ── CTA ── */}
                <section className="pl-cta-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="pl-cta">
                                <div>
                                    <h2 className="hm-display">Prêt à nous rejoindre&nbsp;?</h2>
                                    <p>
                                        Consultez notre{" "}
                                        <Link href="/infos#faq">FAQ</Link> pour toutes vos questions sur les inscriptions.
                                    </p>
                                </div>
                                <div className="pl-cta-actions">
                                    <button type="button" className="hm-btn ct-btn-white" onClick={() => setSimOpen(true)}>
                                        Simuler mon tarif <span className="hm-arrow">→</span>
                                    </button>
                                    <Link href="/infos#contact" className="hm-btn hm-btn-glass">
                                        Nous contacter
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </main>
            <Footer />

            <Simulateur isOpen={simOpen} onClose={() => setSimOpen(false)} />
            <TrouverReprise isOpen={finderOpen} onClose={() => setFinderOpen(false)} />
        </>
    );
}
