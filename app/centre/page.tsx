import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PhotoGallery } from "@/components/PhotoGallery";
import { DownloadPopup } from "@/components/DownloadPopup";
import Image from "next/image";
import type { Metadata } from "next";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
    title: "Le Centre Équestre SHEVA",
    description:
        "Découvrez la SHEVA, centre équestre installé au parc interdépartemental des sports de Choisy à Créteil. Infrastructures récentes, cadre verdoyant, pédagogie de qualité.",
};

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/home/Reveal";
import { PersonCard } from "@/components/centre/PersonCard";
import "@/components/home/home.css";
import "@/components/centre/centre.css";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const stats = [
    { value: "670", label: "Licenciés actifs" },
    { value: "75+", label: "Années d'expérience" },
    { value: "50+", label: "Chevaux et poneys" },
    { value: "20 min", label: "De Châtelet (RER D)" },
];

// Valeurs : `tone` = couleur de la tuile (ink, teal, white, orange, mist)
const values = [
    {
        tone: "ink",
        title: "Respect du cheval",
        desc: "Bien-être et épanouissement de nos équidés",
    },
    {
        tone: "teal",
        title: "Pédagogie",
        desc: "Transmission des savoirs dans la bienveillance",
    },
    {
        tone: "orange",
        title: "Convivialité",
        desc: "Esprit familial et entraide entre cavaliers",
    },
    {
        tone: "white",
        title: "Excellence",
        desc: "Recherche constante de la qualité d'enseignement",
    },
    {
        tone: "mist",
        title: "Accessibilité",
        desc: "Équitation ouverte à tous les niveaux et budgets",
    },
];

const installations = [
    {
        img: "/images/Images-illustrations/manege-illustration.avif",
        title: "Manège Olympique",
        specs: ["85m × 30m", "Sable fibré", "Subirrigation"],
        desc: "Manège couvert permettant de pratiquer par tout temps. Équipé d'un éclairage performant pour les cours en soirée. Sa taille permet de tenir deux cours simultanément.",
    },
    {
        img: "/images/Images-illustrations/carriere-illustration.avif",
        title: "Carrière Extérieure",
        specs: ["80m × 70m", "Sable fibré", "Subirrigation"],
        desc: "Grande carrière en sable fibré avec système d'arrosage en subirrigation. Idéale pour le dressage et le saut d'obstacles. Pourra accueillir des compétitions de CSO.",
    },
    {
        img: "/images/Images-illustrations/ecuries-illustration.avif",
        title: "Écuries Modernes",
        specs: ["44 boxes chevaux", "16 boxes poneys", "Éclairage adapté"],
        desc: "Boxes spacieux et aérés pour le confort de nos chevaux. Les écuries disposent de 4 douches, deux selleries et des casiers pour le matériel des cavaliers.",
    },
    {
        img: "/images/Images-illustrations/paddocks.jpeg",
        title: "Paddocks",
        specs: ["3 paddocks en sable", "4 paddocks en herbe"],
        desc: "Les paddocks, construits par nos bénévoles, constituent des espaces de liberté pour que nos chevaux puissent se détendre. D'autres installations extérieures sont prévues.",
    },
    {
        img: "/images/Images-illustrations/club-house.jpeg",
        title: "Club-House",
        specs: ["Détente", "Restauration (à venir)", "Terrasse"],
        desc: "Un espace d'accueil pour cavaliers et accompagnateurs. La terrasse et la tribune sont fonctionnelles. Une offre de restauration et snacking sera bientôt proposée.",
    },
    {
        img: "/images/Images-illustrations/paddocks-illustration.avif",
        title: "Accueil Propriétaires",
        specs: ["10 boxes chevaux", "Accès installations"],
        desc: "La SHEVA accueille des chevaux de propriétaires dans 10 boxes spacieux. Les propriétaires ont accès aux paddocks en sable et herbe, carrière et manège.",
    },
];

const equipment = ["Parking gratuit", "Accès PMR", "Terrasse", "Sanitaires"];

