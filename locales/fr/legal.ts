// Legal and trust pages (prompts/12 §Legal — the heaviest set of the six). Authored in French. Bodies are HTML.
// The mandatory LCEN items (éditeur, directeur de la publication, hébergeur) come from env so nothing here names a
// company or a domain (gate 22); set ORG_NAME, ORG_ADDRESS, CONTACT_EMAIL, HOST_NAME and PUBLICATION_DIRECTOR before launch.
import type { StaticPage } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/fr').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const ORG = process.env.ORG_NAME ?? 'l’éditeur du site';
const ORG_ADDRESS = process.env.ORG_ADDRESS ?? 'adresse communiquée sur demande';
const EMAIL = process.env.CONTACT_EMAIL ?? 'contact@example.com';
const HOST = process.env.HOST_NAME ?? 'Railway Corporation, 548 Market St, San Francisco, CA 94104, États-Unis';
const DIRECTOR = process.env.PUBLICATION_DIRECTOR ?? ORG;
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;

export const statics: StaticPage[] = [
  {
    slug: 'confidentialite',
    title: 'Politique de confidentialité et protection des données',
    h1: 'Politique de confidentialité',
    footerLabel: 'Confidentialité',
    description: 'Quelles données ce site traite, pourquoi, combien de temps, et comment exercer vos droits. Aucun cookie, aucun traceur, aucun script tiers.',
    body: `
<p>Cette page décrit ce que ce site fait, et surtout ce qu’il ne fait pas, avec les données personnelles. Le responsable du traitement est ${ORG} (${ORG_ADDRESS}), joignable à ${mail}. Le site est un annuaire statique : il n’a ni compte utilisateur, ni formulaire de connexion, ni système de paiement.</p>
<h2>Données des visiteurs</h2>
<p>Le site ne dépose aucun cookie et ne charge aucun script tiers : pas de mesure d’audience externe, pas de publicité, pas de bouton de partage. Les seules données techniques traitées sont les journaux du serveur d’hébergement (adresse IP, page demandée, horodatage, navigateur), conservés au maximum trente jours pour la sécurité et le diagnostic des pannes. Ils ne sont ni croisés avec d’autres sources ni utilisés pour vous profiler. Si un compteur de fréquentation auto-hébergé et sans cookie était ajouté un jour, cette page serait mise à jour avant sa mise en service ; voir aussi la page <a href="${h('cookies')}">cookies</a>.</p>
<h2>Données des créatrices référencées</h2>
<p>Chaque fiche affiche des informations rendues publiques par la créatrice elle-même sur sa page officielle ou transmises par nos sources (le réseau d’agences de l’éditeur et un annuaire partenaire) : pseudonyme, prénom ou nom de scène, ville et pays, langues, catégories de contenu, types de liens, signal d’activité, dates d’ajout et de vérification, et une seule photo de profil non explicite dont les métadonnées ont été supprimées. Nous ne collectons aucune donnée sensible et n’hébergeons aucun contenu payant. La base légale de ce traitement est l’intérêt légitime de l’éditeur à proposer un index de pages officielles, mis en balance avec les droits des personnes : toute créatrice peut demander à tout moment le retrait définitif de sa fiche via la page <a href="${h('suppression')}">suppression</a>, sans avoir à se justifier.</p>
<h2>Durée de conservation</h2>
<p>Les fiches sont reconstruites à chaque mise à jour des sources et disparaissent lorsque la source ne les fournit plus ou lorsqu’un retrait est demandé. La liste des retraits est conservée sans limite de durée, sous forme d’empreinte cryptographique du pseudonyme, précisément pour qu’une fiche retirée ne réapparaisse jamais.</p>
<h2>Vos droits</h2>
<p>Conformément au règlement général sur la protection des données, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité sur les données qui vous concernent. Écrivez à ${mail} en précisant la page concernée ; nous répondons sous un mois. Vous pouvez aussi saisir la Commission nationale de l’informatique et des libertés (CNIL) si vous estimez que vos droits ne sont pas respectés.</p>
<h2>Transferts et sous-traitants</h2>
<p>Le site est hébergé par ${HOST}. Les journaux techniques peuvent donc être traités hors de l’Union européenne, dans le cadre des garanties contractuelles prévues par le RGPD. Aucune donnée n’est vendue ni transmise à des tiers à des fins commerciales. Pour toute question, la page <a href="${h('contact')}">contact</a> indique quoi inclure dans votre message.</p>`,
  },
  {
    slug: 'conditions',
    title: 'Conditions d’utilisation du site',
    h1: 'Conditions d’utilisation',
    footerLabel: 'Conditions',
    description: 'Les règles d’utilisation de cet annuaire : accès réservé aux adultes, liens vers des pages officielles, aucun contenu hébergé, responsabilité.',
    body: `
<p>En consultant ce site, vous acceptez les conditions ci-dessous. Si vous ne les acceptez pas, quittez le site.</p>
<h2>Accès réservé aux adultes</h2>
<p>Le site référence des pages destinées aux adultes. Il est réservé aux personnes ayant 18 ans révolus, ou l’âge de la majorité applicable là où elles se trouvent si celui-ci est plus élevé, et là où la consultation de ce type de contenu est légale. Un avertissement est affiché à chaque visite ; en continuant, vous confirmez remplir ces conditions.</p>
<h2>Nature du service</h2>
<p>Ce site est un annuaire : il regroupe des informations publiques sur des créatrices et des liens vers leurs pages officielles sur des plateformes tierces. Il n’héberge, ne vend et ne diffuse aucun contenu payant, aucune photo ou vidéo au-delà d’une image de profil non explicite. Tout abonnement, paiement ou échange avec une créatrice se fait sur la plateforme concernée, selon ses propres conditions, que vous devez lire et accepter séparément. Le site est indépendant et n’est affilié à aucune de ces plateformes ; leurs noms sont cités uniquement pour décrire où se trouve la page officielle.</p>
<h2>Exactitude et disponibilité</h2>
<p>Les informations sont vérifiées à la main à l’ajout puis recontrôlées régulièrement, comme expliqué sur la page <a href="${h('notre-verification')}">notre vérification</a>, mais elles peuvent changer entre deux passages. Nous ne garantissons ni qu’un lien reste actif, ni qu’une page gratuite ou un essai reste disponible, ni que les informations d’une fiche soient exactes à l’instant où vous les lisez. Le service est fourni « en l’état », sans garantie de disponibilité continue.</p>
<h2>Usages interdits</h2>
<p>Il est interdit d’extraire massivement le contenu du site (scraping), de republier les fiches ou les images, de se faire passer pour l’éditeur ou pour une créatrice référencée, et d’utiliser le site pour harceler, menacer ou identifier une personne contre son gré. Les créatrices référencées peuvent demander le retrait de leur fiche à tout moment via la page <a href="${h('suppression')}">suppression</a>.</p>
<h2>Responsabilité</h2>
<p>L’éditeur ne saurait être tenu responsable du contenu des pages tierces vers lesquelles le site renvoie, des transactions que vous y effectuez, ni des dommages indirects liés à l’utilisation du site. Rien dans ces conditions ne limite la responsabilité que la loi interdit de limiter.</p>
<h2>Modifications et droit applicable</h2>
<p>Ces conditions peuvent être modifiées ; la version en ligne fait foi et la date de mise à jour figure sur la page <a href="${h('politique-mise-a-jour')}">mises à jour</a>. Elles sont régies par le droit français. En cas de litige, et à défaut de solution amiable via la page <a href="${h('contact')}">contact</a>, les tribunaux français sont compétents, sous réserve des règles impératives protégeant les consommateurs.</p>`,
  },
  {
    slug: 'cookies',
    title: 'Cookies et traceurs : aucun sur ce site',
    h1: 'Cookies',
    footerLabel: 'Cookies',
    description: 'Ce site ne dépose aucun cookie et ne charge aucun traceur, ce qui explique l’absence de bandeau de consentement. Voici ce que cela signifie concrètement.',
    body: `
<p>Vous n’avez pas vu de bandeau de consentement en arrivant ici, et ce n’est pas un oubli : ce site ne dépose aucun cookie, ne stocke rien dans votre navigateur et ne charge aucun script provenant d’un tiers.</p>
<h2>Ce que le site ne fait pas</h2>
<ul>
<li>Aucun cookie, ni de session ni de suivi, n’est déposé sur votre appareil.</li>
<li>Aucun outil de mesure d’audience externe, aucune régie publicitaire, aucun pixel de réseau social n’est chargé.</li>
<li>Aucune police de caractères, aucune vidéo, aucun bouton de partage n’est appelé depuis un serveur tiers.</li>
<li>Les liens vers les pages officielles des créatrices sont de simples liens : cliquer dessus ne nous transmet rien.</li>
</ul>
<h2>Pourquoi il n’y a pas de bandeau</h2>
<p>La réglementation impose de recueillir votre consentement avant de déposer un cookie ou un traceur non nécessaire au fonctionnement du site. Comme rien n’est déposé, il n’y a rien à consentir, et un bandeau ne ferait que ralentir la page. C’est un choix délibéré, expliqué plus largement sur la page <a href="${h('confidentialite')}">confidentialité</a> : le site fonctionne entièrement en pages statiques servies telles quelles, sans calcul à la demande ni personnalisation.</p>
<h2>Ce qui reste</h2>
<p>La seule trace de votre visite est le journal technique du serveur d’hébergement, conservé au plus trente jours pour la sécurité, sans croisement ni profilage. Les plateformes vers lesquelles le site renvoie appliquent leurs propres règles en matière de cookies une fois que vous êtes chez elles ; elles ne dépendent pas de nous.</p>
<h2>Si cela devait changer</h2>
<p>Si un compteur de fréquentation auto-hébergé et sans cookie était un jour ajouté, il serait décrit ici et sur la page confidentialité avant sa mise en service. Si un traceur nécessitant un consentement devait apparaître, un bandeau conforme serait affiché avant tout dépôt. Vous pouvez à tout moment vérifier ce que le site dépose avec les outils de développement de votre navigateur, et nous signaler une anomalie via la page <a href="${h('contact')}">contact</a>.</p>`,
  },
  {
    slug: 'dmca',
    title: 'Signaler une atteinte au droit d’auteur (DMCA / LCEN)',
    h1: 'Droit d’auteur et retrait de contenu',
    footerLabel: 'DMCA',
    description: 'Procédure de notification et de retrait pour les titulaires de droits : ce que le site affiche, ce qu’une notification doit contenir, délais et contestation.',
    body: `
<p>Ce site n’héberge aucun contenu payant, aucune vidéo et aucune image au-delà d’une photo de profil non explicite par créatrice, accompagnée d’informations publiques. Si vous estimez malgré tout qu’un élément affiché ici porte atteinte à vos droits, voici comment le signaler. La procédure suit l’esprit du DMCA américain et les exigences de la loi française pour la confiance dans l’économie numérique (LCEN).</p>
<h2>Ce que vous pouvez signaler</h2>
<ul>
<li>Une photo de profil dont vous êtes l’auteur ou le titulaire des droits et qui est affichée sans votre accord.</li>
<li>Une fiche qui utilise votre nom de scène ou votre pseudonyme sans que vous soyez la personne concernée.</li>
<li>Toute reproduction que vous jugez non autorisée.</li>
</ul>
<p>Si vous êtes la créatrice référencée et souhaitez simplement ne plus figurer dans l’annuaire, la page <a href="${h('suppression')}">suppression</a> est plus rapide : aucune preuve de droit d’auteur n’est nécessaire, seulement la preuve que le profil est le vôtre.</p>
<h2>Contenu d’une notification valable</h2>
<p>Envoyez votre notification à ${mail} avec, conformément à l’article 6-I-5 de la LCEN :</p>
<ul>
<li>vos nom, prénom, adresse et, pour une personne morale, sa forme, sa dénomination et son siège ;</li>
<li>l’identification précise de l’œuvre ou de l’élément protégé (par exemple l’image d’origine ou l’URL où elle est publiée légitimement) ;</li>
<li>l’URL exacte de la page de ce site où se trouve l’élément contesté ;</li>
<li>les motifs juridiques du retrait demandé ;</li>
<li>une déclaration de bonne foi attestant que vous êtes titulaire des droits ou autorisé à agir pour leur compte, et une signature (électronique acceptée).</li>
</ul>
<h2>Traitement</h2>
<p>Une notification complète est traitée sous cinq jours ouvrés. Si elle est fondée, l’élément est retiré à la reconstruction suivante du site, en général sous vingt-quatre heures, et la personne concernée est informée lorsque c’est possible. Une notification incomplète vous est renvoyée avec l’indication de ce qui manque. Les notifications manifestement abusives peuvent engager la responsabilité de leur auteur.</p>
<h2>Contestation</h2>
<p>Si un élément vous concernant a été retiré et que vous estimez le retrait injustifié, écrivez à la même adresse avec l’URL retirée, vos coordonnées et les raisons de votre contestation ; nous vous répondons sous cinq jours ouvrés. Les autres demandes passent par la page <a href="${h('contact')}">contact</a>.</p>`,
  },
  {
    slug: 'suppression',
    title: 'Demander le retrait définitif de sa fiche',
    h1: 'Suppression d’une fiche',
    footerLabel: 'Suppression',
    description: 'Tu es créatrice et tu ne veux pas figurer dans l’annuaire ? Voici comment demander un retrait définitif, ce qu’il faut prouver et ce qui se passe ensuite.',
    body: `
<p>Toute créatrice référencée peut demander le retrait de sa fiche, à tout moment, sans avoir à donner de raison. Le retrait est définitif : la fiche ne revient pas à la prochaine mise à jour des sources, ni à la suivante.</p>
<h2>Comment faire la demande</h2>
<p>Écris à ${mail} avec l’URL de ta fiche sur ce site et ton pseudonyme sur la plateforme. Pour éviter qu’une personne mal intentionnée fasse retirer la fiche de quelqu’un d’autre, la demande doit venir d’un canal qui prouve que le profil est bien le tien : au choix, un message depuis l’adresse e-mail liée au compte, un message depuis l’un des réseaux sociaux listés sur ta fiche, ou un message envoyé via la messagerie de la plateforme depuis le compte concerné (dis-le-nous par e-mail et nous te répondons là-bas). Une capture d’écran seule ne suffit pas.</p>
<h2>Ce qui se passe ensuite</h2>
<ul>
<li>Nous confirmons la réception sous deux jours ouvrés.</li>
<li>Le pseudonyme est ajouté à la liste des retraits sous forme d’empreinte cryptographique ; cette liste est appliquée avant toute autre étape de construction du site et n’est jamais remise à zéro.</li>
<li>La fiche disparaît à la reconstruction suivante, en général sous vingt-quatre heures, et son adresse renvoie ensuite un code « 410 Gone » pour signaler aux moteurs de recherche que la page a été retirée volontairement.</li>
<li>La fiche est aussi retirée des plans de site et des listes par ville, catégorie et type de lien.</li>
</ul>
<h2>Corriger plutôt que supprimer</h2>
<p>Si tu veux rester dans l’annuaire mais qu’une information est fausse (ville, langues, catégories, lien mort, photo à remplacer), dis-le-nous par le même canal : la correction passe à la reconstruction suivante. La façon dont les fiches sont construites et vérifiées est décrite sur la page <a href="${h('notre-verification')}">notre vérification</a>.</p>
<h2>Si tu n’es pas la créatrice</h2>
<p>Un tiers ne peut pas faire retirer une fiche à la place de la personne concernée, sauf représentant légal ou agence mandatée, avec justificatif. Pour une question de droit d’auteur, la page <a href="${h('dmca')}">DMCA</a> décrit la procédure ; pour tout le reste, la page <a href="${h('contact')}">contact</a>.</p>`,
  },
  {
    slug: 'contact',
    title: 'Nous contacter : suppression, correction, droits, presse',
    h1: 'Contact',
    footerLabel: 'Contact',
    description: 'Comment joindre l’éditeur de l’annuaire, quoi inclure selon le type de demande (retrait, correction, droits, presse) et sous quel délai nous répondons.',
    body: `
<p>Le moyen le plus simple de nous joindre est l’adresse ${mail}. Le site n’a pas de formulaire ni de messagerie interne, précisément pour ne rien collecter de plus que ce que tu choisis de nous écrire. L’éditeur est ${ORG} ; les mentions obligatoires figurent sur la page <a href="${h('mentions-legales')}">mentions légales</a>.</p>
<h2>Selon ta demande</h2>
<ul>
<li><strong>Retrait d’une fiche</strong> — envoie l’URL de la fiche et ton pseudonyme, depuis un canal qui prouve que le profil est le tien. La procédure complète est sur la page <a href="${h('suppression')}">suppression</a>.</li>
<li><strong>Correction d’une information</strong> — indique l’URL de la fiche, le champ concerné et la valeur correcte. Si la demande vient d’un canal vérifiable, elle est appliquée à la reconstruction suivante.</li>
<li><strong>Lien mort ou essai expiré</strong> — l’URL de la fiche suffit ; nous recontrôlons le lien et mettons la fiche à jour.</li>
<li><strong>Droits sur tes données</strong> — accès, rectification, effacement, opposition : précise la page concernée et ce que tu demandes. Les détails sont sur la page <a href="${h('confidentialite')}">confidentialité</a>.</li>
<li><strong>Droit d’auteur</strong> — suis la procédure de la page <a href="${h('dmca')}">DMCA</a> pour que la notification soit complète du premier coup.</li>
<li><strong>Presse, partenariats, agences</strong> — décris ton projet en quelques lignes ; nous ne vendons ni liens ni placements et ne répondons pas aux propositions de netlinking payant.</li>
</ul>
<h2>Délais</h2>
<p>Nous accusons réception sous deux jours ouvrés et répondons sur le fond sous cinq jours ouvrés pour les retraits, corrections et notifications de droit d’auteur, et sous un mois pour les demandes liées aux données personnelles, comme la loi le prévoit. Les changements sur le site sont visibles à la reconstruction suivante, en général sous vingt-quatre heures.</p>
<h2>Ce que nous ne traitons pas</h2>
<p>Nous ne sommes pas la plateforme : nous ne pouvons rien faire pour un problème de paiement, d’abonnement ou de compte sur la page officielle d’une créatrice. Adresse-toi au support de la plateforme concernée. Nous ne transmettons pas non plus de messages aux créatrices ; leurs réseaux sociaux sont indiqués sur chaque fiche pour ça.</p>`,
  },
  {
    slug: 'notre-verification',
    title: 'Notre méthode de vérification et de sélection',
    h1: 'Notre vérification',
    footerLabel: 'Notre vérification',
    description: 'D’où viennent les fiches, comment l’âge adulte est vérifié, ce que nous contrôlons à la main à chaque passage, et comment marche le classement.',
    body: `
<p>Cette page explique comment une créatrice entre dans l’annuaire, ce que nous vérifions, à quel rythme, et ce que nous refusons. Elle est volontairement précise : un annuaire ne vaut que par ce qu’il contrôle réellement.</p>
<h2>Les sources</h2>
<p>Les fiches viennent de deux sources : le réseau d’agences de l’éditeur, dont chaque créatrice est connue personnellement, et un annuaire partenaire dont les profils portent un badge de vérification. Les deux sources sont fusionnées par pseudonyme ; en cas de désaccord, la fiche la plus complète l’emporte, les liens sont réunis et la date de vérification la plus récente est retenue. Aucune fiche n’est créée à partir d’une recherche sur la plateforme ou d’un réseau social.</p>
<h2>La vérification d’âge adulte</h2>
<p>Une fiche ne peut être construite que si la source a consigné une vérification d’âge adulte et son origine. Cette règle est appliquée dans le code, pas par convention : un enregistrement sans cette mention n’est rendu sur aucune page, dans aucune liste, jamais. Les plateformes référencées vérifient elles-mêmes l’identité de chaque créatrice avant d’ouvrir une page ; nous exigeons en plus que notre source le confirme.</p>
<h2>Ce que nous contrôlons à la main</h2>
<ul>
<li>Chaque lien (page gratuite, essai, page VIP, réseaux) est ouvert à l’ajout, puis recontrôlé à intervalle régulier ; un lien mort est retiré à la mise à jour suivante.</li>
<li>La ville et les langues viennent des informations publiques de la créatrice ; si seul le pays est connu, seul le pays est affiché.</li>
<li>Les catégories sont choisies par nous dans une liste fixe de vingt-deux étiquettes, d’après le fil public, jamais d’après les hashtags.</li>
<li>Le signal d’activité (en ligne, active récemment) est celui observé au moment du contrôle et daté comme tel.</li>
<li>La photo de profil est réduite, débarrassée de ses métadonnées et ne dépasse jamais le niveau d’un maillot de bain.</li>
</ul>
<h2>Ce que nous refusons</h2>
<p>Une liste de mots interdits, appliquée dans le code, fait échouer la construction du site si une étiquette, un pseudonyme, une biographie ou un texte contient un terme évoquant des mineurs ou un milieu scolaire, y compris des termes courants dans l’industrie. Aucune exception n’est prévue, et un profil qui déclenche cette règle est écarté, pas nettoyé. Le contenu explicite, piraté ou republié n’a pas sa place ici non plus.</p>
<h2>Fiches complètes et fiches en attente</h2>
<p>Chaque fiche reçoit un score de complétude (photo, liens, ville, catégories, biographie, réseaux, activité). Sous un certain seuil, la fiche reste consultable mais n’est pas proposée aux moteurs de recherche, pour ne pas publier de pages creuses ; elle bascule automatiquement quand les données s’améliorent. Les pages par ville, par catégorie et leurs croisements obéissent à la même logique : elles ne sont proposées aux moteurs qu’avec un nombre minimal de créatrices vérifiées.</p>
<h2>Le classement des meilleures</h2>
<p>La page <a href="${h('meilleures')}">meilleures créatrices</a> trie les fiches par un score fixe : complétude (quarante pour cent), activité récente (trente), fraîcheur de la vérification (vingt) et ancienneté dans l’annuaire (dix), avec un départage stable en cas d’égalité. C’est un tri de qualité des données et de fraîcheur, pas un jugement sur les personnes, et il n’a rien à voir avec la popularité.</p>
<h2>Rythme et corrections</h2>
<p>Le site est reconstruit dès que les sources changent, en pratique chaque jour ; le détail est sur la page <a href="${h('politique-mise-a-jour')}">mises à jour</a>. Une erreur signalée via la page <a href="${h('contact')}">contact</a> est corrigée à la reconstruction suivante, et un retrait demandé via la page <a href="${h('suppression')}">suppression</a> est définitif.</p>`,
  },
  {
    slug: 'mentions-legales',
    title: 'Mentions légales : éditeur, hébergeur, marques',
    h1: 'Mentions légales',
    footerLabel: 'Mentions légales',
    description: 'Identité de l’éditeur et du directeur de la publication, hébergeur, propriété intellectuelle, marques citées et droit applicable, conformément à la LCEN.',
    body: `
<p>Informations fournies en application de l’article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN).</p>
<h2>Éditeur</h2>
<p>Le site est édité par ${ORG}, ${ORG_ADDRESS}. Contact : ${mail}. Les informations d’immatriculation et, le cas échéant, le numéro de TVA sont communiqués sur demande à cette adresse lorsqu’ils ne figurent pas ci-dessus.</p>
<h2>Directeur de la publication</h2>
<p>${DIRECTOR}.</p>
<h2>Hébergeur</h2>
<p>${HOST}. Le site est composé de pages statiques ; aucun contenu n’est déposé par des utilisateurs.</p>
<h2>Nature du site et public visé</h2>
<p>Ce site est un annuaire indépendant de créatrices de contenu pour adultes, qui renvoie vers leurs pages officielles sur des plateformes tierces. Il est réservé aux personnes majeures ; un avertissement est affiché à chaque visite et les pages portent les balises de classification destinées aux logiciels de contrôle parental. Le site n’héberge aucun contenu explicite. Les conditions d’utilisation détaillées sont sur la page <a href="${h('conditions')}">conditions</a>.</p>
<h2>Marques et indépendance</h2>
<p>Les noms des plateformes cités sur ce site, en particulier OnlyFans et Fansly, sont des marques appartenant à leurs titulaires respectifs. Ils sont utilisés uniquement à titre descriptif, pour indiquer où se trouve la page officielle d’une créatrice, sans reproduction de logo ni d’identité visuelle. Le site n’est ni affilié, ni approuvé, ni sponsorisé par ces plateformes ou leurs exploitants.</p>
<h2>Propriété intellectuelle</h2>
<p>Les textes de ce site sont la propriété de l’éditeur. Les photos de profil appartiennent aux créatrices ou à leurs ayants droit et sont affichées avec l’accord de la source ; toute créatrice peut en demander le retrait via la page <a href="${h('suppression')}">suppression</a>, et tout titulaire de droits peut suivre la procédure de la page <a href="${h('dmca')}">DMCA</a>. Toute reproduction ou extraction substantielle du site sans autorisation est interdite.</p>
<h2>Données personnelles</h2>
<p>Le traitement des données est décrit sur la page <a href="${h('confidentialite')}">confidentialité</a>. Le site ne dépose aucun cookie, comme expliqué sur la page <a href="${h('cookies')}">cookies</a>.</p>
<h2>Litiges et droit applicable</h2>
<p>Le site est soumis au droit français. En cas de différend, une solution amiable est recherchée en priorité via la page <a href="${h('contact')}">contact</a>. À défaut, les juridictions françaises sont compétentes, sous réserve des dispositions impératives applicables aux consommateurs, qui peuvent notamment recourir à un médiateur de la consommation.</p>`,
  },
  {
    slug: 'politique-mise-a-jour',
    title: 'Politique de mise à jour de l’annuaire',
    h1: 'Mises à jour',
    footerLabel: 'Mises à jour',
    description: 'À quel rythme le site est reconstruit, comment les fiches sont revérifiées, ce que veulent dire les dates affichées, et comment un retrait se propage.',
    body: `
<p>Un annuaire qui n’est pas à jour ne sert à rien. Cette page décrit exactement comment et quand le site change, pour que tu puisses juger de la fraîcheur de ce que tu lis.</p>
<h2>Reconstruction</h2>
<p>Le site est composé de pages statiques, générées à partir d’un instantané des sources. Les sources sont relues toutes les six heures ; si l’inventaire francophone a changé, l’édition française est reconstruite entièrement, sinon elle reste telle quelle. En pratique, le site change presque chaque jour. Les compteurs (nombre de créatrices, de pages gratuites, d’essais) et l’année dans les titres sont recalculés à chaque reconstruction.</p>
<h2>Revérification des fiches</h2>
<p>Chaque fiche est recontrôlée selon un calendrier tournant : les liens sont rouverts, le signal d’activité est relevé, la ville, les langues et les catégories sont confirmées. La date « dernière vérification » affichée sur une fiche est celle de ce contrôle, pas la date de reconstruction du site : une fiche non modifiée garde sa date, et sa page n’est pas signalée comme mise à jour aux moteurs de recherche pour rien. Ce que nous contrôlons est détaillé sur la page <a href="${h('notre-verification')}">notre vérification</a>.</p>
<h2>Ce que signifient les dates</h2>
<ul>
<li><strong>Ajoutée en</strong> — le mois où la fiche est entrée dans l’annuaire. La page des <a href="${h('nouveau')}">nouveautés</a> en découle.</li>
<li><strong>Dernière vérification</strong> — le mois du dernier contrôle manuel de la fiche.</li>
<li><strong>Activité</strong> — l’état observé lors de ce contrôle, jamais un état en direct.</li>
</ul>
<h2>Retraits et corrections</h2>
<p>Un retrait demandé via la page <a href="${h('suppression')}">suppression</a> est appliqué avant toute autre étape et survit à toutes les reconstructions futures ; la page renvoie ensuite un code 410. Une correction signalée via la page <a href="${h('contact')}">contact</a> est appliquée à la reconstruction suivante. Dans les deux cas, le délai habituel est de vingt-quatre heures après traitement de la demande.</p>
<h2>Pages calculées</h2>
<p>Le classement des <a href="${h('meilleures')}">meilleures créatrices</a> est recalculé à chaque reconstruction avec le même score ; les pages par ville, par catégorie et leurs croisements apparaissent, changent de statut ou disparaissent selon l’inventaire réel, sans intervention manuelle. Les plans de site ne listent que les pages proposées aux moteurs, avec une date de modification réelle.</p>
<h2>Cette politique</h2>
<p>Elle a été mise en place à l’ouverture de l’édition française et sera modifiée ici, avec la date du changement, si le rythme ou la méthode évoluent.</p>`,
  },
];
