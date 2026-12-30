// Every user-facing string of the French locale (docs/01: no hardcoded text anywhere else).
// Tutoiement, written in French, not translated. Prose functions may return HTML; FAQ answers are plain text.
// Hub prose varies with the live inventory (counts, top tags, cities, passing combos) and picks its opener
// deterministically from the page's own key, so no two hubs read as the same paragraph with a swapped name.
import { pickVariant } from '@directory/data/copy/index.ts';
import type { CategoryEntry, SiteCopy } from '@directory/core/site/types.ts';

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`);
const pl = (n: number, one: string, many: string): string => `${n} ${n > 1 ? many : one}`;
const pick = <T>(variants: T[], key: string, block: string): T => pickVariant(variants, key, block);

/** One sentence per category, used by the category and combo hubs and their FAQ. */
const BLURB: Record<string, string> = {
  blonde: 'Des créatrices blondes, du blond naturel au platine.',
  brunette: 'Des créatrices brunes, le groupe le plus fourni de la liste francophone.',
  redhead: 'Des créatrices rousses, naturelles ou teintes.',
  curvy: 'Des créatrices aux formes généreuses qui assument ce style et le mettent en avant.',
  petite: 'Des créatrices de petite taille et de silhouette fine.',
  fit: 'Des créatrices sportives, chez qui le fitness fait partie du contenu.',
  tattooed: 'Des créatrices tatouées, de quelques petits motifs aux bras entièrement couverts.',
  alt: 'Des créatrices au style alternatif : cheveux colorés, piercings, univers de sous-culture.',
  goth: 'Des créatrices à l’esthétique gothique et sombre.',
  milf: 'Des créatrices de plus de trente ans qui revendiquent cette catégorie.',
  latina: 'Des créatrices d’origine ou de style latino-américain.',
  asian: 'Des créatrices d’origine asiatique.',
  ebony: 'Des créatrices noires.',
  cosplay: 'Des créatrices dont le contenu repose sur le cosplay et les costumes, avec des personnages d’animés et de jeux.',
  gamer: 'Des gameuses, chez qui le jeu vidéo et le streaming font partie du contenu.',
  'girl-next-door': 'Des créatrices au style naturel et quotidien, avec peu de maquillage et de mise en scène.',
  feet: 'Des créatrices dont le contenu est centré sur les pieds.',
  couples: 'Des couples qui publient à deux, chaque membre étant un adulte vérifié.',
  bbw: 'Des créatrices grande taille qui ont choisi cette catégorie elles-mêmes.',
  fetish: 'Des créatrices au contenu fétichiste ; les détails sont toujours sur la page officielle.',
  natural: 'Des créatrices au look naturel, sans chirurgie ni retouche lourde.',
  glamour: 'Des créatrices au style glamour et studio, avec des photos professionnelles.',
};
const blurb = (c: CategoryEntry): string => BLURB[c.id] ?? `Des créatrices classées ${lower(c.label)} d’après leur fil public.`;

export const copy: SiteCopy = {
  siteName: 'Créatrices OnlyFans Gratuites',
  toc: 'Sur cette page',
  skip: 'Aller au contenu',
  navLabel: 'Menu principal',
  footerNavLabel: 'Pages légales et informations',
  crumbsLabel: 'Fil d’Ariane',
  homeLabel: 'Accueil',
  nav: { free: 'Pages gratuites', trials: 'Essais gratuits', new: 'Nouveautés', best: 'Meilleures', magazine: 'Magazine' },
  disclaimer:
    'Ce site est un annuaire indépendant qui rassemble des liens vers les pages officielles des créatrices. Il n’est affilié ni à OnlyFans, ni à son exploitant, ni à aucune autre plateforme ; les noms de plateformes sont cités à titre purement descriptif. Aucun contenu n’est hébergé ni publié ici. Réservé aux personnes de 18 ans et plus.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'Ce site référence des profils réservés aux adultes. Continue uniquement si tu as 18 ans révolus et si ce type de contenu est autorisé là où tu te trouves.',
    confirm: 'J’ai 18 ans ou plus',
    leave: 'Quitter',
  },
  linkLabels: { free: 'Page gratuite', trial: 'Essai gratuit', vip: 'Page VIP' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Autre plateforme' },
  activity: { online: 'En ligne lors de la dernière vérification', recent: 'Active récemment', unknown: 'Inconnue' },
  cardAlt: (name, handle, city) => `${name} (@${handle})${city ? `, ${city}` : ''}`,
  mainAlt: (name, handle) => `Photo de profil de ${name} (@${handle})`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('fr', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  // Appended only when a generated description is short of 120 chars (gate 6). Its length is load-bearing: fitDescription
  // appends a part only if the result stays under 160 and stops as soon as it passes 120, so a pad that is too long
  // overflows mid-length descriptions and they get hard-trimmed to a mid-sentence ellipsis. At 40 characters every
  // description that lands between 80 and 119 is lifted into the window instead. Covered by fr-locale.test.ts.
  descriptionPad: 'Aucun contenu n’est hébergé sur ce site.',
  pager: { nav: 'Pagination', prev: 'Page précédente', next: 'Page suivante', current: (n, total) => `Page ${n} sur ${total}` },
  headings: {
    creators: 'Créatrices',
    combosInCity: (c) => `Catégories ${c.locative}`,
    combosInCategory: (c) => `${c.label} par ville`,
    otherCities: 'Autres villes',
    otherCategories: 'Autres catégories',
    cities: 'Villes',
    categories: 'Catégories',
    faq: 'Questions fréquentes',
    related: 'Créatrices similaires',
    socials: 'Réseaux sociaux',
    data: 'Informations',
    ranked: 'Le classement',
    articles: 'Articles',
    newest: 'Derniers profils ajoutés',
  },
  rows: { platform: 'Plateforme', city: 'Ville', country: 'Pays', languages: 'Langues', tags: 'Catégories', activity: 'Activité', firstSeen: 'Ajoutée en', lastVerified: 'Dernière vérification' },
  removal: { text: 'Tu es cette créatrice et tu ne veux pas figurer ici ? Sur simple demande, la fiche est retirée définitivement et ne sera jamais réintégrée.', label: 'Demander la suppression' },

  // --- home -------------------------------------------------------------------------------------
  home: {
    h1: 'OnlyFans français : les créatrices francophones',
    lead: (s) => `${pl(s.count, 'créatrice vérifiée', 'créatrices vérifiées')} dans ${pl(s.cities, 'ville', 'villes')} et ${pl(s.categories, 'catégorie', 'catégories')}, avec des liens contrôlés à la main.`,
    intro: (s) => [
      `Cet annuaire rassemble les créatrices OnlyFans francophones au même endroit : ${pl(s.count, 'profil vérifié', 'profils vérifiés')} pour le moment, ${pl(s.cities, 'ville', 'villes')} de France, de Belgique, de Suisse et du Québec, ${pl(s.categories, 'catégorie', 'catégories')}. Chaque créatrice a sa propre fiche avec les informations utiles, les liens officiels et quelques profils proches. Nous n’hébergeons aucun contenu, et ce n’est pas un oubli : quand tu as trouvé la bonne personne, le bouton t’envoie sur sa page officielle, et tout le reste se passe là-bas.`,
      `${pl(s.freeCount, 'créatrice propose', 'créatrices proposent')} une page gratuite, ${s.trialCount} un essai gratuit, les autres fonctionnent sur abonnement VIP. Les catégories les plus fréquentes en ce moment : ${s.topTags.length ? list(s.topTags.map(lower)) : 'un mélange assez large'}. La liste est reconstruite chaque jour et les liens sont revérifiés régulièrement, pour que tu ne tombes pas sur une page morte.`,
    ],
    sections: (s) => [
      {
        heading: 'Pourquoi la recherche de la plateforme ne suffit pas',
        html: [
          '<p>Le moteur de recherche de la plateforme fonctionne par nom d’utilisateur : si tu ne sais pas exactement qui tu cherches, tu ne trouves personne. Il ne filtre ni par ville, ni par langue, ni par style, et rien ne distingue les comptes francophones des millions de comptes internationaux. Cet annuaire fait précisément ce que la plateforme ne fait pas : il classe par ville et par catégorie, en français, et il te dit avant de cliquer si une page est gratuite, en essai ou payante.</p>',
        ],
      },
      {
        heading: 'Comment nous sélectionnons',
        html: [
          `<ul><li>Une créatrice n’entre dans la liste que si son compte a passé une vérification d’âge adulte et que la source l’a consignée.</li><li>Chaque lien est ouvert à la main à l’ajout, puis recontrôlé à intervalle régulier.</li><li>La ville et la langue viennent des informations publiques de la créatrice ; nous ne devinons rien.</li><li>Les catégories sortent d’une liste fixe de ${s.categories} étiquettes, pour que le même mot veuille dire la même chose partout.</li><li>Les profils incomplets peuvent être listés, mais seules les fiches complètes sont proposées aux moteurs de recherche.</li><li>La méthode en détail : <a href="${s.hrefs.method}">notre vérification</a>.</li></ul>`,
        ],
      },
      {
        heading: 'Aucun contenu piraté',
        html: [
          '<p>Il n’y a et il n’y aura sur ce site aucun contenu piraté, téléchargé ou republié. Nous ne stockons ni photo ni vidéo des créatrices, à part la photo de profil visible sur la fiche, qui ne dépasse jamais le niveau d’un maillot de bain. Ce que tu veux voir se trouve sur la page officielle de la créatrice, à ses conditions. Si une créatrice ne souhaite pas figurer ici, une simple demande suffit pour retirer sa fiche définitivement.</p>',
        ],
      },
      {
        heading: 'Gratuit, essai ou VIP ?',
        html: [
          `<p>Une <a href="${s.hrefs.free}">page gratuite</a> se suit sans rien payer, montre le fil habituel et propose en général des contenus payants à part. Un <a href="${s.hrefs.trials}">essai gratuit</a> donne un accès limité dans le temps à la page complète, normalement payante : à la fin, tu décides si tu restes. Une page VIP est un abonnement payant sans palier gratuit. Chaque fiche indique par un bouton distinct quel type est disponible, et le classement des <a href="${s.hrefs.best}">meilleures créatrices</a> rassemble les profils les plus complets et les plus récents.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: 'Le site est-il vraiment gratuit ?', a: 'Oui. Parcourir l’annuaire ne coûte rien, il n’y a pas de compte à créer et nous ne demandons aucune donnée. Tu ne peux payer que sur la page officielle de la créatrice, si tu le décides.' },
      { q: 'Combien de créatrices OnlyFans francophones sont listées ?', a: `Pour le moment ${pl(s.count, 'profil vérifié', 'profils vérifiés')}, dans ${pl(s.cities, 'ville', 'villes')}. Le chiffre bouge chaque jour, parce que la liste est reconstruite à chaque mise à jour.` },
      { q: 'Comment savoir si un profil est réel ?', a: 'Chaque profil est ajouté après la vérification d’âge adulte de la source, les liens sont ouverts à la main et recontrôlés régulièrement. La fiche indique la date de notre dernier passage.' },
      { q: 'Le site stocke-t-il des photos ou des vidéos des créatrices ?', a: 'Non. Nous montrons une seule photo de profil, jamais explicite ; tout le reste est sur la page officielle de la créatrice. Il n’y a aucun contenu piraté ici et il n’y en aura jamais.' },
      { q: 'Quelle est la différence entre une page gratuite et un essai gratuit ?', a: 'La page gratuite est un abonnement permanent sans frais, avec des contenus payants à part. L’essai gratuit est un accès limité dans le temps à la page payante complète, qui devient payante à la fin si tu ne l’annules pas.' },
      { q: 'Le site couvre-t-il la Belgique, la Suisse et le Québec ?', a: 'Oui. L’annuaire liste les créatrices de France, de Belgique, de Suisse et du Québec, et les pages par ville couvrent Bruxelles, Liège, Anvers, Genève, Lausanne, Zurich, Montréal et Québec quand il y a des profils.' },
    ],
  },

  // --- city hub ----------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${pl(s.count, 'créatrice vérifiée', 'créatrices vérifiées')} ${s.city.locative}, avec pages gratuites, essais et comptes VIP.`,
    prose: (s) => {
      const c = s.city;
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'assez variées';
      const openers = [
        `${cap(c.locative)}, nous listons pour le moment ${pl(s.count, 'créatrice', 'créatrices')} dont le compte a passé la vérification d’âge adulte et dont nous avons ouvert les liens à la main. La liste des créatrices ${c.adjective} est triée par activité : d’abord celles qui étaient en ligne ou avaient publié récemment lors du dernier contrôle, puis les profils à la fiche la plus complète.`,
        `Si tu cherches une créatrice ${c.locative}, cette page est le chemin le plus court : ${pl(s.count, 'profil vérifié', 'profils vérifiés')}, tous rattachés à ${c.label} d’après les informations que la créatrice a elle-même rendues publiques. L’ordre n’a rien d’aléatoire : il suit l’activité, puis la complétude de la fiche, donc la première rangée montre les comptes les plus frais.`,
        `${pl(s.count, 'créatrice OnlyFans vérifiée figure', 'créatrices OnlyFans vérifiées figurent')} actuellement sur la page de ${c.label}. La ville vient des informations publiques du compte et nous vérifions à chaque passage qu’elle n’a pas changé ; la liste est classée par activité, puis par complétude de la fiche.`,
        `${c.label} compte ${pl(s.count, 'créatrice', 'créatrices')} dans l’annuaire, chacune avec un compte vérifié et des liens contrôlés à la main. Les créatrices ${c.adjective} apparaissent ici parce que leur fiche indique cette ville, pas parce que nous l’avons deviné à partir de la langue ou de l’indicatif.`,
      ];
      return [
        pick(openers, c.slug, 'opener'),
        `Parmi les profils ${c.adjective}, les catégories les plus fréquentes sont ${tags}. ${pl(s.freeCount, 'créatrice propose', 'créatrices proposent')} une page gratuite, ${s.trialCount} un essai gratuit limité dans le temps, les autres fonctionnent sur abonnement VIP ; les cartes portent une étiquette pour chaque type disponible, donc tu n’as pas besoin de cliquer pour le savoir.${s.combos.length ? ` ${cap(c.locative)}, ${s.combos.length > 1 ? 'les catégories' : 'la catégorie'} ${list(s.combos.map(lower))} ${s.combos.length > 1 ? 'ont' : 'a'} une page à part, parce qu’il y a assez de créatrices pour une liste dédiée.` : ''}`,
        `Si tu ne trouves pas ce que tu cherches ${c.locative}, les autres pages de ville sont construites de la même façon, et les pages des <a href="${s.hrefs.free}">comptes gratuits</a> et des <a href="${s.hrefs.trials}">essais gratuits</a> rassemblent toutes les créatrices francophones par type de lien. La liste est reconstruite chaque jour ; ce que nous vérifions exactement, et comment, est décrit sur la page <a href="${s.hrefs.method}">notre vérification</a>.`,
      ];
    },
    faq: (s) => [
      { q: `Combien de créatrices OnlyFans y a-t-il ${s.city.locative} ?`, a: `Pour le moment ${pl(s.count, 'profil vérifié', 'profils vérifiés')} sur la page de ${s.city.label}. Le chiffre change à chaque mise à jour, parce que l’annuaire est reconstruit chaque jour.` },
      { q: `Les profils ${s.city.adjective} sont-ils gratuits ?`, a: `${pl(s.freeCount, 'créatrice propose', 'créatrices proposent')} une page gratuite, ${s.trialCount} un essai gratuit, les autres sont sur abonnement VIP. Les cartes indiquent le type disponible pour chaque profil.` },
      { q: `Comment savez-vous qu’une créatrice est vraiment ${s.city.locative} ?`, a: 'La ville vient des informations publiques de la créatrice et nous la revérifions à chaque passage. Nous ne devinons rien : si seul le pays est indiqué, nous n’affichons que le pays.' },
    ],
  },

  // --- category hub ------------------------------------------------------------------------------
  category: {
    h1: (c) => `Créatrices OnlyFans ${lower(c.label)}`,
    lead: (s) => `${pl(s.count, 'créatrice vérifiée', 'créatrices vérifiées')} ${lower(s.category.label)} sur une seule liste, avec pages gratuites et essais.`,
    prose: (s) => {
      const c = s.category;
      const cities = s.topCities.length ? list(s.topCities) : 'plusieurs villes francophones';
      const openers = [
        `${blurb(c)} Cette catégorie compte ${pl(s.count, 'créatrice francophone vérifiée', 'créatrices francophones vérifiées')} ; l’étiquette est attribuée par nous d’après le fil public, pas d’après les hashtags de la créatrice, donc « ${lower(c.label)} » veut dire la même chose sur chaque profil.`,
        `La catégorie ${lower(c.label)} regroupe pour le moment ${pl(s.count, 'créatrice francophone', 'créatrices francophones')}. ${blurb(c)} Le classement est éditorial : nous regardons le fil public et nous choisissons dans une liste fixe, ce qui rend les pages de catégorie cohérentes d’un profil à l’autre.`,
        `${pl(s.count, 'créatrice OnlyFans vérifiée est classée', 'créatrices OnlyFans vérifiées sont classées')} ${lower(c.label)} en ce moment. ${blurb(c)} Les étiquettes sortent d’un petit vocabulaire entretenu à la main ; une créatrice en porte généralement deux à quatre, et chacune renvoie vers sa propre page de catégorie.`,
      ];
      return [
        pick(openers, c.slug, 'opener'),
        `La plupart des profils ${lower(c.label)} viennent de ${cities}. ${pl(s.freeCount, 'créatrice propose', 'créatrices proposent')} une page gratuite, ${s.trialCount} un essai gratuit, les autres fonctionnent sur abonnement VIP. La liste est triée par activité, puis par complétude de la fiche : la première rangée montre donc les comptes actifs au dernier contrôle et à la fiche complète.${s.combos.length ? ` Là où il y a assez de créatrices, une page par ville existe aussi : ${list(s.combos)}.` : ''}`,
        `Si cette catégorie est proche de ce que tu cherches sans être exactement ça, les autres catégories plus bas sont construites de la même façon. Les pages des <a href="${s.hrefs.free}">comptes gratuits</a> et des <a href="${s.hrefs.trials}">essais gratuits</a> rassemblent toutes les créatrices francophones par type de lien, et le classement des <a href="${s.hrefs.best}">meilleures créatrices</a> montre les profils les plus complets et les plus récents. La méthode est décrite sur la page <a href="${s.hrefs.method}">notre vérification</a>.`,
      ];
    },
    faq: (s) => [
      { q: `Que veut dire la catégorie ${lower(s.category.label)} ?`, a: `${blurb(s.category)} L’étiquette est attribuée par nous d’après le fil public ; les hashtags de la créatrice ne comptent pas.` },
      { q: `Combien de créatrices ${lower(s.category.label)} francophones sont listées ?`, a: `Pour le moment ${s.count}. Le chiffre change à la reconstruction quotidienne, quand des profils arrivent ou que des étiquettes évoluent.` },
      { q: 'Y a-t-il des pages gratuites parmi elles ?', a: `${pl(s.freeCount, 'créatrice propose', 'créatrices proposent')} une page gratuite et ${s.trialCount} un essai gratuit. Les cartes indiquent ce qui est disponible pour chaque profil.` },
    ],
  },

  // --- combo ---------------------------------------------------------------------------------------
  combo: {
    h1: (s) => `Créatrices OnlyFans ${lower(s.category.label)} ${s.city.locative}`,
    lead: (s) => `${pl(s.count, 'créatrice vérifiée', 'créatrices vérifiées')} ${lower(s.category.label)} ${s.city.locative}.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `Cette page est le croisement de la <a href="${s.hrefs.category}">catégorie ${lower(c.label)}</a> et de la <a href="${s.hrefs.city}">liste de ${s.city.label}</a> : ${pl(s.count, 'créatrice', 'créatrices')} qui ${s.count > 1 ? 'vivent' : 'vit'} ${s.city.locative} et ${s.count > 1 ? 'portent' : 'porte'} cette étiquette. Une page comme celle-ci n’existe que lorsqu’il y a assez de profils pour la remplir ; nous ne fabriquons pas de combinaisons vides.`,
        `${cap(s.city.locative)}, nous listons ${pl(s.count, 'créatrice', 'créatrices')} ${lower(c.label)}, toutes avec un compte vérifié. La page est la partie commune de la <a href="${s.hrefs.city}">liste de ${s.city.label}</a> et de la <a href="${s.hrefs.category}">catégorie ${lower(c.label)}</a>, et elle n’existe que parce qu’il y a réellement assez de profils pour une liste à part.`,
        `${pl(s.count, 'créatrice OnlyFans', 'créatrices OnlyFans')} ${lower(c.label)} ${s.city.locative} : c’est le nombre de profils qui correspondent à la fois à l’étiquette <a href="${s.hrefs.category}">${lower(c.label)}</a> et au lieu <a href="${s.hrefs.city}">${s.city.label}</a>. Les deux pages parentes se parcourent aussi séparément si le croisement est trop étroit.`,
      ];
      return [
        pick(openers, `${c.slug}/${s.city.slug}`, 'opener'),
        `${blurb(c)} ${pl(s.freeCount, 'créatrice propose', 'créatrices proposent')} une page gratuite, ${s.trialCount} un essai gratuit, les autres fonctionnent sur abonnement VIP. L’ordre suit l’activité, puis la complétude de la fiche, et chaque lien mène à la page officielle de la créatrice, dans un nouvel onglet, sans rien d’hébergé ici.`,
        `La liste est reconstruite chaque jour à partir des données fraîches ; si l’étiquette ou la ville d’une créatrice change, elle sort de cette page ou y entre automatiquement. La méthode est décrite sur la page <a href="${s.hrefs.method}">notre vérification</a>, et tous les profils gratuits sont rassemblés sur la page des <a href="${s.hrefs.free}">comptes gratuits</a>.`,
      ];
    },
    faq: (s) => [
      { q: `Combien de créatrices ${lower(s.category.label)} y a-t-il ${s.city.locative} ?`, a: `Pour le moment ${pl(s.count, 'profil vérifié répond', 'profils vérifiés répondent')} aux deux critères. Si le nombre passe sous le seuil, la page reste en ligne mais sort des moteurs de recherche.` },
      { q: 'Pourquoi n’y a-t-il pas une page comme celle-ci pour chaque ville et chaque catégorie ?', a: 'Une page croisée n’est créée que là où il y a assez de créatrices vérifiées. Nous ne publions pas de pages vides ou à deux ou trois profils.' },
    ],
  },

  // --- free hub --------------------------------------------------------------------------------------
  free: {
    h1: 'OnlyFans gratuit : les pages gratuites des créatrices francophones',
    lead: (s) => `${pl(s.count, 'créatrice francophone', 'créatrices francophones')} avec une page gratuite, chaque lien contrôlé à la main.`,
    prose: (s) => [
      `Cette page rassemble les créatrices francophones qui ont une page OnlyFans gratuite : ${pl(s.count, 'profil vérifié', 'profils vérifiés')} pour le moment. Une page gratuite, c’est un compte que tu peux suivre sans rien payer et dont tu vois le fil habituel tout de suite. C’est le meilleur point de départ quand tu ne sais pas encore qui tu veux soutenir : sans dépenser un centime, tu vois le style, le rythme de publication et si la créatrice répond aux messages.`,
      `Il faut bien comprendre ce qu’il y a derrière une page gratuite. Le fil ne coûte rien, mais les créatrices envoient en général des contenus payants à l’unité, et une partie des messages privés peut aussi être payante. Rien n’est obligatoire : si tu te contentes de suivre, tu ne dépenses rien. Le piège, c’est de croire qu’une page gratuite équivaut à un abonnement payant et d’être déçu. Ce n’est pas la même chose : le contenu complet de la page payante n’apparaît pas sur la gratuite.`,
      `Et l’essai gratuit, alors ? Un <a href="${s.hrefs.trials}">essai gratuit</a> est un accès limité dans le temps à la page complète, normalement payante. Pendant l’essai tu vois tout ce que voit un abonné payant, mais à la fin l’abonnement peut devenir payant si tu ne l’annules pas. La page gratuite, elle, est permanente et ne devient jamais payante toute seule. Les deux types sont signalés par des étiquettes différentes sur les cartes, pour que tu n’aies pas à deviner.`,
      `La liste est triée par activité : d’abord les créatrices qui étaient en ligne ou avaient publié récemment lors du dernier contrôle, puis celles dont la fiche est la plus complète, et enfin les comptes ajoutés en dernier. Les catégories les plus fréquentes en ce moment : ${s.topTags.length ? list(s.topTags.map(lower)) : 'un mélange assez large'}${s.topCities.length ? ` ; la plupart des pages gratuites viennent de ${list(s.topCities.slice(0, 3))}` : ''}. Tu peux affiner par ville ou par catégorie avec les pages listées plus bas.`,
      `Chaque lien pointe vers la page officielle de la créatrice et porte les attributs sponsorisé et nofollow, pour que les moteurs de recherche voient exactement ce qu’il est. Les liens sont ouverts à la main à l’ajout, puis recontrôlés régulièrement ; si une page gratuite disparaît ou devient payante, elle sort d’ici à la mise à jour suivante. Si tu tombes malgré tout sur un lien mort, la page de contact du pied de page permet de nous le signaler et la correction passe à la reconstruction suivante.`,
      `Ce que tu ne trouveras pas ici : du contenu piraté, des images téléchargées, du contenu payant « à voir gratuitement ». Ce site est un annuaire, pas un hébergeur, et c’est aussi l’intérêt des créatrices : la page gratuite est leur outil pour se présenter avant que quiconque ne paie. Notre façon de sélectionner et de vérifier est décrite sur la page <a href="${s.hrefs.method}">notre vérification</a> ; les profils les plus complets et les plus récents sont réunis dans le classement des <a href="${s.hrefs.best}">meilleures créatrices</a>.`,
    ],
    faq: (s) => [
      { q: 'Qu’est-ce qu’une page OnlyFans gratuite ?', a: 'Une page que tu peux suivre sans rien payer et qui montre son fil habituel tout de suite. La créatrice peut proposer des contenus payants à part, mais rien n’est obligatoire.' },
      { q: 'Je n’ai vraiment rien à payer ?', a: 'Pas pour suivre la page. Certaines publications et certains messages sont payants à l’unité ; la plateforme affiche toujours le prix avant.' },
      { q: 'Combien de créatrices francophones ont une page gratuite ?', a: `Pour le moment ${pl(s.count, 'profil vérifié figure', 'profils vérifiés figurent')} sur cette liste. Le chiffre bouge chaque jour, parce que l’annuaire est reconstruit à chaque mise à jour.` },
      { q: 'Quelle est la différence avec un essai gratuit ?', a: 'La page gratuite est permanente et sans frais. L’essai est un accès limité dans le temps à la page payante, qui peut devenir payante à la fin si tu ne l’annules pas.' },
    ],
  },

  // --- trials hub ----------------------------------------------------------------------------------
  trials: {
    h1: 'Essai gratuit OnlyFans : les liens actifs des créatrices francophones',
    lead: (s) => `${pl(s.count, 'lien d’essai actif', 'liens d’essai actifs')} chez des créatrices francophones, vérifiés un par un.`,
    prose: (s) => [
      `Cette liste rassemble les créatrices francophones qui proposent un essai gratuit : ${pl(s.count, 'profil vérifié', 'profils vérifiés')} pour le moment. L’essai est une fonction de la plateforme elle-même : la créatrice génère un lien qui te donne accès sans frais, pendant une durée définie, à sa page complète, normalement payante. Pendant l’essai tu vois exactement ce que voit un abonné payant, ce qui en fait la meilleure façon de décider sans payer si l’abonnement vaut le coup.`,
      `Les essais sont le type de lien le plus fragile de l’annuaire, parce que les créatrices les limitent souvent : un lien ne vaut que pour un certain nombre de personnes, ou jusqu’à une date donnée. C’est pourquoi cette liste est contrôlée plus souvent que n’importe quelle autre, et ce qui a expiré disparaît à la mise à jour suivante. Si tu tombes quand même sur un lien expiré, la fiche de la créatrice propose en général aussi une page gratuite ou VIP pour la retrouver.`,
      `La règle la plus importante : regarde ce qui se passe à la fin de l’essai. En général, l’essai se transforme automatiquement en abonnement payant si tu ne l’annules pas avant l’échéance. Ce n’est pas une arnaque, la plateforme le montre à l’avance, mais c’est facile à oublier. Note la date de fin et, si tu ne veux pas rester, annule dans les réglages ; après l’annulation, tu gardes l’accès jusqu’à la fin de l’essai.`,
      `La liste est triée par activité, avec en tête les comptes actifs lors du dernier contrôle. Les catégories les plus fréquentes parmi les créatrices qui proposent un essai : ${s.topTags.length ? list(s.topTags.map(lower)) : 'un mélange assez large'}${s.topCities.length ? ` ; la plupart des essais viennent de ${list(s.topCities.slice(0, 3))}` : ''}. Tu peux affiner par ville ou par catégorie avec les pages plus bas, et toutes les pages gratuites sont réunies sur la page des <a href="${s.hrefs.free}">comptes gratuits</a>.`,
      `À quoi faire attention pendant l’essai ? À ce que tu regarderais sur une page payante : combien la créatrice publie et à quel rythme, si elle répond aux messages, quelle part du contenu est payante en plus de l’abonnement. L’essai sert exactement à ça : prendre la décision sur des faits, pas sur une photo de profil. Chaque lien mène à la page officielle de la créatrice, et l’annuaire n’héberge aucun contenu.`,
      `Si tu es créatrice et que ton lien d’essai a expiré ou changé, la page de contact du pied de page permet de nous le signaler ; nous le mettons à jour à la reconstruction suivante. Ce que nous vérifions exactement, et comment, est décrit sur la page <a href="${s.hrefs.method}">notre vérification</a>, et les profils les plus complets et les plus récents sont réunis dans le classement des <a href="${s.hrefs.best}">meilleures créatrices</a>.`,
    ],
    faq: (s) => [
      { q: 'Qu’est-ce qu’un essai gratuit OnlyFans ?', a: 'Un lien généré par la créatrice qui donne accès sans frais, pendant une durée définie, à sa page complète normalement payante. Après l’échéance, l’abonnement devient payant si tu ne l’annules pas.' },
      { q: 'Combien de temps dure un essai ?', a: 'La créatrice choisit la durée, souvent entre un et trente jours. La date de fin s’affiche sur la plateforme au moment de l’activation.' },
      { q: 'Combien d’essais actifs y a-t-il chez les créatrices francophones ?', a: `Pour le moment ${pl(s.count, 'lien vérifié', 'liens vérifiés')}. Le chiffre bouge vite, parce que les essais expirent et que la liste est reconstruite chaque jour.` },
      { q: 'Que se passe-t-il si j’oublie d’annuler ?', a: 'L’essai se transforme en abonnement payant au tarif affiché sur la page de la créatrice. Tu peux annuler à tout moment, l’accès reste jusqu’à la fin de la période déjà payée.' },
    ],
  },

  // --- new -------------------------------------------------------------------------------------------
  new: {
    h1: 'Nouvelles créatrices OnlyFans francophones',
    lead: (s) => `Les ${pl(s.count, 'profil ajouté', 'profils ajoutés')} le plus récemment, entre ${s.from} et ${s.to}.`,
    prose: (s) => [
      `Cette page montre les créatrices francophones ajoutées à l’annuaire en dernier : ${pl(s.count, 'profil', 'profils')}, du plus récent au plus ancien, ${s.from === s.to ? `tous ajoutés en ${s.to}` : `ajoutés entre ${s.from} et ${s.to}`}. Un profil arrive ici dès qu’il passe la vérification d’âge adulte et que ses liens ont été ouverts à la main ; il y reste jusqu’à ce que des ajouts plus récents le poussent vers les pages de ville et de catégorie.`,
      `Les nouveaux profils ont souvent une fiche moins fournie que les anciens, parce que la ville, les langues ou les réseaux sociaux se complètent au fil des contrôles. La date « ajoutée en » sur chaque fiche est réelle, et la date de dernière vérification aussi. ${pl(s.freeCount, 'nouvelle créatrice propose', 'nouvelles créatrices proposent')} une page gratuite, ${s.trialCount} un essai gratuit${s.topTags.length ? ` ; les catégories les plus fréquentes parmi ces ajouts : ${list(s.topTags.map(lower))}` : ''}.`,
      `Pour continuer, les pages des <a href="${s.hrefs.free}">comptes gratuits</a> et des <a href="${s.hrefs.trials}">essais gratuits</a> couvrent toutes les créatrices francophones par type de lien, le classement des <a href="${s.hrefs.best}">meilleures créatrices</a> montre les profils les plus complets, et la page <a href="${s.hrefs.method}">notre vérification</a> explique comment un profil entre dans la liste et ce que nous contrôlons à chaque passage.`,
    ],
  },

  // --- best ------------------------------------------------------------------------------------------
  best: {
    h1: 'Meilleures créatrices OnlyFans',
    note: (s) => `Ce classement trie les fiches par qualité des données et fraîcheur : complétude de la fiche, activité récente, date de la dernière vérification et ancienneté dans l’annuaire. Ce n’est pas un jugement sur les personnes listées ; la méthode complète est décrite sur la page <a href="${s.hrefs.method}">notre vérification</a>.`,
    lead: (s) => `Les ${s.shown} profils francophones les plus complets et les plus récents, recalculés à chaque reconstruction.`,
    prose: (s) => [
      `Le score de chaque fiche combine quatre choses : la complétude des données (quarante pour cent), l’activité récente au dernier contrôle (trente pour cent), la fraîcheur de la dernière vérification (vingt pour cent) et l’ancienneté dans l’annuaire (dix pour cent). Les ex æquo sont départagés de façon fixe, donc deux reconstructions avec les mêmes données donnent exactement le même ordre. Le classement ne mesure ni la popularité ni la qualité du contenu, seulement à quel point la fiche est complète et à jour.`,
      `Ce que ça veut dire en pratique : une créatrice arrive en tête quand sa fiche a une photo, une ville, des langues, des catégories, des liens qui marchent et des réseaux sociaux, quand elle était active lors du dernier passage, et quand ce passage est récent. Une créatrice très suivie mais à la fiche incomplète descend dans la liste ; ce n’est pas une note, c’est une conséquence mécanique des données.${s.cities.length ? ` Les villes représentées dans le top ${s.shown} en ce moment : ${list(s.cities)}.` : ''}${s.categories.length ? ` Les catégories les plus présentes : ${list(s.categories.map(lower))}.` : ''}`,
      `Le classement est recalculé à chaque reconstruction, donc chaque jour en pratique, et un changement de position modifie réellement la page. ${pl(s.freeCount, 'créatrice du classement propose', 'créatrices du classement proposent')} une page gratuite et ${s.trialCount} un essai gratuit ; les pages des <a href="${s.hrefs.free}">comptes gratuits</a> et des <a href="${s.hrefs.trials}">essais gratuits</a> les rassemblent avec toutes les autres. Pour voir les profils arrivés en dernier, la page des <a href="${s.hrefs.new}">nouveautés</a> les liste du plus récent au plus ancien.`,
    ],
    faq: (s) => [
      { q: 'Sur quoi repose ce classement ?', a: 'Sur un score calculé à partir de la complétude de la fiche, de l’activité récente, de la date de la dernière vérification et de l’ancienneté dans l’annuaire. Ni la popularité ni le contenu n’entrent en compte.' },
      { q: 'À quelle fréquence change-t-il ?', a: 'À chaque reconstruction de l’annuaire, en général chaque jour. Une fiche complétée ou une nouvelle vérification peuvent faire bouger une position.' },
      { q: `Pourquoi seulement ${s.shown} profils ?`, a: 'Parce qu’un classement plus long n’apporterait rien : au-delà, les scores sont trop proches pour que l’ordre ait un sens. Toutes les créatrices restent accessibles par ville et par catégorie.' },
    ],
  },

  // --- magazine ---------------------------------------------------------------------------------------
  magazine: {
    h1: 'Magazine',
    intro: [
      'Des guides écrits en français pour s’y retrouver : comment chercher une créatrice, ce qu’une page gratuite donne vraiment, comment payer sans laisser de traces, et quelles villes comptent le plus de profils. Pas de publicité, pas de contenu recopié, et chaque article renvoie vers les pages de l’annuaire qui vont avec.',
    ],
  },

  notFound: {
    title: 'Page introuvable',
    h1: 'Cette page n’existe pas',
    description: 'La page demandée n’existe pas ou a été retirée. Retourne à l’accueil pour parcourir les créatrices par ville, catégorie ou type de lien.',
    body: '<p>La page que tu cherches n’existe pas, a changé d’adresse ou a été retirée à la demande de la créatrice. Repars de l’accueil : les créatrices y sont classées par ville, par catégorie et par type de lien, et le menu mène aux pages gratuites, aux essais et aux nouveautés.</p>',
  },
};