// Frise de la section « Notre histoire »
const timeline = [
    {
        year: "1949",
        title: "Une association ouverte à tous",
        desc: "Née à l'École Vétérinaire d'Alfort, la SHEVA devient association loi 1901 et accueille enfants et adultes.",
    },
    {
        year: "2023",
        title: "Installation au parc de Choisy",
        desc: "4,5 hectares d'installations modernes au Parc Interdépartemental des Sports Paris Val-de-Marne.",
    },
    {
        year: "Auj.",
        title: "670 licenciés",
        desc: "Plus de 50 chevaux et poneys et une équipe de 6 enseignants diplômés d'État.",
    },
];

const orgItems = [
    {
        title: "Le Conseil d'Administration",
        items: [
            "8 à 12 membres bénévoles élus pour 3 ans par tiers parmi les membres actifs depuis plus de 6 mois.",
            "Se réunit 5 à 6 fois par an pour décider des grandes orientations et assurer le bon fonctionnement de l'association.",
        ],
    },
    {
        title: "Le Bureau",
        items: [
            "Composé du/de la Président(e), Vice-Président(e)s, Secrétaire et Trésorier(e).",
            "Élus annuellement parmi les membres du Conseil.",
            "Assure la gestion quotidienne et la mise en œuvre des décisions du Conseil.",
        ],
    },
    {
        title: "Les Bénévoles Actifs",
        items: [
            "Tous les membres motivés sont bienvenus pour contribuer aux activités et au fonctionnement de l'association.",
            "Participent à l'organisation des cours, compétitions, événements et à l'entretien du club.",
        ],
    },
    {
        title: "L'Assemblée Générale",
        items: [
            "Organisée une fois par an.",
            "Présente le rapport d'activités et le rapport financier.",
            "Vote les comptes, le budget et le renouvellement des membres du Conseil.",
            "Le vote est réservé aux membres actifs depuis plus de 6 mois, âgés de plus de 16 ans ou via leur représentant légal.",
        ],
    },
];

