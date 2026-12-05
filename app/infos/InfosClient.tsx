"use client";

import { Nav } from "@/components/Nav";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { useEffect, useState, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/home/Reveal";
import { FAQ_SECTIONS } from "./faqData";
import "@/components/home/home.css";
import "@/components/centre/centre.css";
import "@/components/infos/infos.css";

const ACCOUNT = "https://cloud6.kavalog.fr/SHEVA/";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const NOTICES = [
    { label: "Notice nouveaux adhérents", href: "/PDF_docs/SHEVA_Notice_Inscription-nouveau_v1.5.pdf" },
    { label: "Notice séance d'essai", href: "/PDF_docs/SHEVA_Notice_Inscription-essai_v1.5.pdf" },
    { label: "Notice réinscriptions annuelles", href: "/PDF_docs/SHEVA_Notice_Reinscription_v1.0.pdf" },
    { label: "Règlement intérieur 2025", href: "/PDF_docs/Reglement_interieur_SHEVA_2025_v12.pdf" },
];

// days : jours JS (0 = dimanche) couverts par la ligne
const HOURS = [
    { j: "Lun, Mar, Jeu, Ven", h: "14h – 19h", days: [1, 2, 4, 5] },
    { j: "Mercredi", h: "11h – 19h", days: [3] },
    { j: "Samedi", h: "11h – 17h30", days: [6] },
    { j: "Dimanche", h: "11h – 15h30", days: [0] },
];

const EMAILS = [
    { label: "Renseignements généraux", email: "sheva@sheva.fr" },
    { label: "Espace en ligne", email: "shevaweb@sheva.fr" },
    { label: "Comptabilité & factures", email: "comptasheva@gmail.com" },
    { label: "Licences FFE", email: "licence@sheva.fr" },
    { label: "Conseil d'administration", email: "ca@sheva.fr" },
];

const TRANSPORTS = [
    { tag: "RER", title: "RER D", desc: "Gare Créteil Pompadour — 10-15 min de Paris" },
    { tag: "M8", title: "Métro ligne 8", desc: "Créteil-Université puis TVM, ou Créteil-L'Échat puis bus O1/O2" },
    { tag: "BUS", title: "Bus", desc: "Lignes TVM, 393, O1, O2 — Arrêt Pompadour" },
    { tag: "P", title: "Voiture", desc: "Via A86, D86, N406 — Parking gratuit au PIDS" },
];

const KEY_FIGURES = [
    { v: "45", l: "semaines par saison, fin août → début juillet" },
    { v: "39", l: "reprises standards dans un forfait annuel" },
    { v: "10-11", l: "cavaliers maximum par reprise" },
    { v: "4", l: "semaines par cycle : mise en selle, dressage, mise en selle obstacle, obstacle" },
];

const NEW_RIDERS = [
    { date: "6 mai", text: "Réunion d'informations en visioconférence (passée)", link: { href: "/PDF_docs/reunion_info_2026.pdf", label: "Voir la présentation" } },
    { date: "11 mai", text: "Ouverture des inscriptions aux séances d'essai, depuis l'espace en ligne (créez d'abord votre compte)" },
    { date: "24 mai", text: "Séances d'essai fortement conseillées (30 €, 55 min, pour les non-débutants)" },
    { date: "25 mai", text: "Inscriptions prioritaires (après une séance d'essai)" },
    { date: "26 mai", text: "Inscriptions ouvertes à tous" },
];

const REINSCRIPTIONS = [
    { date: "11 mai", hour: "13h", label: "Reprises Cheval G5-G7" },
    { date: "12 mai", hour: "13h", label: "Reprises Cheval G0-G4" },
    { date: "13 mai", hour: "13h", label: "Reprises Poney tous niveaux" },
];

const SPACE_FEATURES = [
    { title: "Mes cours", items: ["Se désinscrire de ses reprises", "Gérer ses récupérations", "S'inscrire à des reprises isolées", "Consulter son historique de monte"] },
    { title: "Administratif", items: ["Modifier ses informations", "Acheter ses forfaits", "Consulter compte et factures", "Payer en ligne de façon sécurisée"] },
    { title: "Activités", items: ["S'inscrire aux stages", "S'inscrire aux concours internes", "S'inscrire aux examens galops", "Participer aux animations"] },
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

function Card({ title, kicker, children, className = "" }: { title: string; kicker?: string; children: ReactNode; className?: string }) {
    return (
        <div className={`if-card ${className}`}>
            {kicker && <p className="if-kicker">{kicker}</p>}
            <h3 className="if-card-t hm-display">{title}</h3>
            {children}
        </div>
    );
}

const Icon = {
    phone: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
    ),
    mail: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m4 7 8 6 8-6" />
        </svg>
    ),
    pin: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
        </svg>
    ),
    user: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="8" r="4" />
            <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
        </svg>
    ),
};

