// Deck français du moteur d'unicité. Rédigé, pas traduit (prompts/12-fr.md).
// Ton : tutoiement, français parlé naturel, pas d'anglicisme quand un mot français existe.
// Le site parle de « créatrices » (docs/06 §C, féminin pluriel) ; le deck suit ce choix.
// Aucun motif banni (jeune, lycéenne, écolière, étudiante, fille de) — vérifié dans fr.test.ts.

import type { Deck } from './index.ts';

const NUMBER_WORDS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'];
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export const fr: Deck = {
  locale: 'fr',

  tagLabels: {
    blonde: 'Blonde', brunette: 'Brune', redhead: 'Rousse', curvy: 'Pulpeuse', petite: 'Petite', fit: 'Fitness',
    tattooed: 'Tatouée', alt: 'Alternative', goth: 'Gothique', milf: 'MILF', latina: 'Latina', asian: 'Asiatique', ebony: 'Ebony',
    cosplay: 'Cosplay', gamer: 'Gameuse', 'girl-next-door': "Fille d'à côté", feet: 'Pieds', couples: 'Couples',
    bbw: 'BBW', fetish: 'Fétichisme', natural: 'Naturelle', glamour: 'Glamour',
  },

  platformLabels: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'sa plateforme' },

  linkLabels: { free: 'une page gratuite', trial: 'un essai gratuit', vip: 'une page VIP' },

  linkDetail: {
    free: `La page gratuite ne coûte rien à suivre et montre le fil habituel : c'est le bon endroit pour commencer avant de payer quoi que ce soit.`,
    trial: `L'essai donne un accès limité dans le temps à la page complète ; quand il expire, tu décides si tu restes, donc tu vois ce qu'un abonnement contient vraiment sans prendre de risque.`,
    vip: `La page VIP est un abonnement payant sans palier gratuit : tu sais exactement dans quoi tu t'engages avant d'y aller.`,
    'free+trial': `La page gratuite montre le fil habituel sans rien payer, et l'essai ajoute un accès limité dans le temps à la page complète, donc tu peux regarder avant de sortir la carte.`,
    'free+vip': `La page gratuite sert d'aperçu sans frais ; la page VIP est l'abonnement payant avec tout le contenu derrière.`,
    'trial+vip': `L'essai te donne un accès limité dans le temps à la page complète ; le lien VIP est l'abonnement payant qui prend le relais quand l'essai se termine.`,
    'free+trial+vip': `C'est la formule complète : un fil gratuit à suivre, un essai limité dans le temps de la page complète, et l'abonnement VIP payant pour tout le contenu.`,
  },

  socialLabels: {
    instagram: 'Instagram', x: 'X', twitter: 'Twitter', tiktok: 'TikTok', telegram: 'Telegram', reddit: 'Reddit',
    youtube: 'YouTube', snapchat: 'Snapchat', twitch: 'Twitch',
  },

  activityPhrases: {
    online: 'était en ligne lors de notre dernière vérification',
    recent: 'avait publié récemment lors de notre dernière vérification',
    unknown: "ne montrait aucun signal d'activité récent lors de notre dernière vérification",
  },

  list: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`),

  monthYear: (iso) => new Date(iso).toLocaleDateString('fr', { month: 'long', year: 'numeric', timeZone: 'UTC' }),

  tenure: (m) => (m === 0 ? "moins d'un mois" : m === 1 ? 'un mois' : m <= 12 ? `${NUMBER_WORDS[m]} mois` : `${m} mois`),

  blocks: {
    opening: [
      (s) => `${s.name} est sur ${s.platform} sous le pseudo @${s.handle}. Cette fiche rassemble ce que nous avons pu vérifier sur le compte : où la créatrice est basée, vers quoi penche le contenu et quels liens fonctionnent en ce moment, pour que tu puisses décider avant de quitter le site.`,
      (s) => `Voici la fiche de ${s.name}, qui publie sur ${s.platform} sous @${s.handle}. Tout ce qui suit vient du compte lui-même ou de nos propres vérifications, pas d'une bio copiée ailleurs, et l'entrée fait partie de cet annuaire depuis ${s.listedSince}.`,
      (s) => `@${s.handle}, c'est le pseudo ${s.platform} de ${s.name}. Nous gardons une page par créatrice avec les informations qui aident vraiment à choisir : la ville, les langues, le style du contenu et les liens exacts qui marchaient lors de notre dernier passage en ${s.verifiedOn}.`,
      (s) => `${s.name} publie sur ${s.platform} en tant que @${s.handle}, et cette page en est la version courte et factuelle. Aucun média piraté, aucune republication : seulement un résumé de ce que propose le compte et un lien direct vers la page officielle.`,
      (s) => `Tu cherches ${s.name} sur ${s.platform} ? Le compte s'appelle @${s.handle}. Tu trouveras ci-dessous ce que nous en savons, vérifié à la main plutôt que recopié d'un agrégateur, donc les détails devraient correspondre à ce que tu verras en cliquant.`,
      (s) => `La page ${s.platform} de ${s.name} (@${s.handle}) figure dans notre annuaire depuis ${s.listedSince}. Nous la listons parce que le compte a passé la vérification d'âge adulte et contenait assez d'informations réelles pour être décrit : le résumé de cette page est construit à partir de ces faits.`,
      (s) => `${s.name} se fait appeler @${s.handle} sur ${s.platform}. Plutôt que de répéter la bio du compte, cette page s'en tient aux points vérifiables, comme la localisation, le style du contenu et les types de liens, et te renvoie vers la page officielle pour tout le reste.`,
      (s) => `Tu es sur l'entrée d'annuaire de ${s.name}, dont le pseudo ${s.platform} est @${s.handle}. Nous avons confirmé pour la dernière fois que le compte était actif en ${s.verifiedOn}, et chaque lien de cette page a été contrôlé au même moment.`,
      (s) => `${s.name} est une créatrice ${s.platform} vérifiée, listée ici sous @${s.handle}. Vois cette page comme une fiche récapitulative : l'essentiel en un coup d'œil, les liens officiels, et quelques profils proches au cas où celui-ci ne serait pas tout à fait ce que tu cherchais.`,
      (s) => `Sur ${s.platform}, ${s.name} publie sous @${s.handle}. Cette entrée a été ajoutée en ${s.listedSince} et est recontrôlée à intervalle régulier ; ce que tu lis ici reflète l'état du compte tel qu'il était en ${s.verifiedOn}.`,
      (s) => `Tu as atteint la page de profil de ${s.name}, une créatrice ${s.platform} qui utilise le pseudo @${s.handle}. Nous n'hébergeons rien de son contenu : cette page décrit le compte, résume ce qui est vérifiable et t'y envoie, rien de plus.`,
      (s) => `${s.name} (@${s.handle}) fait partie des créatrices de cet index, classée sous ${s.platform}. Les paragraphes qui suivent sont rédigés à partir de la fiche que nous conservons : ils changent quand le compte change et restent identiques quand rien ne bouge.`,
    ],

    location: [
      (s) => `Le compte est basé à ${s.place}. La localisation est l'un des premiers critères de recherche, donc nous la gardons sur la fiche ; si tu cherches des créatrices près de chez toi, les pages par ville et par catégorie reliées à cette page regroupent tout ce que nous listons par zone.`,
      (s) => `${s.name} se trouve à ${s.place}, d'après les informations du compte que nous avons vérifiées. Elle apparaît donc dans les mêmes listes régionales que toutes les autres créatrices de la zone, que tu peux parcourir via les liens plus bas sur la page.`,
      (s) => `Le port d'attache de ce compte, c'est ${s.place}. Nous indiquons la localisation parce qu'elle sert vraiment pour les recherches locales, et pour rien d'autre : la page renvoie vers le compte officiel et ne révèle aucune adresse privée.`,
      (s) => `Si tu cherches une créatrice locale, ${s.name} est basée à ${s.place}. La page régionale de cette zone liste les autres comptes que nous y avons vérifiés, triés par activité, donc c'est le bon endroit pour continuer si ce profil est proche sans être exactement ce qu'il te faut.`,
      (s) => `${s.place}, c'est là que cette créatrice est installée. La localisation vient des informations publiques du compte et n'est mise à jour que lorsque nous recontrôlons la fiche, donc un déménagement récent peut ne pas apparaître avant le prochain passage.`,
      (s) => `C'est un compte rattaché à ${s.place}. Nous regroupons les créatrices par ville et par pays dans tout l'annuaire, et ${s.name} figure dans la liste de cette zone aux côtés de tous les autres profils vérifiés que nous avons là-bas.`,
      (s) => `${s.name} travaille depuis ${s.place}. Pouvoir filtrer par lieu est la raison principale pour laquelle la plupart des gens utilisent un annuaire plutôt que la recherche de la plateforme, et c'est exactement pourquoi chaque profil vérifié ici porte une ville ou un pays quand nous pouvons le confirmer.`,
      (s) => `Côté localisation, le compte est rattaché à ${s.place}. Les listes régionales de ce site sont construites à partir des mêmes fiches, donc si tu arrives depuis une page de ville, ce profil y figure grâce à ce champ, pas par supposition.`,
      (s) => `La créatrice derrière @${s.handle} est basée à ${s.place}. Quand un compte indique une ville, nous la notons telle quelle ; quand il n'indique qu'un pays, nous notons le pays et laissons le reste vide plutôt que de l'inventer.`,
      (s) => `Localisation sur la fiche : ${s.place}. Ce détail relie le profil à la page locale de la zone, où tu trouveras des comptes similaires de la même région, ainsi que les combinaisons catégorie et ville qui comptent assez de créatrices pour mériter leur propre page.`,
      (s) => `Tu trouveras ${s.name} dans la section ${s.place} de l'annuaire. Cette liste est rafraîchie au même rythme que cette page, donc le nombre de créatrices locales que tu y vois correspond à l'index actuel et non à un vieil instantané.`,
      (s) => `${s.name} indique ${s.place} comme lieu de résidence. Les recherches locales représentent une grande part de la façon dont les gens trouvent des créatrices, donc le champ de localisation est contrôlé avec le même soin que les liens : s'il est sur cette page, il correspondait au compte au moment de la vérification.`,
    ],

    languages: [
      (s) => `Le compte communique en ${s.languageList}. Ça compte plus qu'on ne le croit : les légendes, les messages et les éventuels contenus personnalisés seront dans les langues que la créatrice utilise vraiment, donc une correspondance ici t'évite une page que tu ne peux pas vraiment suivre.`,
      (s) => `Le contenu et les messages de cette créatrice sont en ${s.languageList}. Nous notons les langues parce que les abonnés posent la question sans arrêt, et parce que la recherche de la plateforme ne permet pas du tout de filtrer là-dessus.`,
      (s) => `${s.name} publie et répond en ${s.languageList}. Si tu préfères une créatrice à qui écrire dans ta langue, le filtre par langue des pages de liste utilise exactement ce champ, donc ce que tu vois ici est ce que le filtre voit.`,
      (s) => `Langues sur ce profil : ${s.languageList}. L'information vient des détails du compte et de ce que nous avons pu voir sur la page publique, et c'est l'un des champs qui doivent être présents avant que nous considérions une fiche comme complète.`,
      (s) => `Sur ce compte, publications et messages privés sont en ${s.languageList}. La langue est un filtre pratique et non décoratif, c'est pourquoi elle figure dans le tableau de cette page au lieu d'être enfouie quelque part dans une bio.`,
      (s) => `Cette créatrice travaille en ${s.languageList}. Dans tout l'annuaire, la langue fait partie des trois ou quatre détails qui changent le plus le fait qu'un abonnement vaille le coup ou non, donc nous la gardons visible et exacte.`,
      (s) => `Les messages et les légendes de @${s.handle} sont rédigés en ${s.languageList}. Si ça ne correspond pas à ce qu'il te faut, les créatrices similaires en bas de page sont choisies en partie selon la langue partagée, donc l'une d'elles conviendra peut-être mieux.`,
      (s) => `Côté langue, la fiche indique ${s.languageList}. Nous ne déduisons pas ce champ de la localisation ; il est enregistré séparément, donc une créatrice basée dans un pays mais qui publie dans une autre langue affichera bien la langue qu'elle utilise réellement.`,
      (s) => `Compte sur du contenu en ${s.languageList} sur cette page. Pour les créatrices qui utilisent plusieurs langues, la première citée est généralement la langue principale des publications, les autres servant plutôt aux réponses et aux demandes personnalisées.`,
      (s) => `${s.name} est enregistrée comme publiant en ${s.languageList}. Quand c'est possible, nous le confirmons sur le fil public plutôt que de faire confiance à un simple champ de profil, parce que la langue est un détail sur lequel les gens s'appuient pour choisir qui suivre.`,
      (s) => `La langue vaut la peine d'être vérifiée avant de s'abonner, et ici c'est ${s.languageList}. Elle est stockée comme un fait brut sur la fiche, au même titre que la ville et le style de contenu, pour que les pages de liste puissent trier et filtrer dessus.`,
      (s) => `Sur ce compte, les échanges se font en ${s.languageList}. C'est un petit champ avec un effet énorme sur le côté personnel de l'abonnement, et c'est l'une des raisons pour lesquelles nous listons les créatrices une par une plutôt qu'en simple liste de noms.`,
    ],

    style: [
      (s) => `Côté style, ce compte est classé ${s.tagList}. Les étiquettes viennent d'une liste fixe que nous tenons nous-mêmes, donc le même mot veut dire la même chose sur chaque profil, et chacune renvoie vers une page de catégorie avec d'autres créatrices du même genre.`,
      (s) => `Le contenu penche vers ${s.tagList}. Ce sont les catégories que nous avons attribuées après avoir regardé le fil public, pas les hashtags de la créatrice, ce qui garde les pages de catégorie cohérentes d'un profil à l'autre.`,
      (s) => `${s.name} est rangée sous ${s.tagList}. Chaque étiquette de ce site est une vraie catégorie avec sa propre liste, donc si c'est le côté ${s.firstTag} qui a attiré ton regard, la page de cette catégorie est le chemin le plus court vers d'autres comptes dans la même veine.`,
      (s) => `Catégories de ce profil : ${s.tagList}. Nous limitons volontairement les étiquettes à un petit ensemble sélectionné ; un annuaire avec des centaines de mots-clés vagues ne vaut pas mieux que la recherche de la plateforme, que tu es justement venu éviter.`,
      (s) => `Niveau style, attends-toi à ${s.tagList}. Les étiquettes décrivent la direction générale du compte plutôt qu'une publication en particulier, donc prends-les comme un aperçu de ce à quoi ressemble l'essentiel du fil, pas comme une promesse sur chaque contenu.`,
      (s) => `Le contenu de cette créatrice se décrit le mieux par ${s.tagList}. Les étiquettes sont attribuées par nous et revues quand la fiche est recontrôlée, ce qui est aussi le moment où de nouvelles catégories sont ajoutées si le compte a changé de direction.`,
      (s) => `Classé ${s.tagList}, ce compte occupe un coin précis de l'annuaire. Les pages de catégorie pour chacune de ces étiquettes montrent combien d'autres créatrices vérifiées portent le même label, et combien d'entre elles sont dans la même ville.`,
      (s) => `Le fil public place ${s.name} dans les catégories ${s.tagList}. Si tu navigues par catégorie, c'est le lien entre ce profil et ces pages ; la combinaison catégorie et ville est ce sur quoi reposent la plupart de nos pages de longue traîne.`,
      (s) => `Pour le style du contenu, la fiche indique ${s.tagList}. Nous préférons quelques étiquettes justes à une longue liste approximative, donc un compte en porte normalement entre deux et quatre, tirées du même vocabulaire fixe que tous les autres profils.`,
      (s) => `${cap(s.firstTag)} est la catégorie principale ici, l'ensemble complet étant ${s.tagList}. L'attribution des catégories fait partie du passage de vérification, donc elle reflète ce que le compte publiait réellement lors de notre dernier contrôle.`,
      (s) => `Catégories de contenu sur ce profil : ${s.tagList}. Ce sont des étiquettes éditoriales que nous appliquons, et les mêmes sont utilisées dans les six éditions linguistiques de l'annuaire, donc une page de catégorie dans une langue liste les mêmes créatrices que son équivalent dans une autre.`,
      (s) => `Si tu veux une lecture rapide du fil, les étiquettes sont ${s.tagList}. Elles déterminent dans quelles listes par catégorie et par catégorie et ville ce profil apparaît, ce qui est aussi la façon dont la plupart des visiteurs arrivent sur cette page.`,
    ],

    links: [
      (s) => `${s.name} propose actuellement ${s.linkPhrase}. ${s.linkDetail} Chaque lien de cette page mène à la page ${s.platform} officielle de la créatrice, s'ouvre dans un nouvel onglet et a été contrôlé lors de la dernière vérification de la fiche.`,
      (s) => `Les liens disponibles en ce moment sont ${s.linkPhrase}. ${s.linkDetail} Nous ne listons que les types de liens que le compte possède vraiment ; si un type manque ici, c'est que la créatrice ne le propose pas, pas que nous l'avons oublié.`,
      (s) => `Pour l'accès, ce compte offre ${s.linkPhrase}. ${s.linkDetail} Nous ne gérons aucune de ces pages et rien n'est hébergé ici : chaque bouton te remet entre les mains de la page officielle, et c'est là que la décision se prend.`,
      (s) => `Tu peux rejoindre le compte via ${s.linkPhrase}. ${s.linkDetail} Les types de liens font partie des champs qui changent le plus souvent, donc ils sont recontrôlés à chaque passage de vérification et les boutons ci-dessus reflètent le dernier état connu.`,
      (s) => `Portes d'entrée : ${s.linkPhrase}. ${s.linkDetail} Chacun des boutons ci-dessus est un lien direct vers la page ${s.platform} officielle, signalé comme sponsorisé et réglé pour s'ouvrir à part, donc rien dans ce clic n'est caché, ni pour toi ni pour les moteurs de recherche.`,
      (s) => `Les options d'accès enregistrées pour ${s.name} sont ${s.linkPhrase}. ${s.linkDetail} Si un lien cesse de fonctionner entre deux contrôles, les pages de suppression et de contact dans le pied de page sont le moyen le plus rapide de nous le signaler, et la fiche est corrigée à la reconstruction suivante.`,
      (s) => `Cette créatrice met à disposition ${s.linkPhrase}. ${s.linkDetail} Nous décrivons les types de liens avec des mots simples plutôt qu'avec les intitulés de la plateforme, donc une page gratuite ici veut toujours dire la même chose que sur n'importe quel autre profil de l'annuaire.`,
      (s) => `En ce moment, le compte propose ${s.linkPhrase}. ${s.linkDetail} La différence entre accès gratuit, essai et payant est expliquée en détail sur les pages gratuit et essais, qui listent chacune toutes les créatrices vérifiées proposant ce type d'accès.`,
      (s) => `Ce que tu obtiens : ${s.linkPhrase}. ${s.linkDetail} Rien sur ce site ne demande d'identifiant ni de paiement ; tout cela se passe sur la page officielle, qui est le seul endroit où ça devrait se passer.`,
      (s) => `Disponible depuis ce profil : ${s.linkPhrase}. ${s.linkDetail} La disponibilité des liens entre dans le score de complétude qui décide si un profil est mis en avant, donc les comptes avec des liens qui marchent ont tendance à remonter dans les pages de liste.`,
      (s) => `Les accès officiels à ce compte sont ${s.linkPhrase}. ${s.linkDetail} Nous les avons tous vérifiés en ${s.verifiedOn} ; si tu en trouves un qui ne répond plus, il sera retiré de la page dès que le contrôle suivant l'aura confirmé.`,
      (s) => `Pour entrer, ${s.name} propose ${s.linkPhrase}. ${s.linkDetail} Chaque bouton sortant porte les mêmes attributs et le même avertissement : il quitte ce site vers une page que nous ne contrôlons pas, où les conditions de la plateforme s'appliquent.`,
    ],

    socials: [
      (s) => `Au-delà de ${s.platform}, ${s.name} est aussi sur ${s.socialList}. Les liens vers les réseaux sont de simples liens sans suivi vers ses comptes publics, ce qui est souvent le moyen le plus rapide de voir l'activité récente avant de passer à la page principale.`,
      (s) => `Tu peux aussi retrouver cette créatrice sur ${s.socialList}. Nous incluons les réseaux parce que c'est la façon la plus simple de confirmer qu'un profil est réel et actif ; une page ${s.platform} avec des réseaux vivants qui correspondent, c'est bon signe.`,
      (s) => `En dehors de la plateforme, le compte renvoie vers ${s.socialList}. Ces profils sont publics et appartiennent à la créatrice ; nous les listons tels quels, sans rien intégrer de leur contenu sur cette page, et sans passer par une redirection.`,
      (s) => `${s.name} tient aussi des comptes publics sur ${s.socialList}. Si tu veux te faire une idée de son rythme de publication sans t'abonner à quoi que ce soit, les réseaux sont le premier endroit où regarder, et ils ne coûtent rien à consulter.`,
      (s) => `Réseaux sur la fiche : ${s.socialList}. Les liens vers les réseaux comptent dans le score de complétude qui décide de la visibilité d'un profil, donc les comptes qui les ont tenus à jour ont tendance à figurer plus haut dans les pages de liste.`,
      (s) => `En plus de la page principale, cette créatrice est active sur ${s.socialList}. Chaque lien de réseau ouvre son profil public dans un nouvel onglet ; nous ne traçons pas le clic et il n'y a rien entre toi et la destination.`,
      (s) => `Ce profil mentionne aussi ${s.socialList}. C'est utile comme second avis : si les réseaux publient régulièrement, la page principale le fait généralement aussi, et ils te permettent de vérifier sans rien dépenser ni créer de compte.`,
      (s) => `Les autres adresses publiques de la créatrice sont ${s.socialList}. Nous vérifions qu'elles répondent encore quand la fiche est contrôlée, et nous retirons celles qui ne mènent plus nulle part pour que la liste de cette page reste honnête.`,
      (s) => `${s.name} peut aussi être suivie sur ${s.socialList}. Les profils de réseaux sont listés uniquement pour la vérification et la commodité ; l'annuaire ne récupère ni ne republie leur contenu, et ne s'en sert pas pour autre chose.`,
      (s) => `Les comptes publics de cette créatrice sur les réseaux incluent ${s.socialList}. Ils sont reliés directement, sans redirection ni suivi, donc ce que tu vois dans la barre d'adresse après le clic est la vraie destination.`,
      (s) => `En plus du compte ${s.platform}, ${s.name} est présente sur ${s.socialList}. Les liens vers les réseaux font partie des champs qui séparent un profil complet d'un profil maigre ici, et ce compte les a, ce qui joue en sa faveur dans les listes.`,
      (s) => `Tu retrouveras aussi @${s.handle} sur ${s.socialList}. Ces comptes sont ceux de la créatrice, et ils sont reliés ici pour que tu puisses confirmer qui se trouve derrière la page avant de t'engager dans un abonnement.`,
    ],

    activity: [
      (s) => `Le compte ${s.activityPhrase}, en ${s.verifiedOn}. Il est listé ici depuis ${s.tenurePhrase}, soit depuis ${s.listedSince}, et chaque profil de l'annuaire est recontrôlé selon un calendrier tournant plutôt que laissé vieillir.`,
      (s) => `Statut d'activité : le compte ${s.activityPhrase}. Ce contrôle a eu lieu en ${s.verifiedOn} ; la fiche elle-même date de ${s.listedSince}, ce qui en fait une entrée avec ${s.tenurePhrase} d'ancienneté.`,
      (s) => `Quand nous avons vérifié la fiche pour la dernière fois en ${s.verifiedOn}, le compte ${s.activityPhrase}. L'activité est notée comme un signal, pas comme une promesse, parce que les créatrices publient à leur propre rythme et que la plateforme ne donne pas d'horodatage précis.`,
      (s) => `En ${s.verifiedOn}, ce compte ${s.activityPhrase}. Il a rejoint l'index en ${s.listedSince}, donc la fiche a ${s.tenurePhrase} d'historique derrière elle, et chaque recontrôle confirme les détails ou les met à jour.`,
      (s) => `Cette créatrice ${s.activityPhrase}. Nous l'avons constaté en ${s.verifiedOn}, et la fiche est entretenue depuis ${s.tenurePhrase} ; si un contrôle ultérieur trouve le compte disparu, la page est retirée plutôt que laissée en ligne.`,
      (s) => `La fraîcheur compte, alors voici où en est la fiche : le compte ${s.activityPhrase}, et le dernier contrôle complet a eu lieu en ${s.verifiedOn}. Le profil est dans l'annuaire depuis ${s.listedSince}.`,
      (s) => `Dernière vérification : ${s.verifiedOn}, moment où le compte ${s.activityPhrase}. La fiche est en ligne depuis ${s.tenurePhrase} ; une page recontrôlée plusieurs fois est un meilleur signe qu'une page neuve qui ne l'a pas encore été.`,
      (s) => `Côté activité, le compte ${s.activityPhrase} en ${s.verifiedOn}. Nous ajoutons la date sur chaque profil pour que tu puisses juger toi-même de l'actualité des détails, au lieu d'accepter un vague « mis à jour récemment » sur parole.`,
      (s) => `Cette fiche a été ajoutée en ${s.listedSince} et confirmée pour la dernière fois en ${s.verifiedOn}, quand le compte ${s.activityPhrase}. Rien sur la page n'est plus ancien que ce contrôle, et le contrôle est répété à intervalle régulier.`,
      (s) => `État au dernier contrôle (${s.verifiedOn}) : le compte ${s.activityPhrase}. Avec ${s.tenurePhrase} dans l'index, c'est une entrée installée plutôt qu'une nouveauté, ce qui veut généralement dire que les détails ont été confirmés plus d'une fois.`,
      (s) => `Le compte ${s.activityPhrase}, ce que nous avons noté en ${s.verifiedOn}. Une fiche de ${s.tenurePhrase}, datant de ${s.listedSince}, est en général passée par plusieurs vérifications, et cette page reflète la plus récente.`,
      (s) => `Notre contrôle le plus récent, en ${s.verifiedOn}, a montré que le compte ${s.activityPhrase}. L'activité est l'un des rares champs qui évoluent seuls entre deux contrôles, donc lis-la comme l'état à cette date plutôt que comme un indicateur en direct.`,
    ],

    closing: [
      (s) => `Si ${s.name} te correspond, utilise les liens officiels ci-dessus ; ils mènent directement à la page ${s.platform}. Sinon, les créatrices similaires plus bas sont choisies selon la ville, les étiquettes et la langue en commun, donc elles sont généralement proches.`,
      (s) => `Pour suivre ${s.name}, passe par la page ${s.platform} officielle avec l'un des boutons de cette page. Tout le reste ici, du tableau de données aux profils similaires, n'existe que pour t'aider à décider si ce clic en vaut la peine.`,
      (s) => `Voilà la fiche complète de @${s.handle}. Rien n'est hébergé sur ce site, donc la suite est toujours la même : ouvrir la page officielle, décider là-bas, et revenir aux pages de liste si tu veux continuer à parcourir.`,
      (s) => `Cet annuaire existe pour t'amener vite à la bonne page officielle. Pour ${s.name}, ce sont les liens ${s.platform} ci-dessus ; pour tout le reste, les pages par ville, par catégorie et la page des comptes gratuits reliées un peu partout sur cette page.`,
      (s) => `Une dernière chose : une créatrice peut demander à tout moment le retrait d'une page comme celle-ci, et le lien de suppression dans le pied de page explique comment. Sinon, les liens officiels ci-dessus sont le moyen de joindre ${s.name} directement.`,
      (s) => `Utilise les boutons ci-dessus pour rejoindre ${s.name} sur ${s.platform}. Les créatrices similaires plus bas ont été choisies selon les mêmes champs que tu viens de lire, donc si celle-ci est presque la bonne, l'une d'elles l'est sans doute.`,
      (s) => `Tout ce qui figure sur cette page est un résumé ; l'original est à un clic sur ${s.platform}. Si tu es arrivé depuis une page de liste, le fil d'Ariane en haut te ramène à la liste d'où tu viens, et le pied de page mène aux autres pages de l'annuaire.`,
      (s) => `Pour ${s.name}, le contenu se trouve sur la page officielle, et les boutons ci-dessus t'y emmènent sans détour. Cette entrée sera recontrôlée à la date prévue, et les détails corrigés si quelque chose a changé entre-temps.`,
      (s) => `C'est tout ce que nous savons sur @${s.handle}. Les liens sont officiels, les détails vérifiés, et le reste t'appartient ; si tu hésites encore, les profils sous « créatrices similaires » sont les correspondances les plus proches de l'index.`,
      (s) => `Prêt à regarder le compte lui-même ? Les liens ${s.platform} ci-dessus sont les officiels. Tu préfères continuer à parcourir ? Les pages de catégorie et de ville de ce profil listent toutes les autres créatrices vérifiées du même coin de l'annuaire.`,
      (s) => `Ici se termine la fiche de ${s.name}. Nous gardons volontairement ces pages courtes : assez pour décider, et un accès direct à la page officielle une fois que c'est fait. Les pages de liste du pied de page couvrent tout le reste.`,
      (s) => `Quoi que tu décides au sujet de ${s.name}, les liens ${s.platform} officiels ci-dessus sont les seuls que nous listons, et ils sont contrôlés avant chaque reconstruction. Les créatrices similaires suivent ci-dessous pour qui veut une seconde option.`,
    ],
  },
};