const teachers = [
    {
        img: "/images/Equipe/cedric.jpeg",
        name: "Cédric Briand",
        role: "Directeur et responsable pédagogique",
        specs: ["Direction", "Perfectionnement", "Coach Équipe Amateur"],
        bio: "Arrivé il y a 30 ans à la SHEVA, Cédric en est le dirigeant. <br/>Il a à cœur de faire grandir et prospérer le centre équestre tout en préservant l'esprit familial et convivial qui en fait son identité. Depuis l'installation dans les nouvelles infrastructures, il pilote avec passion les aménagements et les projets pour accueillir cavaliers et accompagnateurs dans les meilleures conditions, tout en garantissant aux chevaux des installations de qualité, adaptées à leur confort et à leur bien-être. <br/>Titulaire du Brevet d'État d'Éducateur Sportif 2ᵉ degré, Cédric encadre également l'équipe compétition Amateur, qu'il accompagne avec exigence et bienveillance.",
    },
    {
        img: "/images/Equipe/jessica.jpeg",
        name: "Jessica Barlier",
        role: "Monitrice",
        specs: ["Perfectionnement", "Coach Équipe Club"],
        bio: "Jessica a commencé l'équitation à l'âge de 9 ans et a notamment pratiqué la voltige pendant 5/6 ans. Elle s'inscrit à la SHEVA dans le but de passer son diplôme de soigneuse. Elle fera partie des équipes compétitions Club et Amateur sous la tutelle de Muriel Mannier et Cédric Briand. Coachée par Lionel Lariche afin de pouvoir intégrer la formation au monitorat, elle obtient son BPJEPS en 2015. Elle part faire son expérience dans différents clubs hippiques et revient quelques temps à la SHEVA en tant qu'enseignante et soigneuse, à temps partiel. Puis elle est engagée dans un autre centre équestre, où elle prend la responsabilité des soins aux chevaux et coache une équipe de pony-games qu'elle mènera jusqu'à la 3ème place du podium aux championnats de France à Lamotte-Beuvron. Jessica rejoint définitivement l'équipe de la SHEVA à la rentrée 2018, un club qu'elle aime pour son ambiance familiale et pour lequel elle a un attachement particulier depuis le début de son parcours. Elle est responsable de l'équipe compétition Club 2/1.",
    },
    {
        img: "/images/Equipe/michel.avif",
        name: "Michel Vladesco",
        role: "Moniteur",
        specs: ["Tous niveaux", "Équitation de travail"],
        bio: "Michel débute l'équitation à 16 ans et obtient son BEES 1er degré à 22 ans. Après avoir enseigné dans plusieurs centres équestres, il fonde en 1994 les Écuries de Mieles (Oise), où il développe une activité riche : CSO, dressage, CCE, pony-games, spectacles et équitation ibérique. Pendant près de 20 ans, il forme de nombreux cavaliers et organise concours et événements. Depuis 2011, Michel se consacre à la formation et au débourrage des jeunes chevaux. Il rejoint la SHEVA en 2020, retrouvant une équitation classique et raisonnée, fidèle à sa vision : faire progresser chaque élève, valoriser les chevaux et offrir des séances enrichissantes pour tous.",
    },
    {
        img: "/images/Equipe/selma.jpeg",
        name: "Selma Boukhris",
        role: "Monitrice",
        specs: ["Tous niveaux", "Coach Équipe Poney", "Handisport"],
        bio: "Selma a mis le pied à l'étrier dès l'âge de 5 ans, et depuis, elle ne l'a plus jamais quitté ! Passionnée jusqu'au bout des bottes, elle découvre la compétition à 17 ans, d'abord en CSO (sauts d'obstacles), puis en CCE (concours complet), qui devient vite sa discipline de cœur 💙. <br/><br/>Toujours en quête de connaissances, Selma enchaîne les diplômes : une licence STAPS, un BPJEPS en 2018, et plus récemment, le DEJEPS en 2025 🎓🏆. Rien ne l'arrête quand il s'agit de progresser et de partager sa passion. <br/><br/>Parmi ses projets, elle rêve de rendre l'équitation accessible à tous, notamment aux personnes en situation de handicap 🐴💫. C'est aussi cette ouverture d'esprit et sa créativité qui l'ont conduite à rejoindre la SHEVA. <br/><br/>Souriante, dynamique et pleine d'idées, Selma ne manque jamais d'imagination pour proposer de nouvelles aventures. C'est d'ailleurs grâce à elle que vous pouvez suivre le quotidien de la SHEVA sur Instagram 📸✨.",
    },
    {
        img: "/images/Equipe/kyara.avif",
        name: "Kyara Gazin",
        role: "Monitrice",
        specs: ["Tous niveaux", "Compétition Amateur"],
        bio: "Kyara a commencé l'équitation à 6 ans à la SHEVA. Elle a ensuite intégré l'équipe club à 13 ans puis l'équipe amateur à 18 ans. Elle fait une licence STAPS + une 1ere année de Master en Education/Motricité et en parallèle passe son BPJEPS Equitation encadrée par Jessica et Cédric à la SHEVA. Suite à différents remplacement à la SHEVA et à une expérience saisonnière au Centre équestre de Royan, elle se décide à arrêter ses études et à se lancer à temps plein en tant que monitrice d'équitation. Sa discipline de prédilection est le CSO mais elle se perfectionne également en dressage.",
    },
    {
        img: "/images/Equipe/antonin.jpg",
        name: "Antonin",
        role: "Moniteur",
        specs: ["Tous niveaux"],
    },
];

