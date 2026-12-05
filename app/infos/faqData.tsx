"use client";

import Link from "next/link";
import { useState } from "react";
import { TrouverReprise } from "@/components/TrouverReprise";

// Bouton « Trouver mon niveau » affiché dans la FAQ
function NiveauTools() {
    const [finderOpen, setFinderOpen] = useState(false);
    return (
        <>
            <button type="button" className="if-btn-orange" onClick={() => setFinderOpen(true)}>
                Trouver mon niveau →
            </button>
            <TrouverReprise isOpen={finderOpen} onClose={() => setFinderOpen(false)} />
        </>
    );
}

// ─── FAQ DATA ─────────────────────────────────────────────────────────────────
export const FAQ_SECTIONS = [
    {
        id: "niveaux",
        short: "Niveaux",
        title: "Choisir son niveau",
        items: [
            {
                q: "Comment évaluer mon niveau d'équitation et la reprise à laquelle s'inscrire ?",
                a: (
                    <>
                        Utilisez notre simulateur d&apos;auto-évaluation
                        disponible ci-dessous. Les niveaux Galop indiqués dans
                        nos cours correspondent au niveau{" "}
                        <strong>acquis</strong>, pas au niveau que vous
                        préparez. En cas de doute, nous recommandons fortement
                        de faire une séance d&apos;essai pour une évaluation
                        précise avec nos enseignants.
                        <br />
                        Les séances d&apos;essai ont lieu une fois par an au
                        mois de mai.
                        <span className="if-faq-tool">
                            <NiveauTools />
                        </span>
                    </>
                ),
            },
            {
                q: "Puis-je changer de niveau en cours d'année ?",
                a: (
                    <>
                        Le choix du niveau d'inscription engage votre
                        responsabilité. Aucun remboursement n'est possible en
                        cas de niveau inadapté. Il est donc crucial de bien
                        s'auto-évaluer ou de faire une séance d'essai avant
                        l'inscription définitive.
                        <br />
                        La SHEVA fera cependant son possible pour trouver une
                        place adaptée, mais sans garantie et sous réserve des
                        places disponibles.
                    </>
                ),
            },
            {
                q: "La séance d'essai est-elle obligatoire ?",
                a: "La séance d'essai est facultative mais fortement recommandée pour les cavaliers non-débutants. Elle permet d'évaluer précisément votre niveau et vous donne une priorité lors des inscriptions définitives pour choisir votre créneau.",
            },
            {
                q: "Comment s'inscrire à la séance d'essai ?",
                a: (
                    <>
                        Les séances d&apos;essai ont lieu en général au mois de
                        mai. L&apos;inscription se fait depuis votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        , quelques jours avant la séance d&apos;essai.
                    </>
                ),
            },
        ],
    },
    {
        id: "fonctionnement",
        short: "Fonctionnement",
        title: "Forfaits, reprises, annulations, vacances",
        items: [
            {
                q: "Quand ont lieu les inscriptions annuelles?",
                a: (
                    <>
                        Chaque année, les inscriptions ont lieu à partir du mois
                        de mai. Les inscriptions ouvrent en priorité aux
                        adhérents de la SHEVA, puis aux nouveaux cavaliers.
                        Consultez la rubrique{" "}
                        <Link href="/infos#inscriptions" className="faq-link">
                            Inscriptions
                        </Link>{" "}
                        pour les détails.
                    </>
                ),
            },
            {
                q: "Quel est le coût annuel de mon forfait ?",
                a: (
                    <>
                        Le détail des tarifs est disponible sur la page{" "}
                        <Link href="/planning#tarifs" className="faq-link">
                            Tarifs
                        </Link>
                        . Vous pouvez utiliser le simulateur pour évaluer votre
                        coût annuel en fonction de votre niveau et forfait.
                    </>
                ),
            },
            {
                q: "Combien de cours sont inclus dans un forfait ?",
                a: (
                    <>
                        Un forfait annuel comprend <strong>39 reprises</strong>{" "}
                        avec 6 reprises supplémentaires pour les vacances
                        scolaires (hors Toussaint, et sauf pour les niveaux Baby
                        et Débutant poney).
                        <br />
                        Un forfait semestriel comprend 19 ou 20 reprises avec 2
                        ou 4 reprises supplémentaires pour les vacances
                        scolaires en fonction du semestre.
                        <br />
                        <br />
                        Consultez la section{" "}
                        <Link href="/planning#planning" className="faq-link">
                            Planning
                        </Link>{" "}
                        pour les détails.
                    </>
                ),
            },
            {
                q: "J'ai un imprévu pour une reprise, comment récupérer mon cours ?",
                a: (
                    <>
                        Vous devez vous désinscrire au minimum{" "}
                        <strong>24 heures avant</strong> votre cours pour
                        générer un bon de récupération. Ce bon est valable{" "}
                        <strong>dès votre désinscription </strong>
                        et pendant <strong>2 mois</strong> à partir de la date
                        du cours annulé, selon les places disponibles.
                        <br />
                        Quota : 6 bons par forfait annuel, 3 par forfait
                        semestriel. Pas de récupération sur les séances
                        d&apos;obstacle ni pendant le dernier mois de la saison.
                        <br />
                        <br />
                        ❗ En cas d&apos;imprévu de dernière minute (moins de
                        24h), désinscrivez-vous quand même et prévenez votre
                        moniteur en appelant la SHEVA.
                        <br />
                        <br />
                        <Link href="/infos#fonctionnement" className="faq-link">
                            → Voir la section Fonctionnement
                        </Link>
                        <br />
                        <br />❗ Les annulations se font depuis votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        . C'est depuis cet espace que vous pouvez également vous
                        inscrire aux récupérations, depuis l'onglet "Mes
                        récupérations".
                        <br />
                        <strong>Attention : </strong>La SHEVA offre la
                        possibilité de récupérer les reprises, mais il ne s'agit
                        pas d'une garantie. La possibilité de récupérer dépend
                        des places disponibles dans les cours (d’où l’importance
                        de vous désinscrire dès que vous avez connaissance d’une
                        absence à venir pour libérer votre place pour d’autres
                        cavaliers intéressés par une récupération).
                    </>
                ),
            },
            {
                q: "Que se passe-t-il pendant les vacances scolaires ?",
                a: (
                    <>
                        Pendant les vacances de Noël, Hiver et Printemps, un
                        planning spécial est mis en place avec des reprises
                        d&apos;1 heure par semaine, incluses dans votre forfait
                        (sauf Baby et Débutant poney).
                        <br />
                        <br />
                        Pour vous inscrire : dans l&apos;onglet &quot;Mes
                        Récupérations&quot; de votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        , sélectionnez un bon{" "}
                        <strong>&quot;Reprise vacances&quot;</strong> puis la
                        reprise qui vous convient. Ces bons ne sont pas
                        utilisables en dehors des périodes de vacances.
                        <br />
                        <Link href="/planning" className="faq-link">
                            → Voir le planning des vacances
                        </Link>
                    </>
                ),
            },
            {
                q: "À quelle heure dois-je arriver pour mon cours ?",
                a: "Vous devez arriver 30 minutes avant l'heure de votre reprise pour vous occuper de votre monture (pansage, sellage). Prévoyez également 20 minutes après la reprise pour les soins et le rangement du matériel. Au-delà de ces créneaux, la SHEVA n'est plus responsable en cas d'incidents.",
            },
        ],
    },
    {
        id: "espace",
        short: "Espace perso",
        title: "Espace Personnel en Ligne",
        items: [
            {
                q: "Comment créer son compte personnel ? (première connexion)",
                a: (
                    <>
                        Rendez-vous sur votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        .
                        <br />
                        <br />
                        👉 Cliquez sur &quot;Créer un compte&quot; et remplissez
                        les informations demandées.
                        <br />
                        ⚠️ Renseignez correctement votre adresse email, elle
                        sera utilisée pour vous envoyer vos identifiants.
                        <br />
                        <br />
                        👉 Vous recevrez un email de confirmation avec vos
                        identifiants, puis pourrez accéder à toutes les
                        fonctionnalités.
                    </>
                ),
            },
            {
                q: "Comment modifier mes informations personnelles ?",
                a: (
                    <>
                        Connectez-vous à votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        , cliquez sur l&apos;icône 👤 en haut à droite, puis sur
                        &quot;Mon Profil&quot;. Depuis cette fenêtre, vous
                        pouvez modifier vos informations personnelles.
                    </>
                ),
            },
            {
                q: "Comment consulter mes factures ?",
                a: (
                    <>
                        Connectez-vous à votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        , cliquez sur l&apos;icône 👤 en haut à droite, puis sur
                        &quot;Mes factures&quot;. Vous y retrouverez
                        l&apos;ensemble de vos factures.
                    </>
                ),
            },
        ],
    },
    {
        id: "inscriptions-faq",
        short: "Inscriptions",
        title: "Inscriptions",
        items: [
            {
                q: "Comment souscrire à un forfait et s'inscrire à une reprise régulière ?",
                a: (
                    <>
                        Connectez-vous à votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        .
                        <br />
                        <br />
                        👉 Allez dans l&apos;onglet &quot;Forfaits&quot; →
                        &quot;Acheter un forfait&quot;.
                        <br />
                        👉 Sélectionnez le forfait souhaité puis choisissez la
                        reprise (jour et heure fixes) à votre niveau.
                        <br />
                        👉 Rendez-vous dans votre panier pour régler et valider
                        votre inscription.
                    </>
                ),
            },
            {
                q: "Comment s'inscrire à une activité / stage ?",
                a: (
                    <>
                        Connectez-vous à votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        . Allez dans l&apos;onglet &quot;Activités&quot; et
                        sélectionnez celle à laquelle vous souhaitez vous
                        inscrire, puis rendez-vous dans votre panier pour
                        régler.
                    </>
                ),
            },
            {
                q: "Comment s'inscrire à une récupération ou une reprise de vacances ?",
                a: (
                    <>
                        Connectez-vous à votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        . Allez dans l&apos;onglet &quot;Reprises&quot; →
                        &quot;Mes récupérations&quot;.
                        <br />
                        <br />
                        👉 Sélectionnez le bon de récupération dans le menu à
                        gauche. ❗ Les bons ont une date d&apos;expiration —
                        utilisez en priorité ceux qui expirent le plus tôt.
                        <br />
                        👉 Une fois le bon sélectionné, filtrez les reprises par
                        date et cliquez sur &quot;S&apos;inscrire&quot;.
                    </>
                ),
            },
            {
                q: "Comment s'inscrire à une reprise isolée (hors bons de récupération) ?",
                a: (
                    <>
                        Connectez-vous à votre{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        . Allez dans l&apos;onglet &quot;Cartes&quot; →
                        &quot;Acheter une carte&quot;. Ajoutez-la à votre panier
                        et réglez l&apos;achat.
                        <br />
                        <br />
                        Ensuite, allez dans &quot;Reprises&quot; →
                        &quot;S&apos;inscrire à une reprise&quot; et
                        sélectionnez la reprise souhaitée selon les
                        disponibilités.
                    </>
                ),
            },
        ],
    },
    {
        id: "paiement",
        short: "Paiement",
        title: "Tarifs & Paiement",
        items: [
            {
                q: "Quels sont les modes de paiement acceptés ?",
                a: (
                    <>
                        <strong>Pour les forfaits :</strong>
                        <br />
                        👉 Par CB en ligne en 1 fois ou 4 fois sans frais (min.
                        500 €)
                        <br />
                        👉 Acompte en CB + solde par 1 ou 2 chèques à remettre
                        rapidement à la SHEVA (datés au jour du règlement, à
                        l&apos;ordre de « SHEVA », avec le nom du cavalier
                        inscrit au dos).
                        <br />
                        👉 Le règlement du forfait doit être fait avant la
                        première reprise.
                        <br />
                        <br />
                        Pour les activités et stages, le paiement se fait
                        uniquement par CB depuis l&apos;{" "}
                        <a
                            href="https://cloud6.kavalog.fr/SHEVA/"
                            className="faq-link"
                        >
                            Espace Personnel
                        </a>
                        .
                    </>
                ),
            },
            {
                q: "Y a-t-il des réductions applicables ?",
                a: (
                    <>
                        📌 Remise sur la cotisation à partir du 3ème membre de
                        la famille (même nom, même adresse, inscription
                        simultanée) :
                        <br />
                        👉 3ème membre : 50% de réduction
                        <br />
                        👉 À partir du 4ème membre : 75% de réduction
                        <br />
                        La réduction s&apos;applique par tarifs décroissants.
                    </>
                ),
            },
            {
                q: "Puis-je être remboursé en cas d'arrêt ?",
                a: (
                    <>
                        Aucun remboursement n&apos;est possible sauf couverture
                        par une assurance facultative (interruption/annulation).
                        Nous recommandons fortement de souscrire cette assurance
                        lors de l&apos;inscription.{" "}
                        <Link href="/planning#annulation" className="faq-link">
                            → Voir les modalités
                        </Link>
                    </>
                ),
            },
        ],
    },
    {
        id: "securite",
        short: "Sécurité",
        title: "Sécurité & Matériel",
        items: [
            {
                q: "Le matériel est-il fourni par le club ?",
                a: (
                    <>
                        Tout est détaillé dans la section{" "}
                        <Link href="/infos#materiel" className="faq-link">
                            Matériel
                        </Link>
                        . Pour votre sécurité, pensez bien à vous équiper
                        d&apos;un casque homologué et de boots ou bottes
                        adaptées.
                    </>
                ),
            },
            {
                q: "Mon enfant mineur est-il surveillé en permanence ?",
                a: "Les enfants mineurs sont sous la responsabilité de la SHEVA uniquement pendant : 30 minutes avant la reprise + durée de la reprise + 20 minutes après. En dehors de ces créneaux, aucune surveillance n'est assurée par le club.",
            },
            {
                q: "Puis-je amener mon chien au centre ?",
                a: "Oui, les chiens sont autorisés mais doivent être obligatoirement tenus en laisse dans toute l'enceinte du club. Aucun comportement risquant d'effrayer les chevaux n'est autorisé.",
            },
        ],
    },
    {
        id: "pratique",
        short: "Vie pratique",
        title: "Vie Pratique",
        items: [
            {
                q: "Où puis-je acheter le matériel d'équitation ?",
                a: (
                    <>
                        Le matériel peut être acheté dans les magasins de sport
                        généralistes (Décathlon, GO Sport) ou dans des selleries
                        spécialisées. Les adhérents SHEVA bénéficient d&apos;une
                        remise de <strong>10% à la Sellerie du Bois</strong> (
                        <a
                            href="https://horse-prestige.fr/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="faq-link"
                        >
                            horse-prestige.fr
                        </a>
                        ) à Charenton-Le-Pont sur présentation de leur licence.
                    </>
                ),
            },
            {
                q: "Y a-t-il des vestiaires et des douches ?",
                a: "Le club dispose de sanitaires. Il n'y a pas de douches. Les vestiaires sont en cours d'aménagement et seront bientôt disponibles.",
            },
            {
                q: "Puis-je venir visiter le club avant de m'inscrire ?",
                a: "Bien sûr ! Vous pouvez venir visiter le club pendant nos horaires d'ouverture pour découvrir nos installations et discuter avec l'équipe enseignante. Contactez-nous pour organiser votre visite.",
            },
        ],
    },
];

