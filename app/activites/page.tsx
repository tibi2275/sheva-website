import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PhotoGallery } from "@/components/PhotoGallery";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { assetPath } from "@/lib/assetPath";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/home/Reveal";
import { CourseTabs, type CourseGroup } from "@/components/activites/CourseTabs";
import "@/components/home/home.css";
import "@/components/centre/centre.css";
import "@/components/activites/activites.css";

export const metadata: Metadata = {
    title: "Activités équestres | Cours, stages et loisirs — SHEVA",
    description:
        "Cours d'équitation, stages, balades, compétitions et animations : la SHEVA propose une large gamme d'activités équestres à Créteil, dans une ambiance conviviale.",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────

const courseGroups: CourseGroup[] = [
    {
        id: "eveil",
        label: "Éveil",
        age: "3 – 4 ans",
        courses: [
            {
                img: "/images/Images-illustrations/activites-illustration.avif",
                title: "Éveil Poney",
                tags: ["3 et 4 ans", "45 minutes", "7 dimanches par an"],
                desc: "Première approche du poney par le jeu. Des activités à pied et à poney pour évoluer à son rythme.",
                objectives: [
                    "Découverte du poney et partage",
                    "Premiers soins",
                    "Équilibre et motricité",
                    "Jeux éducatifs et goûter",
                ],
            },
        ],
        dates: {
            title: "Séances 2026-2027",
            list: [
                "Dimanche 20 septembre 2026",
                "Dimanche 11 octobre 2026",
                "Dimanche 8 novembre 2026",
                "Dimanche 6 décembre 2026",
                "Dimanche 10 janvier 2027",
                "Dimanche 7 mars 2027",
                "Dimanche 25 avril 2027",
            ],
            price: "130 € + 29 € de licence",
            signup: "Ouvertes, sur votre espace en ligne",
        },
    },
    {
        id: "poney",
        label: "Poney",
        age: "4 – 12 ans",
        courses: [
            {
                img: "/images/Images-illustrations/eveil-photo.jpg",
                title: "Baby Poney",
                tags: ["4 à 6 ans", "30 minutes", "6 cavaliers"],
                desc: "Développer le sens de l'équilibre du jeune cavalier, sa capacité psychomotrice, et lui permettre de gagner en autonomie.",
                objectives: [
                    "Responsabilité du poney sur la séance",
                    "Position à cheval",
                    "Premiers déplacements",
                    "Autonomie progressive",
                ],
                note: "Uniquement hors vacances scolaires. Un parent reste à pied à côté du poney pendant toute la reprise.",
            },
            {
                img: "/images/Images-illustrations/manege-illustration.avif",
                title: "Débutant Poney",
                tags: ["Débutants", "45 minutes", "8 cavaliers"],
                desc: "Des cours adaptés aux enfants qui démarrent l'équitation.",
                objectives: [
                    "Apprentissage des bases de l'équitation",
                    "Découverte du poney",
                    "Position et allures",
                    "Soins et sécurité",
                ],
                note: "Uniquement hors vacances scolaires.",
            },
            {
                img: "/images/Images-illustrations/activites-illustration.avif",
                title: "Le Forfait 1h",
                tags: ["Galop de Bronze à Or", "1 heure", "10 cavaliers"],
                desc: "Développement technique et préparation aux Galops Bronze à Or. 4 activités par mois : mise en selle, dressage, mise en selle obstacle et obstacle.",
                objectives: [
                    "Travail aux 3 allures",
                    "Figures de manège",
                    "Premiers sauts",
                    "Autonomie complète",
                ],
            },
        ],
    },
    {
        id: "cheval",
        label: "Cheval",
        age: "10 ans et +",
        courses: [
            {
                img: "/images/activites/forfait1h.jpg",
                title: "Le Forfait 1h",
                tags: ["Tous niveaux", "1 heure", "11 cavaliers max"],
                desc: "L'équitation par groupe de niveau, du Galop 0 au Galop 6/7. 4 activités par mois : mise en selle, dressage, mise en selle obstacle et obstacle.",
                objectives: [
                    "Cours de niveaux",
                    "Travail multi-activité",
                    "Dressage",
                    "Obstacle",
                ],
            },
            {
                img: "/images/Images-illustrations/WhatsApp Image 2025-10-29 at 23.13.55.jpeg",
                title: "Perfectionnement",
                tags: ["Galop 6 & 7", "1h15", "11 cavaliers max"],
                desc: "Les 4 mêmes activités sur le mois que le forfait 1h, mais les reprises de dressage et d'obstacle durent 1h30 au lieu de 1h.",
                objectives: [
                    "Travail aux 3 allures",
                    "Dressage ou obstacle",
                    "Finesse des aides",
                ],
            },
            {
                img: "/images/Images-illustrations/dressage.jpeg",
                title: "Reprises de dressage",
                tags: ["Galops 2 à 7", "1h ou 1h30", "11 cavaliers max"],
                desc: "Pour tout cavalier qui souhaite améliorer son assiette et la précision de ses aides.",
                objectives: ["Reprises de dressage", "Précision des aides", "Mise en selle"],
            },
        ],
    },
];

const teams = [
    {
        title: "Équipes Poney",
        img: "/images/activites/compet-poney.jpg",
        desc: "Une équipe d'initiation qui réalise ses toutes premières sorties et une équipe confirmée qui arpente les pistes toute l'année.",
        features: ["Débutants et moins débutants", "Dressage, Saut d'obstacles et Hunter"],
        highlight: "Saison 2026 · Objectif Championnats de France",
        instagram: "https://www.instagram.com/compet_poney/",
    },
    {
        title: "Équipe Club",
        img: "/images/activites/compet-club.jpg",
        desc: "Une équipe de cavaliers expérimentés, menée par Jessica, sillonne la France à la recherche des podiums.",
        features: ["Épreuves Club 3 à Club Elite", "Dressage et Saut d'obstacles"],
        highlight: "Saison 2025 · De nombreux classements",
        instagram: "https://www.instagram.com/compet_club_sheva/",
    },
    {
        title: "Équipe Amat'",
        img: "/images/activites/compet-amat.jpg",
        desc: "Sous la houlette de Cédric, 10 cavaliers troquent leurs dimanches tranquilles pour avaler des parcours. Aussi redoutables sur les pistes que conviviaux autour du barbecue.",
        features: ["Amateur 3-2 (1 m – 1,15 m)", "Saut d'obstacles"],
        highlight: "Saison 2025 · Classés sur toutes les épreuves courues",
        instagram: "https://www.instagram.com/amat_sheva/",
    },
];

const galops = [
    {
        title: "Bronze à Or",
        badge: "À poney",
        tone: "bronze",
        skills: [
            "Découverte à pied et à cheval",
            "S'occuper de son poney",
            "Théorie générale autour du poney",
            "Transition vers le passage à cheval",
        ],
        exam: "Maniabilité à pied et à poney",
        theory: "Connaissances générales du poney",
    },
    {
        title: "Galops 1 – 2",
        badge: "Débutant",
        tone: "green",
        skills: [
            "Le cheval et son environnement",
            "Soins de base et sécurité",
            "Équilibre au pas et au trot",
            "Direction et contrôle des allures",
        ],
        exam: "Maniabilité au pas et au trot",
        theory: "Connaissances générales du cheval",
    },
    {
        title: "Galops 3 – 4",
        badge: "Intermédiaire",
        tone: "teal",
        skills: [
            "Maîtrise des 3 allures",
            "Travail en autonomie",
            "Premiers sauts d'obstacles",
            "Pansage, sellage et bridage",
        ],
        exam: "Dressage et saut",
        theory: "Hippologie et soins",
    },
    {
        title: "Galops 5 – 7",
        badge: "Confirmé",
        tone: "ink",
        skills: [
            "Équitation de précision",
            "Saut d'obstacles technique",
            "Travail du jeune cheval",
            "Connaissances approfondies",
        ],
        exam: "Dressage, saut et cross",
        theory: "Expertise équestre",
    },
];

const challengeDates = [
    { date: "15 nov.", disc: "Dressage" },
    { date: "13 déc.", disc: "Dressage" },
    { date: "17 janv.", disc: "Hunter" },
    { date: "28 févr.", disc: "CSO" },
    { date: "28 mars", disc: "CSO" },
];

const sideActivities = [
    {
        title: "Stages variés",
        img: "/images/Images-illustrations/manege.jpeg",
        tags: ["Week-ends et vacances", "Tous niveaux"],
        desc: "Tout au long de l'année, des stages et cours particuliers thématiques pour vous perfectionner ou découvrir de nouvelles disciplines.",
        items: ["Cours particuliers", "Stages de perfectionnement", "Éthologie", "Stages thématiques"],
    },
    {
        title: "Balades et sorties",
        img: "/images/Images-illustrations/sorties-act.jpeg",
        tags: ["1 à 5 jours", "Tous niveaux"],
        desc: "Parce que l'équitation, ce n'est pas que du manège : des sorties régulières en extérieur avec nos chevaux. Pour s'évader !",
        items: ["Balades en forêt", "Séjour en bord de mer"],
    },
];

const InstaIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
);

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function ActivitesPage() {
    return (
        <>
            <Nav transparent />

            <main>
                <PageHero
                    crumbs={[{ label: "Activités" }]}
                    title="Nos Activités Équestres"
                    subtitle="De l'initiation au perfectionnement, découvrez toutes nos activités adaptées à chaque cavalier, quel que soit son niveau."
                    image="/images/Images-illustrations/activites-illustration.avif"
                    imagePosition="center 30%"
                    links={[
                        { label: "Cours", href: "#cours" },
                        { label: "Compétition", href: "#competition" },
                        { label: "Galops", href: "#galops" },
                        { label: "Stages & sorties", href: "#activites" },
                    ]}
                />

                {/* ── COURS ─────────────────────────────────────────────── */}
                <section id="cours" className="ct-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">Nos cours d&apos;équitation</h2>
                                    <p className="ct-lead">
                                        Des cours pour tous les âges et tous les niveaux. Chaque cavalier évolue à son rythme, dans une ambiance bienveillante et sécurisée.
                                    </p>
                                </div>
                                <div className="ac-head-actions">
                                    <Link href="/planning#tarifs" className="hm-btn hm-btn-primary ac-btn-sm">
                                        Les forfaits <span className="hm-arrow">→</span>
                                    </Link>
                                    <Link href="/infos#fonctionnement" className="hm-btn ac-btn-line ac-btn-sm">
                                        Fonctionnement
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={100}>
                            <CourseTabs groups={courseGroups} />
                        </Reveal>
                    </div>
                </section>

                {/* ── COMPÉTITION ───────────────────────────────────────── */}
                <section id="competition" className="ct-sec ct-asso">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">Compétition</h2>
                                    <p className="ct-lead">
                                        La SHEVA encourage tous les cavaliers qui veulent se mesurer et progresser, dans un esprit sportif et fair-play. Trois équipes portent nos couleurs.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={100}>
                            <div className="ac-teams">
                                {teams.map((t) => (
                                    <article key={t.title} className="ac-team">
                                        <div className="ac-team-photo">
                                            <Image
                                                src={assetPath(t.img)}
                                                alt={t.title}
                                                fill
                                                sizes="(max-width: 767px) 85vw, 400px"
                                                style={{ objectFit: "cover" }}
                                            />
                                            <h3 className="ac-team-t hm-display">{t.title}</h3>
                                        </div>
                                        <div className="ac-team-body">
                                            <p className="ac-team-hl">{t.highlight}</p>
                                            <p className="ac-team-d">{t.desc}</p>
                                            <ul className="ac-checks ac-checks-light">
                                                {t.features.map((f) => (
                                                    <li key={f}>{f}</li>
                                                ))}
                                            </ul>
                                            <a href={t.instagram} target="_blank" rel="noopener noreferrer" className="ac-insta">
                                                <InstaIcon /> Suivre l&apos;équipe
                                            </a>
                                        </div>
                                    </article>
                                ))}
                            </div>
                            <p className="ct-swipe-hint ac-hint-light">Faites glisser pour voir les 3 équipes →</p>
                        </Reveal>
                    </div>
                </section>

                {/* ── GALOPS ────────────────────────────────────────────── */}
                <section id="galops" className="ct-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">Examens des galops</h2>
                                    <p className="ct-lead">
                                        Les Galops sont les diplômes officiels de la FFE. Toute l&apos;année, les moniteurs suivent la progression de chacun selon le programme fédéral, et nous organisons les examens en fin de saison.
                                    </p>
                                </div>
                                <a
                                    href="https://www.ffe.com/encadrer/diplomes-de-cavalier/les-galops-de-cavalier"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hm-btn ac-btn-line ac-btn-sm"
                                >
                                    Programme officiel FFE ↗
                                </a>
                            </div>
                        </Reveal>
                        <Reveal delay={100}>
                            <ol className="ac-galops">
                                {galops.map((g, i) => (
                                    <li key={g.title} className={`ac-galop ac-g-${g.tone}`}>
                                        <div className="ac-galop-step">
                                            <span className="ac-galop-n hm-display">{i + 1}</span>
                                        </div>
                                        <div className="ac-galop-card">
                                            <span className="ac-galop-badge">{g.badge}</span>
                                            <h3 className="ac-galop-t hm-display">{g.title}</h3>
                                            <ul className="ac-galop-skills">
                                                {g.skills.map((s) => (
                                                    <li key={s}>{s}</li>
                                                ))}
                                            </ul>
                                            <dl className="ac-galop-exam">
                                                <div>
                                                    <dt>Pratique</dt>
                                                    <dd>{g.exam}</dd>
                                                </div>
                                                <div>
                                                    <dt>Théorie</dt>
                                                    <dd>{g.theory}</dd>
                                                </div>
                                            </dl>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </Reveal>
                    </div>
                </section>

                <PhotoGallery />

                {/* ── ACTIVITÉS & STAGES ────────────────────────────────── */}
                <section id="activites" className="ct-sec ct-sec-mist">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">Activités & stages</h2>
                                    <p className="ct-lead">
                                        Stages par niveau de Galop, concours internes, animations, sorties en forêt, fêtes du club… le plus souvent le dimanche après-midi.
                                    </p>
                                </div>
                            </div>
                        </Reveal>

                        {/* Challenge interne */}
                        <Reveal delay={100}>
                            <article id="challenge" className="ac-challenge">
                                <div className="ac-challenge-photo">
                                    <Image
                                        src={assetPath("/images/activites/challenge.jpg")}
                                        alt="Challenge interne"
                                        fill
                                        sizes="(max-width: 1023px) 100vw, 560px"
                                        style={{ objectFit: "cover" }}
                                    />
                                    <span className="ac-challenge-pill">Saison 2026-2027</span>
                                </div>
                                <div className="ac-challenge-body">
                                    <p className="ac-mini">Notre rendez-vous entre copains</p>
                                    <h3 className="ac-challenge-t hm-display">Challenge interne</h3>
                                    <p className="ac-challenge-d">
                                        5 étapes, 3 disciplines pour mettre en pratique tout ce qu&apos;on apprend en reprise, dans la bonne humeur et le fair-play. On s&apos;encourage, on progresse, et on partage un repas ensemble !
                                    </p>
                                    <ol className="ac-chdates">
                                        {challengeDates.map((d) => (
                                            <li key={d.date} className={`ac-ch-${d.disc.toLowerCase()}`}>
                                                <span className="ac-chdates-d hm-display">{d.date}</span>
                                                <span className="ac-chdates-x">{d.disc}</span>
                                            </li>
                                        ))}
                                    </ol>
                                    <p className="ac-chdates-cap">Étapes le dimanche · Tous niveaux</p>
                                    <div className="ac-reprises">
                                        <p className="ac-reprises-t">Reprises de dressage à apprendre</p>
                                        <div className="ac-reprises-list">
                                            {["G4", "G5", "G6", "G7"].map((g) => (
                                                <a
                                                    key={g}
                                                    href={assetPath(`/PDF_docs/chall_dress_${g}.pdf`)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Galop {g.slice(1)}
                                                    {g === "G4" && " & poneys"}
                                                    <span aria-hidden>PDF</span>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </Reveal>

                        {/* Stages + balades */}
                        <div className="ac-side">
                            {sideActivities.map((a, i) => (
                                <Reveal key={a.title} delay={100 + i * 80}>
                                    <article className="ac-side-card">
                                        <div className="ac-side-photo">
                                            <Image
                                                src={assetPath(a.img)}
                                                alt={a.title}
                                                fill
                                                sizes="(max-width: 767px) 100vw, 600px"
                                                style={{ objectFit: "cover" }}
                                            />
                                        </div>
                                        <div className="ac-side-body">
                                            <h3 className="ac-course-t hm-display">{a.title}</h3>
                                            <div className="ac-tags">
                                                {a.tags.map((t) => (
                                                    <span key={t} className="ac-tag">{t}</span>
                                                ))}
                                            </div>
                                            <p className="ac-course-d">{a.desc}</p>
                                            <div className="ct-equip ac-pills">
                                                {a.items.map((it) => (
                                                    <span key={it}>{it}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </article>
                                </Reveal>
                            ))}
                        </div>

                        {/* Équicoaching */}
                        <Reveal delay={120}>
                            <Link href="/equicoaching" className="ac-equi">
                                <div className="ac-equi-photo">
                                    <Image
                                        src={assetPath("/images/activites/equicoaching.jpg")}
                                        alt="Équicoaching à la SHEVA"
                                        fill
                                        sizes="(max-width: 767px) 100vw, 420px"
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                                <div className="ac-equi-body">
                                    <p className="ac-mini ac-mini-light">Développement personnel</p>
                                    <h3 className="hm-display">Équicoaching</h3>
                                    <p>
                                        Confiance en soi, leadership, gestion des émotions : une approche unique, accompagnée par le cheval et la relation authentique avec l&apos;animal.
                                    </p>
                                    <span className="ac-equi-cta">
                                        Découvrir l&apos;équicoaching <span className="hm-arrow">→</span>
                                    </span>
                                </div>
                            </Link>
                        </Reveal>
                    </div>
                </section>

                {/* ── CTA ───────────────────────────────────────────────── */}
                <section className="ac-cta-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ac-cta">
                                <div>
                                    <h2 className="hm-display">Ces activités vous intéressent&nbsp;?</h2>
                                    <p>Inscriptions via votre espace personnel. Activités réservées aux adhérents.</p>
                                </div>
                                <div className="ac-cta-actions">
                                    <a
                                        href="https://cloud6.kavalog.fr/SHEVA/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hm-btn ct-btn-white"
                                    >
                                        Mon compte <span className="hm-arrow">→</span>
                                    </a>
                                    <Link href="/infos#contact" className="hm-btn hm-btn-glass">
                                        Demander des infos
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