const groomers = [
    {
        img: "/images/Equipe/gerald.jpg",
        name: "Gérald Navas",
        role: "Palefrenier Soigneur",
        bio: "Gérald a rejoint la SHEVA en 2018. Il porte toute son attention au bien-être des chevaux et poneys, assurant leur soin quotidien et l'entretien des écuries.",
    },
    {
        img: "/images/Equipe/alexis.jpg",
        name: "Alexis Empis",
        role: "Palefrenier Soigneur",
        bio: "Alexis nous a rejoint en février 2025 et s'occupe de nos chevaux tous les matins.",
    },
];

const bureau = [
    {
        img: "/images/CA/anne.jpg",
        name: "Anne Boisson",
        role: "Présidente",
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Après 40 ans de pratique, je suis aujourd'hui retraitée de mon activité de vétérinaire canin. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Membre du bureau depuis 1994, j'ai exercé successivement les fonctions de trésorière puis de présidente à partir de 2015. Mes activités se concentrent principalement sur la gestion administrative, financière et sociale de l'association. <br/><br/>📅 <strong>Reprises</strong> <br/>Je monte dans la reprise galop 7 le jeudi soir de 20H30 à 22H. <br/><br/>✌️ <strong>Motivation</strong> <br/>Attachée à la SHEVA, où j'ai découvert l'équitation, j'ai constaté au fil des années l'évolution positive du club tant dans son ambiance conviviale que dans la qualité de ses chevaux et de son enseignement. Ma principale motivation demeure la pérennité de la SHEVA, afin qu'elle continue d'accueillir ses membres dans des installations modernes et confortables pour de nombreuses années à venir.",
    },
    {
        img: "/images/CA/ivan.jpeg",
        name: "Ivan Moszer",
        role: "Vice-Président",
        specs: ["Référent Informatique"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Je suis chargé de mission au Ministère de l'Enseignement Supérieur, de la Recherche et de l'Espace, dans le département des grandes infrastructures de recherche. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Vice-Président de la SHEVA, j'accompagne la Présidente et le bureau dans de nombreuses actions (communication, subventions), et je suis correspondant pour le logiciel qui gère nos activités (à la fois vis-à-vis des adhérents et de l'éditeur). <br/><br/>📅 <strong>Reprises</strong> <br/>Fidèle de la reprise Galop 7 du samedi matin (11h30) … et de ses apéros, depuis plus de 30 ans ! <br/><br/>✌️ <strong>Motivation</strong> <br/>Cavalier à la SHEVA depuis plusieurs décennies, j'ai été séduit comme beaucoup par l'esprit familial et le respect de nos amis équidés qui y règnent. Investi au CA depuis 2011, j'ai à cœur d'accompagner le fonctionnement et le développement du centre équestre, dans les moments agréables comme dans les plus délicats.",
    },
    {
        img: "/images/CA/marie.png",
        name: "Marie Normand-Penillault",
        role: "Trésorière",
        specs: ["Référente Poney-Club"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Côté professionnel, je travaille au sein du service comptabilité et finance d'une miraculeuse société d'animation. 🐞 <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Côté SHEVA, je m'implique principalement dans la comptabilité et la gestion des comptes de notre association, en collaboration avec Bénédicte et Anne.. <br/><br/>📅 <strong>Reprises</strong> <br/>Cavalière en G7, je suis à la SHEVA le jeudi soir à cheval (régulièrement jusqu'à pas d'heure), et souvent à pied le samedi matin 🐴 <br/><br/>✌️ <strong>Motivation</strong> <br/>Association + club familial + cavalerie au top + équipe enseignante formidable + ambiance bienveillante = la SHEVA ❤️",
    },
    {
        img: "/images/CA/benedicte.jpg",
        name: "Bénédicte Daix",
        role: "Vice-Trésorière",
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Je suis vétérinaire, \"vétérinaire un jour, vétérinaire toujours\" telle est la devise de notre profession, mais ça ne m'a pas empêché de prendre ma retraite récemment. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Après avoir fait partie du conseil d'administration plusieurs années, je me suis investie dans le bureau en tant que trésorière. Nous partageons actuellement ce poste avec Marie et je suis notamment responsable de tout ce qui concerne les cavaliers. C'est donc moi qui me cache derrière l'adresse mail comptasheva@gmail.com <br/><br/>📅 <strong>Reprises</strong> <br/>Je monte le samedi en galop 7 à 11h30 et le mardi à 12h30. Je suis souvent là le dimanche pour des stages ou des animations. <br/><br/>✌️ <strong>Motivation</strong> <br/>Cavalière depuis mon enfance je suis arrivée à la Sheva en 2003 après avoir testé plusieurs clubs de la région parisienne, je ne voudrais plus en partir. Mon attachement à ce centre équestre est aussi bien lié à l'ambiance conviviale et chaleureuse qu'à la qualité de la cavalerie et de l'enseignement. J'espère par mon engagement, contribuer à le faire vivre dans le même état d'esprit.",
    },

    {
        img: "/images/CA/laurence.jpeg",
        name: "Laurence Miroir",
        role: "Secrétaire",
        specs: ["Relation bénévoles"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Dans la vie de tous les jours je suis directrice départementale dans une association de lutte contre les causes de la pauvreté. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Au CA, je suis secrétaire et j'ai pour habitude de gérer le groupe WhatsApp des bénévoles et d'organiser la fête du club. <br/><br/>📅 <strong>Reprises</strong> <br/>Ma reprise est le samedi en G7 de 11h30 à 13h. Je suis souvent présente jusqu'en début d'après-midi quand on en profite pour un petit repas ensemble ! <br/><br/>✌️ <strong>Motivation</strong> <br/>Je kiffe la Sheva depuis le début, les moniteurs, les chevaux, mes amis ! Que des bons moments : à cheval, et après en prenant l'apéro ! Et puis, vu mon métier, le bénévolat, j'ai ça dans les veines !",
    },
];

const caMembers = [
    {
        img: "/images/CA/thomas.jpeg",
        name: "Thomas Beaugendre",
        role: "Membre",
        specs: ["Partenariat", "Investissements"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Je suis investisseur dans des startups sur les secteurs de l'agriculture et de l'énergie. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Au sein du conseil d'administration, je joue un rôle polyvalent, notamment dans le pôle animation, les travaux et la recherche de financements. <br/><br/>📅 <strong>Reprises</strong> <br/>J'ai fraichement rejoint l'équipe compétition amateur. Vous pouvez me retrouver à cheval le mardi soir et souvent le dimanche. <br/><br/>✌️ <strong>Motivation</strong> <br/>Mes 2 passions :  les tours de tracteur et l'organisation d'apéros et barbecue à la SHEVA !",
    },
    {
        img: "/images/CA/catherinebv.png",
        name: "Catherine Boisson-Vidal",
        role: "Membre",
        specs: ["Référent Licences", "Référent Propriétaires"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Je suis directrice de recherche au CNRS fraîchement retraitée. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>À la Sheva, je gère les licences (671 à ce jour) ainsi que les contrats de pension et la vie des propriétaires. <br/><br/>📅 <strong>Reprises</strong> <br/>Je ne monte plus depuis six ans, mais après plus de 45 ans passés à la Sheva — dont 25 à galoper le jeudi soir — je continue d'y être bien présente, souvent pour papoter ou tenir la buvette. <br/><br/>✌️ <strong>Motivation</strong> <br/>Fidèle au club, je m'occupe aussi de Java et Nacre, que j'ai repris à la retraite et que je bichonne depuis plus de dix ans et avec qui je profite de balades qui me comblent toujours.",
    },
    {
        img: "/images/CA/isabelle.png",
        name: "Isabelle Durand-Zaleski",
        role: "Membre",
        specs: ["Relation CA-Adhérents"],
        bio: "Adhérente de la SHEVA depuis 1998, vous pouvez me trouver : <br/><br/><strong>A cheval :</strong> <br/>Le lundi soir, reprise G6 de 19h30 <br/>Le mercredi soir, reprise G6 de 19h30 <br/><br/><strong>Dans les locaux de la SHEVA :</strong> <br/>Lors d'événements/sorties chevaux (concours, stages, balades en forêt...)",
    },
    {
        img: "/images/CA/catherinelr.png",
        name: "Catherine Laroche",
        role: "Membre",
        specs: ["Travaux", "Entretien"],
        bio: "Adhérente de la SHEVA depuis 1985, vous pouvez me trouver : <br/><br/><strong>A cheval :</strong> <br/>Le jeudi soir, reprise G7 de 20h30. <br/><br/><strong>Dans les locaux de la SHEVA :</strong> <br/>Le jeudi soir à partir de 20h et en nocturne après ma reprise.",
    },
    {
        img: "/images/CA/alice.jpeg",
        name: "Alice Sibeud",
        role: "Membre",
        specs: ["Animation", "Communication"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>Je suis responsable du développement patrimonial dans une cie d'assurance. <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Impliquée dans la communication, l'animation et la vie du poney-club. <br/><br/>📅 <strong>Reprises</strong> <br/>Galop 2 le vendredi soir à 19h30 et le samedi à 13h. Vous pouvez également me trouver le samedi matin, j'accompagne mon fils qui est en galop d'or. <br/><br/>✌️ <strong>Motivation</strong> <br/>J'apprécie tout particulièrement l'ambiance chaleureuse de la SHEVA, l'esprit qui y règne… et bien sûr les apéritifs régulièrement partagés !",
    },
    {
        img: "/images/CA/caroline.jpg",
        name: "Caroline Salles",
        role: "Membre",
        specs: ["Animation", "Retraite chevaux & poneys"],
        bio: "<strong>Dans la vie de tous les jours</strong> <br/>🕵🏻‍♀️ <br/><br/>🏇 <strong>Rôle au CA</strong> <br/>Impliquée dans la retraite des chevaux et poneys en lien avec l'Après SHEVA, l'animation et la vie du club. <br/><br/>📅 <strong>Reprises</strong> <br/>Je monte tous les samedis matins à 11H30 dans la reprise Galop 7. <br/><br/>✌️ <strong>Motivation</strong> <br/>J'adore l'esprit familial de la SHEVA et l'accueil incomparable qui m'a été réservé depuis le premier jour où j'y suis arrivée pour ma reprise du jeudi soir il y a plus de 10 ans, sans jamais y avoir mis les pieds avant. J'adore l'ambiance, l'attention qui est portée aux chevaux et surtout les apéros avec ma reprise du samedi matin !!!",
    },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function CentrePage() {
    return (
        <>
            <Nav transparent />
            <main
                className="hm-root"
                style={{ background: "#fff", color: "#0F2A2C" }}
            >
                <PageHero
                    crumbs={[{ label: "Le centre équestre" }]}
                    title="Le Centre Équestre SHEVA"
                    subtitle="Découvrez notre histoire, nos installations et l'équipe qui fait vivre la passion équestre depuis plus de 75 ans."
                    image="/images/Images-illustrations/carriere-illustration.avif"
                    links={[
                        { label: "Notre histoire", href: "#histoire" },
                        { label: "Installations", href: "#installations" },
                        { label: "L'association", href: "#association" },
                        { label: "L'équipe", href: "#equipe" },
                    ]}
                />

                {/* ── CHIFFRES ──────────────────────────────────────────── */}
                <section className="ct-stats-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-stats">
                                {stats.map((s) => (
                                    <div key={s.label} className="ct-stat">
                                        <div className="ct-stat-v hm-display">
                                            {s.value}
                                        </div>
                                        <div className="ct-stat-l">
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── HISTOIRE ──────────────────────────────────────────── */}
                <section id="histoire" className="ct-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-story">
                                <div className="ct-story-text">
                                    <h2
                                        className="hm-h2 hm-display"
                                        style={{ marginBottom: 28 }}
                                    >
                                        75 ans de passion
                                    </h2>
                                    <p>
                                        La <strong>SHEVA</strong> puise ses
                                        racines à l&apos;
                                        <strong>
                                            École Vétérinaire d&apos;Alfort
                                        </strong>
                                        , où l&apos;équitation était autrefois
                                        une matière essentielle pour la
                                        formation des étudiants. Devenue{" "}
                                        <strong>
                                            association loi 1901 en 1949
                                        </strong>
                                        , elle s&apos;est ouverte à tous les
                                        cavaliers, enfants comme adultes, dans
                                        une ambiance conviviale et familiale,
                                        fondée sur le partage, la bienveillance
                                        et le respect du cheval.
                                    </p>
                                    <p>
                                        En <strong>2023</strong>, la SHEVA a
                                        franchi une nouvelle étape en
                                        s&apos;installant sur{" "}
                                        <strong>
                                            4,5 hectares d&apos;installations
                                            modernes
                                        </strong>{" "}
                                        au Parc Interdépartemental des Sports
                                        Paris Val-de-Marne. Ces infrastructures
                                        spacieuses et performantes permettent de
                                        proposer une équitation de qualité, tout
                                        en préservant l&apos;esprit de
                                        l&apos;École :{" "}
                                        <strong>
                                            passion, rigueur et transmission des
                                            savoirs
                                        </strong>
                                        .
                                    </p>
                                    <p>
                                        Aujourd&apos;hui, la SHEVA combine
                                        histoire et modernité, offrant à chaque
                                        cavalier un cadre sûr et chaleureux pour
                                        progresser, découvrir et partager la
                                        passion du cheval.
                                    </p>
                                </div>
                                <ol className="ct-timeline">
                                    {timeline.map((t) => (
                                        <li key={t.year} className="ct-tl">
                                            <span className="ct-tl-year hm-display">
                                                {t.year}
                                            </span>
                                            <div className="ct-tl-body">
                                                <h3 className="ct-tl-title hm-display">
                                                    {t.title}
                                                </h3>
                                                <p className="ct-tl-desc">
                                                    {t.desc}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </Reveal>

                        {/* Valeurs */}
                        <Reveal delay={100}>
                            <h2
                                className="hm-h2 hm-display"
                                style={{
                                    margin: "80px 0 28px",
                                    fontSize: "clamp(28px, 3.4vw, 40px)",
                                }}
                            >
                                Nos valeurs
                            </h2>
                            <div className="ct-values">
                                {values.map((v) => (
                                    <div
                                        key={v.title}
                                        className={`ct-value ct-v-${v.tone}`}
                                    >
                                        <h3 className="ct-value-t hm-display">
                                            {v.title}
                                        </h3>
                                        <p className="ct-value-d">{v.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── INSTALLATIONS ─────────────────────────────────────── */}
                <section id="installations" className="ct-sec ct-sec-mist">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">
                                        Nos installations
                                    </h2>
                                    <p className="ct-lead">
                                        Manège olympique, grande carrière,
                                        écuries et paddocks : tout pour monter
                                        par tous les temps et offrir à nos
                                        chevaux le meilleur confort.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={100}>
                            <div className="ct-installs">
                                {installations.map((it) => (
                                    <article
                                        key={it.title}
                                        className="ct-install"
                                    >
                                        <div className="ct-install-photo">
                                            <Image
                                                src={assetPath(it.img)}
                                                alt={it.title}
                                                fill
                                                sizes="(max-width: 767px) 82vw, (max-width: 1023px) 50vw, 420px"
                                                style={{ objectFit: "cover" }}
                                            />
                                        </div>
                                        <div className="ct-install-body">
                                            <h3 className="ct-install-t hm-display">
                                                {it.title}
                                            </h3>
                                            <div className="ct-specs">
                                                {it.specs.map((sp) => (
                                                    <span
                                                        key={sp}
                                                        className="ct-tag"
                                                    >
                                                        {sp}
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="ct-install-d">
                                                {it.desc}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                            <p className="ct-swipe-hint">
                                Faites glisser pour voir les 6 espaces →
                            </p>
                            <div className="ct-equip">
                                {equipment.map((e) => (
                                    <span key={e}>{e}</span>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── GALERIE ───────────────────────────────────────────── */}
                <PhotoGallery />

                {/* ── ASSOCIATION ───────────────────────────────────────── */}
                <section id="association" className="ct-sec ct-asso">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">
                                        Une association loi 1901
                                    </h2>
                                    <p className="ct-lead">
                                        Chaque cavalier de la SHEVA est adhérent
                                        de l&apos;association : une gestion
                                        transparente et démocratique, où chacun
                                        peut s&apos;impliquer dans la vie du
                                        club.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={100}>
                            <div className="ct-org">
                                {orgItems.map((o) => (
                                    <div key={o.title} className="ct-org-card">
                                        <h3 className="ct-org-t hm-display">
                                            {o.title}
                                        </h3>
                                        <ul>
                                            {o.items.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                            <div className="ct-join">
                                <div className="ct-join-card">
                                    <div>
                                        <h3 className="hm-display">
                                            Devenez bénévole
                                        </h3>
                                        <p>
                                            Organisation d&apos;événements,
                                            entretien des installations,
                                            animation des concours internes… La
                                            SHEVA vit grâce à ses bénévoles.
                                            Rejoignez-nous !
                                        </p>
                                    </div>
                                    <div className="ct-join-actions">
                                        <a
                                            href="mailto:ca@sheva.fr"
                                            className="hm-btn ct-btn-white"
                                        >
                                            Écrire au CA
                                        </a>
                                        <a
                                            href="#board"
                                            className="hm-btn hm-btn-glass"
                                        >
                                            Voir les membres
                                        </a>
                                    </div>
                                </div>
                                <div className="ct-docs-card">
                                    <h3 className="hm-display">
                                        Documents officiels
                                    </h3>
                                    <p>
                                        Statuts, règlement intérieur, conditions
                                        de vente et procès-verbaux des
                                        assemblées générales.
                                    </p>
                                    <DownloadPopup />
                                    <a
                                        href="mailto:ca@sheva.fr"
                                        className="ct-mail"
                                    >
                                        ca@sheva.fr
                                    </a>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── ÉQUIPE ────────────────────────────────────────────── */}
                <section id="equipe" className="ct-sec">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">
                                        L&apos;équipe
                                    </h2>
                                    <p className="ct-lead">
                                        6 enseignants diplômés d&apos;État pour
                                        que chaque cavalier trouve
                                        l&apos;équitation qui lui correspond, de
                                        l&apos;éveil poney dès 3 ans à la
                                        compétition.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                        <h3 className="ct-sub hm-display">Les enseignants</h3>
                        <div className="ct-people">
                            {teachers.map((t) => (
                                <PersonCard key={t.name} person={t} />
                            ))}
                        </div>
                        <h3 className="ct-sub hm-display">Les soigneurs</h3>
                        <div className="ct-people">
                            {groomers.map((g) => (
                                <PersonCard key={g.name} person={g} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CONSEIL D'ADMINISTRATION ──────────────────────────── */}
                <section id="board" className="ct-sec ct-sec-mist">
                    <div className="hm-wrap">
                        <Reveal>
                            <div className="ct-head">
                                <div>
                                    <h2 className="hm-h2 hm-display">
                                        Le conseil d&apos;administration
                                    </h2>
                                    <p className="ct-lead">
                                        Des adhérents bénévoles, élus par
                                        l&apos;assemblée générale, qui font
                                        avancer le club.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                        <h3 className="ct-sub hm-display">Le bureau</h3>
                        <div className="ct-people">
                            {bureau.map((m) => (
                                <PersonCard key={m.name} person={m} />
                            ))}
                        </div>
                        <h3 className="ct-sub hm-display">Les membres</h3>
                        <div className="ct-people">
                            {caMembers.map((m) => (
                                <PersonCard key={m.name} person={m} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