// ─── FAQ ──────────────────────────────────────────────────────────────────────

function Faq() {
    const [cat, setCat] = useState<string>("all");
    const [open, setOpen] = useState<string | null>(null);
    const sections = cat === "all" ? FAQ_SECTIONS : FAQ_SECTIONS.filter((s) => s.id === cat);
    return (
        <div>
            <div className="if-faq-cats" role="group" aria-label="Filtrer les questions">
                <button type="button" className={`if-chip${cat === "all" ? " is-on" : ""}`} aria-pressed={cat === "all"} onClick={() => setCat("all")}>
                    Toutes
                </button>
                {FAQ_SECTIONS.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        className={`if-chip${cat === s.id ? " is-on" : ""}`}
                        aria-pressed={cat === s.id}
                        onClick={() => setCat(s.id)}
                    >
                        {s.short}
                    </button>
                ))}
            </div>
            <div className="if-faq">
                {sections.map((s) => (
                    <div key={s.id} className="if-faq-group">
                        <h3 className="if-faq-gt hm-display">{s.title}</h3>
                        {s.items.map((it, i) => {
                            const key = `${s.id}-${i}`;
                            const isOpen = open === key;
                            return (
                                <div key={key} className={`if-q${isOpen ? " is-open" : ""}`}>
                                    <button type="button" className="if-q-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : key)}>
                                        <span>{it.q}</span>
                                        <span className="if-q-plus" aria-hidden>+</span>
                                    </button>
                                    {isOpen && <div className="if-q-a">{it.a}</div>}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function InfosClient() {
    const [noticesOpen, setNoticesOpen] = useState(false);
    const [today, setToday] = useState<number | null>(null);

    useEffect(() => setToday(new Date().getDay()), []);
    useEffect(() => {
        if (!noticesOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNoticesOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [noticesOpen]);

    const quick = [
        { label: "Appeler", sub: "01 43 76 86 76", href: "tel:+33143768676", icon: Icon.phone },
        { label: "Écrire", sub: "sheva@sheva.fr", href: "mailto:sheva@sheva.fr", icon: Icon.mail },
        { label: "Itinéraire", sub: "Créteil (94)", href: "https://www.google.com/maps/search/?api=1&query=SHEVA+P%C3%B4le+%C3%A9questre+Paris+Val-de-Marne", icon: Icon.pin, ext: true },
        { label: "Mon compte", sub: "Espace en ligne", href: ACCOUNT, icon: Icon.user, ext: true, accent: true },
    ];

    return (
        <>
            <Nav transparent />
            <PageHero
                crumbs={[{ label: "Informations pratiques" }]}
                title="Informations Pratiques"
                subtitle="Tout ce que vous devez savoir : contact, accès, fonctionnement et modalités d'inscription."
                image="/images/Images-illustrations/centre-illustration.avif"
                imagePosition="center 60%"
                links={[
                    { label: "Contact & accès", href: "#contact" },
                    { label: "Fonctionnement", href: "#fonctionnement" },
                    { label: "Matériel", href: "#materiel" },
                    { label: "Inscriptions", href: "#inscriptions" },
                    { label: "Espace personnel", href: "#espace" },
                    { label: "FAQ", href: "#faq" },
                ]}
                extraLinks={
                    <button type="button" className="pg-chip" onClick={() => setNoticesOpen(true)}>
                        Notices
                    </button>
                }
            />

            <main>
                {/* ── Raccourcis ── */}
                <section className="ct-stats-sec">
                    <div className="hm-wrap">
                        <div className="if-quick">
                            {quick.map((q) => (
                                <a
                                    key={q.label}
                                    href={q.href}
                                    className={`if-quick-a${q.accent ? " is-accent" : ""}`}
                                    {...(q.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                >
                                    <span className="if-quick-i">{q.icon}</span>
                                    <span className="if-quick-l">{q.label}</span>
                                    <span className="if-quick-s">{q.sub}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CONTACT & ACCÈS ── */}
                <section id="contact" className="ct-sec">
                    <div className="hm-wrap">
                        <Head title="Contact & accès" lead="Au cœur du Parc Interdépartemental des Sports de Choisy, à 20 minutes de Châtelet." />
                        <Reveal delay={100}>
                            <div className="if-contact">
                                <Card title="Pôle équestre SHEVA" kicker="Adresse" className="if-addr">
                                    <p className="if-addr-txt">
                                        Parc Interdépartemental des Sports Paris Val-de-Marne (PIDS)
                                        <br />
                                        Chemin des Bœufs, 94000 Créteil
                                    </p>
                                    <p className="if-kicker if-mt">Horaires d&apos;accueil</p>
                                    <ul className="if-hours">
                                        {HOURS.map((r) => {
                                            const isToday = today !== null && r.days.includes(today);
                                            return (
                                                <li key={r.j} className={isToday ? "is-today" : ""}>
                                                    <span>
                                                        {r.j}
                                                        {isToday && <em>Aujourd&apos;hui</em>}
                                                    </span>
                                                    <strong>{r.h}</strong>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </Card>
                                <div className="if-map">
                                    <iframe
                                        title="Plan d'accès à la SHEVA"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2807.6059632708057!2d2.430959876651862!3d48.77114757132042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6731d6f3981f1%3A0x7a61c36cc364a0e9!2sSHEVA%20P%C3%B4le%20%C3%A9questre%20Paris%20Val-de-Marne!5e1!3m2!1sfr!2sfr!4v1755464902633!5m2!1sfr!2sfr"
                                        allowFullScreen
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={120}>
                            <h3 className="if-sub hm-display">Comment venir</h3>
                            <div className="if-transports">
                                {TRANSPORTS.map((t) => (
                                    <div key={t.title} className="if-transport">
                                        <span className="if-transport-tag">{t.tag}</span>
                                        <div>
                                            <p className="if-transport-t">{t.title}</p>
                                            <p className="if-transport-d">{t.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal delay={140}>
                            <div className="if-parking">
                                <div className="if-parking-photo">
                                    <Image src={assetPath("/images/acces-sheva.avif")} alt="Accès et parking de la SHEVA" fill sizes="(max-width: 767px) 100vw, 520px" style={{ objectFit: "cover" }} />
                                </div>
                                <div className="if-parking-body">
                                    <p className="if-kicker if-kicker-orange">Parking</p>
                                    <h3 className="if-card-t hm-display">Garez-vous sur le parking public du PIDS</h3>
                                    <p>
                                        Le parking privé de la SHEVA n&apos;est pas encore utilisable. Merci de vous garer sur le <strong>parking public du PIDS</strong> et d&apos;accéder à la SHEVA par l&apos;entrée piétons.
                                    </p>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={160}>
                            <h3 className="if-sub hm-display">Contacts e-mail</h3>
                            <div className="if-emails">
                                {EMAILS.map((e) => (
                                    <a key={e.email} href={`mailto:${e.email}`} className="if-email">
                                        <span className="if-email-l">{e.label}</span>
                                        <span className="if-email-a">{e.email}</span>
                                    </a>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── FONCTIONNEMENT ── */}
                <section id="fonctionnement" className="ct-sec ct-sec-mist">
                    <div className="hm-wrap">
                        <Head
                            title="Fonctionnement du club"
                            lead="La SHEVA vous accueille de fin août à début juillet, avec des forfaits à reprise hebdomadaire, des animations le dimanche et un planning adapté pendant les vacances scolaires."
                        >
                            <a href={assetPath("/PDF_docs/Reglement_interieur_SHEVA_2025_v12.pdf")} target="_blank" rel="noopener noreferrer" className="hm-btn if-btn-line">
                                Règlement intérieur <span className="if-pdf">PDF</span>
                            </a>
                        </Head>

                        <Reveal delay={100}>
                            <div className="if-figures">
                                {KEY_FIGURES.map((f) => (
                                    <div key={f.v} className="if-figure">
                                        <span className="if-figure-v hm-display">{f.v}</span>
                                        <span className="if-figure-l">{f.l}</span>
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal delay={120}>
                            <div className="if-timing">
                                <p className="if-kicker">Le déroulé d&apos;une reprise</p>
                                <ol className="if-timing-steps">
                                    <li>
                                        <span className="if-timing-v hm-display">30 min</span>
                                        <span className="if-timing-l">avant : on arrive, pansage et sellage</span>
                                    </li>
                                    <li className="is-main">
                                        <span className="if-timing-v hm-display">La reprise</span>
                                        <span className="if-timing-l">avec votre moniteur</span>
                                    </li>
                                    <li>
                                        <span className="if-timing-v hm-display">20 min</span>
                                        <span className="if-timing-l">après : soins et rangement du matériel</span>
                                    </li>
                                </ol>
                                <p className="if-timing-note">
                                    Les mineurs sont sous la responsabilité du club uniquement sur ce créneau. En dehors, la SHEVA n&apos;assure pas leur surveillance.
                                </p>
                            </div>
                        </Reveal>

                        <div className="if-grid-2">
                            <Reveal delay={100}>
                                <Card title="Les reprises" kicker="Organisation">
                                    <ul className="if-list">
                                        <li>Forfaits annuels ou semestriels : une reprise hebdomadaire à jour et heure fixes.</li>
                                        <li>Une saison compte <strong>45 semaines</strong> : 39 hors vacances scolaires et 6 pendant les vacances de Noël, Hiver et Printemps.</li>
                                        <li>Toutes les séances sont mixtes et adaptées au niveau, sauf les reprises « Dressage » et les débutants, qui ne sautent pas.</li>
                                        <li>Les niveaux indiqués correspondent au <strong>Galop acquis</strong>, pas au Galop préparé.</li>
                                        <li>Reprise progressive à la rentrée : travail à pied et au pas.</li>
                                    </ul>
                                </Card>
                            </Reveal>
                            <Reveal delay={140}>
                                <Card title="Vacances scolaires" kicker="Planning adapté">
                                    <ul className="if-list">
                                        <li>
                                            Pendant les vacances de Noël, Hiver et Printemps, le planning est modifié.{" "}
                                            <Link href="/planning#planning" className="faq-link">Voir le planning</Link>
                                        </li>
                                        <li>Les forfaits (sauf « Baby » et « Débutants Poney ») incluent des reprises dédiées aux vacances.</li>
                                        <li>Inscription depuis l&apos;espace en ligne avec un bon « Reprise vacance incluse dans le forfait ».</li>
                                        <li>Ces bons ne fonctionnent <strong>que pendant les vacances scolaires</strong>.</li>
                                        <li>Inscriptions ouvertes 1 à 2 semaines avant les vacances, places limitées.</li>
                                    </ul>
                                </Card>
                            </Reveal>
                        </div>

                        <Reveal delay={100}>
                            <div className="if-absence">
                                <div className="if-absence-rule">
                                    <p className="if-kicker if-kicker-light">En cas d&apos;absence</p>
                                    <p className="if-absence-big hm-display">Désinscrivez-vous 24 h avant</p>
                                    <p>
                                        Depuis votre espace en ligne : cela génère un <strong>bon de récupération</strong> pour vous inscrire à une autre reprise.
                                    </p>
                                    <a href={ACCOUNT} target="_blank" rel="noopener noreferrer" className="hm-btn ct-btn-white if-btn-sm">
                                        Mon compte <span className="hm-arrow">→</span>
                                    </a>
                                </div>
                                <div className="if-absence-rules">
                                    <div>
                                        <h4>Les bons de récupération</h4>
                                        <ul className="if-list">
                                            <li>Jusqu&apos;à <strong>6 bons</strong> par forfait annuel (3 par forfait semestriel). Au-delà, les absences ne sont pas récupérables.</li>
                                            <li>Valables dès leur création et pendant <strong>2 mois</strong> après la reprise annulée.</li>
                                            <li>Une récupération non utilisée dans les 2 mois, ou réservée mais non effectuée, est perdue.</li>
                                            <li>Une facilité offerte par la SHEVA, pas un droit : selon les places disponibles, hors séances d&apos;obstacle et hors dernier mois de la saison.</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4>Absence de dernière minute</h4>
                                        <ul className="if-list">
                                            <li>À moins de 24 h, aucun bon n&apos;est généré mais la désinscription reste obligatoire : en ligne, ou en prévenant la SHEVA (sheva@sheva.fr / 01 43 76 86 76).</li>
                                            <li>Désinscrivez-vous dès que l&apos;absence est connue, même plusieurs semaines à l&apos;avance : cela libère des places et équilibre le travail des chevaux.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={100}>
                            <Card title="Sécurité" kicker="Consignes importantes" className="if-mt-card">
                                <ul className="if-safety">
                                    {[
                                        "Interdiction de fumer dans l'enceinte",
                                        "Chiens tenus en laisse obligatoirement",
                                        "Pas d'encombrement des allées",
                                        "Les accompagnants ne s'occupent pas des équidés : seuls les adhérents sont sous la responsabilité de la SHEVA",
                                        "Pas de jeux de ballon, on ne court pas : rien qui puisse effrayer les chevaux",
                                    ].map((s) => (
                                        <li key={s}>{s}</li>
                                    ))}
                                </ul>
                            </Card>
                        </Reveal>
                    </div>
                </section>

                {/* ── MATÉRIEL ── */}
                <section id="materiel" className="ct-sec">
                    <div className="hm-wrap">
                        <Head
                            title="Matériel requis"
                            lead={
                                <>
                                    En magasin de sport ou en sellerie spécialisée. <strong>−10 %</strong> pour les cavaliers SHEVA à la{" "}
                                    <a href="https://horse-prestige.fr/" target="_blank" rel="noopener noreferrer" className="faq-link">
                                        Sellerie du Bois (Charenton)
                                    </a>{" "}
                                    sur présentation de la licence.
                                </>
                            }
                        />
                        <Reveal delay={100}>
                            <div className="if-gear">
                                <div className="if-gear-col is-must">
                                    <p className="if-gear-k">Obligatoire</p>
                                    <ul>
                                        <li><strong>Casque homologué</strong> (norme NF), port obligatoire</li>
                                        <li><strong>Pantalon d&apos;équitation</strong>, ou de sport pour les débutants</li>
                                        <li><strong>Bottes d&apos;équitation</strong> ou boots + mini-chaps</li>
                                        <li><strong>Cravache</strong></li>
                                        <li><strong>Matériel de pansage</strong> : cure-pieds, étrille, bouchon, brosse</li>
                                    </ul>
                                    <p className="if-gear-warn">Pas de baskets, tennis ou chaussures sans talon</p>
                                </div>
                                <div className="if-gear-col is-reco">
                                    <p className="if-gear-k">Recommandé</p>
                                    <ul>
                                        <li><strong>Gilet de protection</strong>, surtout à l&apos;obstacle</li>
                                        <li><strong>Galop 1+</strong> : guêtres et protège-boulets</li>
                                        <li><strong>Galop 4+</strong> : éperons et stick, sur demande de l&apos;enseignant</li>
                                        <li><strong>Galop 5+</strong> : couvre-reins (obligatoire l&apos;hiver)</li>
                                        <li><strong>Confirmés</strong> : licol personnel</li>
                                    </ul>
                                </div>
                                <div className="if-gear-col is-no">
                                    <p className="if-gear-k">Déconseillé</p>
                                    <ul>
                                        <li><strong>Tapis personnel</strong> : nous en fournissons. Les tapis peuvent transmettre des maladies (surtout si vous montez dans plusieurs clubs).</li>
                                        <li><strong>Filet et bride personnels</strong> : demandez à votre moniteur avant de les utiliser.</li>
                                    </ul>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── INSCRIPTIONS ── */}
                <section id="inscriptions" className="ct-sec ct-asso">
                    <div className="hm-wrap">
                        <Head
                            title="Modalités d'inscription"
                            lead={
                                <>
                                    Chaque année <strong>à partir du mois de mai</strong>, entièrement sur votre espace personnel. Consultez les notices et la FAQ en cas de problème.
                                </>
                            }
                        >
                            <button type="button" className="hm-btn hm-btn-glass if-btn-sm" onClick={() => setNoticesOpen(true)}>
                                Notices d&apos;inscription
                            </button>
                        </Head>

                        <Reveal delay={80}>
                            <p className="if-season">
                                <strong>Saison 2026-2027</strong> — Les inscriptions pour la saison 2025-2026 sont closes, sauf pour les reprises isolées (voir Espace personnel).
                            </p>
                        </Reveal>

                        <Reveal delay={100}>
                            <div className="if-ins">
                                <div className="if-ins-card">
                                    <p className="if-kicker if-kicker-light">Nouveaux cavaliers</p>
                                    <h3 className="if-card-t hm-display">Calendrier d&apos;inscription</h3>
                                    <ol className="if-cal">
                                        {NEW_RIDERS.map((r) => (
                                            <li key={r.date}>
                                                <span className="if-cal-d hm-display">{r.date}</span>
                                                <span className="if-cal-t">
                                                    {r.text}
                                                    {r.link && (
                                                        <>
                                                            {" — "}
                                                            <a href={assetPath(r.link.href)} target="_blank" rel="noopener noreferrer">
                                                                {r.link.label}
                                                            </a>
                                                        </>
                                                    )}
                                                </span>
                                            </li>
                                        ))}
                                    </ol>
                                    <p className="if-kicker if-kicker-light if-mt">Avant de vous inscrire</p>
                                    <div className="if-todo">
                                        <Link href="/planning">Évaluer mon niveau →</Link>
                                        <a href="#espace">Créer mon compte →</a>
                                        <Link href="/planning#tarifs">Voir les tarifs →</Link>
                                    </div>
                                </div>
                                <div className="if-ins-card">
                                    <p className="if-kicker if-kicker-light">Cavaliers actuels</p>
                                    <h3 className="if-card-t hm-display">Réinscriptions</h3>
                                    <ul className="if-reins">
                                        {REINSCRIPTIONS.map((r) => (
                                            <li key={r.date}>
                                                <span className="if-reins-d">
                                                    <strong className="hm-display">{r.date}</strong> {r.hour}
                                                </span>
                                                <span>{r.label}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="if-ins-note">Les créneaux ouvrent aux dates et heures indiquées : inutile de vous connecter ou de nous contacter avant.</p>
                                    <ul className="if-list if-list-light">
                                        <li>Compte à jour (non débiteur) et connexion vérifiée</li>
                                        <li>Demandez conseil à votre moniteur pour le bon niveau</li>
                                        <li>Paiement CB dans les 2 h (zone SEPA, États-Unis et Canada uniquement)</li>
                                        <li>2 forfaits maximum par personne les 24 premières heures</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="if-ins-extra">
                                <div>
                                    <h4 className="hm-display">Réductions familiales</h4>
                                    <p>
                                        3<sup>e</sup> membre : <strong>−50 %</strong> sur la cotisation · 4<sup>e</sup> membre et + : <strong>−75 %</strong>
                                    </p>
                                </div>
                                <div>
                                    <h4 className="hm-display">Paiement</h4>
                                    <p>
                                        En ligne en 1× ou 4× sans frais (min. 500 €), ou acompte CB + 1 ou 2 chèques à l&apos;ordre de « SHEVA » (nom du cavalier au dos, encaissés fin août et fin octobre 2026).
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── ESPACE PERSONNEL ── */}
                <section id="espace" className="ct-sec">
                    <div className="hm-wrap">
                        <Head title="Espace personnel en ligne" lead="Gérez vos cours, vos paiements et vos inscriptions en ligne, 24h/24 et 7j/7.">
                            <div className="if-head-actions">
                                <a href={ACCOUNT} target="_blank" rel="noopener noreferrer" className="hm-btn hm-btn-primary if-btn-sm">
                                    Accéder à mon compte <span className="hm-arrow">→</span>
                                </a>
                                <button type="button" className="hm-btn if-btn-line if-btn-sm" onClick={() => setNoticesOpen(true)}>
                                    Notices
                                </button>
                            </div>
                        </Head>
                        <Reveal delay={100}>
                            <div className="if-features">
                                {SPACE_FEATURES.map((f, i) => (
                                    <div key={f.title} className={`if-feature if-tone-${i}`}>
                                        <h3 className="hm-display">{f.title}</h3>
                                        <ul>
                                            {f.items.map((it) => (
                                                <li key={it}>{it}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                        <Reveal delay={120}>
                            <div className="if-grid-2 if-mt-grid">
                                <Card title="Accès à votre compte" kicker="Connexion">
                                    <p className="if-p">
                                        <strong>Première connexion :</strong>{" "}créez votre compte avec vos informations personnelles. Les notices d&apos;inscription vous guident pas à pas.
                                    </p>
                                    <p className="if-p">
                                        <strong>Mot de passe oublié :</strong> cliquez sur « Mot de passe oublié » pour le récupérer.
                                    </p>
                                    <a href="mailto:shevaweb@sheva.fr" className="if-help">
                                        Besoin d&apos;aide technique ? <span>shevaweb@sheva.fr</span>
                                    </a>
                                </Card>
                                <Card title="Compatibilité" kicker="Navigateurs">
                                    <ul className="if-compat">
                                        <li className="is-ok"><strong>Recommandés</strong> Chrome, Firefox, Safari, Edge</li>
                                        <li className="is-ko"><strong>Non compatible</strong> Internet Explorer</li>
                                        <li className="is-ok"><strong>Mobile</strong> Optimisé pour smartphones et tablettes</li>
                                    </ul>
                                </Card>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── FAQ ── */}
                <section id="faq" className="ct-sec ct-sec-mist">
                    <div className="hm-wrap">
                        <Head title="Questions fréquentes" lead="Choisissez un thème, puis touchez une question pour voir la réponse." />
                        <Reveal delay={100}>
                            <Faq />
                        </Reveal>
                        <Reveal delay={120}>
                            <div className="if-ask">
                                <div>
                                    <h3 className="hm-display">Votre question n&apos;est pas listée&nbsp;?</h3>
                                    <p>Contactez-nous directement, l&apos;équipe se fera un plaisir de vous renseigner.</p>
                                </div>
                                <div className="if-ask-actions">
                                    <a href="mailto:sheva@sheva.fr" className="hm-btn ct-btn-white">
                                        Nous écrire
                                    </a>
                                    <a href="tel:+33143768676" className="hm-btn hm-btn-glass">
                                        Nous appeler
                                    </a>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </main>
            <Footer />

            {/* ── FENÊTRE NOTICES ── */}
            {noticesOpen && (
                <div className="if-modal" role="dialog" aria-modal="true" aria-labelledby="if-modal-t">
                    <button type="button" className="if-modal-bg" aria-label="Fermer" onClick={() => setNoticesOpen(false)} />
                    <div className="if-modal-panel">
                        <div className="if-modal-head">
                            <div>
                                <p className="if-kicker">Documents PDF</p>
                                <h2 id="if-modal-t" className="hm-display">Notices & règlement</h2>
                            </div>
                            <button type="button" className="if-modal-x" aria-label="Fermer" onClick={() => setNoticesOpen(false)}>
                                <span aria-hidden>+</span>
                            </button>
                        </div>
                        <div className="if-modal-list">
                            {NOTICES.map((n) => (
                                <a key={n.href} href={assetPath(n.href)} target="_blank" rel="noopener noreferrer">
                                    {n.label}
                                    <span className="if-pdf">PDF</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <style>{`.faq-link { color: #2e6e73; font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }`}</style>
        </>
    );
}
