// Four launch articles (prompts/12 §Magazine). Authored in French. Bodies are HTML; every article links 4+ hubs.
// City and category hub links are injected by src/site.ts from the live snapshot, so an article never links a hub this
// build does not emit (gate 18). Hub hrefs that always exist use the FR slugs under the locale root.
import type { Article } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/fr').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const AUTHOR = 'La rédaction';

export type HubLink = { label: string; href: string };
const links = (items: HubLink[]): string => items.map((i) => `<a href="${i.href}">${i.label}</a>`).join(', ');
const some = (items: HubLink[], n: number): HubLink[] => items.slice(0, n);

export function buildArticles(hubs: { cities: HubLink[]; categories: HubLink[] }): Article[] {
  const cities = some(hubs.cities, 3);
  const categories = some(hubs.categories, 3);
  return [
    {
      slug: 'trouver-createurs-onlyfans-france',
      title: 'Trouver une créatrice OnlyFans française : mode d’emploi',
      description: 'Pourquoi la recherche de la plateforme ne trouve pas les profils francophones, et comment chercher par ville, catégorie et type de lien à la place.',
      excerpt: 'Le moteur de recherche de la plateforme fonctionne par nom d’utilisateur et rien ne distingue les profils francophones des millions d’autres. Ce guide explique comment chercher par ville, par catégorie et par type de lien, et ce qu’il faut vérifier avant de cliquer.',
      published: '2026-09-01',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>Si tu as déjà essayé de trouver une créatrice française sur OnlyFans avec la recherche de la plateforme, tu sais pourquoi ce site existe. Le moteur cherche par nom d’utilisateur : si tu ne connais pas le pseudo exact, tu ne trouves personne. Il ne filtre ni par ville, ni par langue, ni par style, et rien ne distingue les comptes francophones des millions de comptes internationaux. Ce n’est pas un bug, c’est un choix : la plateforme est conçue pour que chaque créatrice amène son propre public depuis ses réseaux sociaux, pas pour que tu puisses la parcourir comme un catalogue. Dans cet article, on voit comment chercher autrement, quoi regarder sur un résultat et où sont les pièges.</p>

<h2>Pourquoi les méthodes habituelles marchent mal</h2>
<p>La plupart des gens essaient trois choses. La recherche de la plateforme, dont on vient de parler. Les réseaux sociaux ensuite : un hashtag sur Instagram, TikTok ou Reddit. Ça marche, mais c’est lent, la moitié des résultats sont de la publicité et un quart des liens sont morts. Et enfin les annuaires internationaux, qui listent des centaines de milliers de comptes mais dont le filtre « France » veut souvent dire qu’une personne a écrit « French » dans sa bio un jour. Pas de vérification, pas de mise à jour, et une interface en anglais.</p>
<p>Ce qui manque à chaque fois, c’est la même chose : le lieu et la langue comme données fiables, le type de lien annoncé avant le clic, et la garantie que le compte existe vraiment et appartient à une personne adulte. Un annuaire sérieux règle ces trois points ; sinon, ce n’est qu’une liste de plus.</p>

<h2>Chercher par ville</h2>
<p>La plupart des gens cherchent une créatrice francophone parce que la langue et la proximité comptent pour eux. Chercher par ville est le chemin le plus court : la page de chaque ville ne montre que les créatrices qui, d’après leurs propres informations publiques, y sont basées.${cities.length ? ` Par exemple ${links(cities)}.` : ''} Ce qui compte, c’est d’où vient la ville : si un site devine ou déduit le lieu à partir de la langue, la moitié de la liste sera fausse. Ici, la ville est une information de la créatrice, et nous la revérifions à chaque contrôle.</p>
<p>Deux choses à savoir. D’abord, toutes les créatrices n’indiquent pas de ville ; celles qui ne donnent qu’un pays apparaissent dans les listes générales mais pas sur les pages de ville. Ensuite, les listes des petites villes sont courtes, et c’est normal : une liste de six profils exacts vaut mieux qu’une liste de soixante dont la moitié n’habite pas là. Si ta ville est vide, la grande ville voisine ou la <a href="${h('onlyfans-gratuit')}">liste complète des pages gratuites</a> est l’étape suivante. Le guide <a href="${h('magazine/createurs-onlyfans-par-ville')}">des créatrices par ville</a> détaille chaque zone.</p>

<h2>Chercher par catégorie</h2>
<p>La recherche par catégorie est la bonne quand c’est le style qui compte, pas le lieu. Nos catégories viennent d’une liste fixe et c’est nous qui les attribuons, d’après le fil public de la créatrice, pas d’après ses hashtags. C’est important parce que les hashtags sont des outils de marketing : tout le monde met tout pour être trouvé. Une étiquette éditoriale, elle, décrit ce que le compte publie réellement.${categories.length ? ` Les catégories ${links(categories)} veulent donc dire la même chose sur chaque profil.` : ' Une même étiquette veut donc dire la même chose sur chaque profil.'}</p>
<p>Là où il y a assez de profils, le croisement d’une catégorie et d’une ville a sa propre page : par exemple les créatrices blondes à Paris. Ce sont les listes les plus précises, et c’est justement pour ça qu’elles n’existent que s’il y a au moins cinq comptes vérifiés derrière. Nous ne fabriquons pas de pages de combinaison vides : elles tromperaient les moteurs de recherche sans t’aider.</p>

<h2>Chercher par type de lien</h2>
<p>Le troisième critère, c’est combien tu veux dépenser, si tu veux dépenser quelque chose. Il existe trois types de liens. La page gratuite se suit sans frais et montre le fil habituel, généralement avec des contenus payants à l’unité. L’essai gratuit est un accès limité dans le temps à la page complète, normalement payante. La page VIP est un abonnement payant classique. Dans l’annuaire, chaque carte affiche le type disponible, et deux pages rassemblent tout : les <a href="${h('onlyfans-gratuit')}">pages gratuites</a> et les <a href="${h('essais-gratuits')}">essais gratuits</a>. Les différences et les pièges sont détaillés dans l’article <a href="${h('magazine/onlyfans-gratuit-comment-ca-marche')}">OnlyFans gratuit : comment ça marche</a>.</p>

<h2>Ce qu’il faut regarder sur une fiche</h2>
<p>D’abord la date. Chaque fiche indique quand nous avons contrôlé le compte pour la dernière fois ; une date vieille de plusieurs mois veut dire que le lien fonctionnait alors, mais que la créatrice a pu changer des choses depuis. Ensuite l’activité : « en ligne » ou « active récemment » décrit le moment du dernier contrôle, pas un état en direct. Enfin les réseaux sociaux : un compte accompagné d’un Instagram ou d’un X vivant et cohérent a bien plus de chances d’être réel et actif qu’un compte sans rien.</p>
<p>Et le plus important : chaque lien mène à la page officielle de la créatrice. Si tu vois ailleurs un site qui promet du contenu payant « gratuitement », c’est soit une arnaque, soit du contenu volé. Ce site n’héberge rien, et les créatrices n’ont rien à perdre à y figurer ; au contraire, la fiche est une vitrine pour leur propre page. Si une créatrice ne veut pas y figurer, une demande suffit pour un retrait définitif, expliqué sur la page <a href="${h('suppression')}">suppression</a>.</p>

<h2>Comment cet annuaire fonctionne</h2>
<p>Les fiches viennent de deux sources : un réseau d’agences dont chaque créatrice est connue personnellement, et un annuaire partenaire dont les profils sont vérifiés. Une fiche n’est construite que si la source a consigné une vérification d’âge adulte ; sans ça, rien n’est affiché, nulle part. Les liens sont ouverts à la main à l’ajout puis recontrôlés régulièrement, et une liste de mots interdits, appliquée dans le code, écarte tout profil dont les étiquettes ou la bio évoqueraient des personnes mineures. Tout est décrit sur la page <a href="${h('notre-verification')}">notre vérification</a>.</p>
<p>Le site n’a pas de compte, pas de cookie, pas de script publicitaire : tu parcours, tu cliques, et tout le reste se passe sur la page officielle. Pour commencer, les <a href="${h('nouveau')}">derniers profils ajoutés</a> montrent ce qui vient d’arriver, et le classement des <a href="${h('meilleures')}">meilleures créatrices</a> réunit les fiches les plus complètes et les plus récentes. Ce site est indépendant et n’est affilié à aucune plateforme ; les noms cités le sont uniquement pour dire où se trouve la page officielle.</p>`,
    },
    {
      slug: 'onlyfans-gratuit-comment-ca-marche',
      title: 'OnlyFans gratuit : comment ça marche vraiment',
      description: 'Ce qu’une page gratuite donne réellement, ce qui reste payant, la différence avec un essai gratuit et une page VIP, et les pièges à éviter avant de payer.',
      excerpt: 'Une page gratuite ne coûte rien à suivre, mais elle n’est pas l’équivalent d’un abonnement payant. Voici ce qu’elle contient, ce qui reste payant, comment fonctionnent les essais et leur renouvellement automatique, et comment lire les étiquettes de l’annuaire.',
      published: '2026-09-01',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>« OnlyFans gratuit », c’est la recherche la plus fréquente autour de la plateforme, et aussi la plus mal comprise. Non, tu ne verras pas gratuitement le contenu payant d’une créatrice, et tout site qui le promet ment ou vole. Oui, il existe des pages gratuites, des essais gratuits et des façons légitimes de regarder avant de payer. Cet article explique ce que chaque formule donne réellement, ce qui reste payant, et où les gens se font avoir.</p>

<h2>La page gratuite</h2>
<p>Une page gratuite est un compte dont l’abonnement coûte zéro. Tu t’abonnes comme à n’importe quel compte, sans carte bancaire si tu n’en as pas encore enregistré une, et tu vois le fil : photos, vidéos courtes, textes, ce que la créatrice choisit d’y publier. La page gratuite est le meilleur point de départ quand tu ne sais pas encore à qui tu veux t’abonner : tu observes le style, le rythme de publication, la façon dont la créatrice répond, sans rien dépenser.</p>
<p>Ce qu’il faut comprendre, c’est le modèle derrière. Sur une page gratuite, la créatrice gagne sa vie avec les contenus payants à l’unité, envoyés en message privé ou verrouillés dans le fil, et parfois avec des messages payants. Rien n’est obligatoire : si tu te contentes de suivre, tu ne paies rien. Mais le fil gratuit n’est pas la page payante en entier ; c’est une vitrine, avec le meilleur derrière un paiement à l’acte.</p>

<h2>Les contenus payants à l’unité</h2>
<p>Sur la plateforme, un contenu verrouillé affiche toujours son prix avant l’achat, et l’achat est définitif : pas de remboursement si le contenu ne te plaît pas. Deux réflexes évitent les mauvaises surprises. Le premier : regarde la durée et la description avant de payer ; une vidéo de dix secondes au prix d’un abonnement mensuel, ça existe. Le second : les messages privés promotionnels sont souvent envoyés en masse, avec un ton personnel qui ne l’est pas. Ce n’est pas malhonnête, c’est le fonctionnement normal, mais il vaut mieux le savoir.</p>

<h2>L’essai gratuit</h2>
<p>L’essai gratuit est une fonction de la plateforme : la créatrice génère un lien qui donne accès à sa page payante complète, sans frais, pendant une durée qu’elle choisit, souvent entre un et trente jours, et parfois pour un nombre limité de personnes. Pendant l’essai, tu vois exactement ce qu’un abonné payant voit. C’est la meilleure façon de décider si l’abonnement vaut son prix, parce que tu juges sur le contenu réel et pas sur une photo de profil.</p>
<p>Le point crucial, c’est la fin de l’essai. Selon les réglages de la créatrice, l’essai peut se transformer automatiquement en abonnement payant au tarif affiché si tu ne l’annules pas avant l’échéance. La plateforme l’indique au moment où tu actives l’essai, mais c’est facile à oublier. Note la date de fin, et si tu ne veux pas rester, annule dans les réglages de l’abonnement ; l’accès reste jusqu’à la fin de l’essai. Les liens d’essai actifs chez les créatrices francophones sont réunis sur la page des <a href="${h('essais-gratuits')}">essais gratuits</a>, et comme ils expirent souvent, c’est la liste que nous recontrôlons le plus.</p>

<h2>La page VIP</h2>
<p>La page VIP, c’est l’abonnement payant classique, sans palier gratuit. Le prix mensuel est affiché, il se renouvelle automatiquement chaque mois tant que tu n’annules pas, et il donne accès à tout ce qui est inclus dans l’abonnement ; des contenus à l’unité peuvent exister en plus. Beaucoup de créatrices ont les deux : une page gratuite comme vitrine et une page VIP pour le contenu complet. Dans l’annuaire, la fiche indique les deux liens séparément.</p>

<h2>Les pièges classiques</h2>
<ul>
<li><strong>Les sites de « fuites ».</strong> Du contenu payant republié sans accord est du contenu volé ; en plus d’être illégal, ces sites sont truffés de logiciels malveillants et de faux boutons. Ce site n’héberge rien et ne renvoie que vers des pages officielles.</li>
<li><strong>Les faux comptes.</strong> Un profil qui réutilise les photos d’une créatrice connue, sans réseaux sociaux cohérents, avec un pseudo créé la semaine dernière. Regarde les réseaux et la date de vérification sur la fiche.</li>
<li><strong>Le renouvellement oublié.</strong> Essai ou abonnement, tout se renouvelle automatiquement tant que tu n’annules pas. Annuler ne coupe pas l’accès immédiatement : tu gardes la période déjà payée.</li>
<li><strong>Les promotions à durée limitée.</strong> Un abonnement à prix réduit le premier mois revient au tarif normal ensuite. Le tarif normal est affiché ; lis-le.</li>
</ul>

<h2>Lire les étiquettes de l’annuaire</h2>
<p>Sur chaque carte de ce site, une étiquette indique le type de lien disponible : « page gratuite », « essai gratuit », « page VIP », ou plusieurs à la fois. Sur la fiche de la créatrice, chaque type a son propre bouton, et chaque bouton mène à la page officielle dans un nouvel onglet, avec les attributs qui disent aux moteurs de recherche qu’il s’agit d’un lien sponsorisé. Les liens sont ouverts à la main à l’ajout et recontrôlés régulièrement ; si une page gratuite devient payante ou qu’un essai expire, la fiche change à la reconstruction suivante. La méthode est décrite sur la page <a href="${h('notre-verification')}">notre vérification</a>.</p>
<p>Pour commencer sans rien payer, la page des <a href="${h('onlyfans-gratuit')}">pages gratuites</a> liste toutes les créatrices francophones qui en ont une, triées par activité. Pour voir les profils les plus complets, le classement des <a href="${h('meilleures')}">meilleures créatrices</a> est recalculé chaque jour. Et si la question du paiement et de la discrétion te freine, l’article <a href="${h('magazine/onlyfans-anonymat-paiement-confidentialite')}">anonymat, paiement et confidentialité</a> y répond point par point. Ce site est indépendant et n’est affilié à aucune plateforme.</p>`,
    },
    {
      slug: 'onlyfans-anonymat-paiement-confidentialite',
      title: 'OnlyFans, anonymat et paiement : rester discret',
      description: 'Ce qui apparaît sur un relevé bancaire, les moyens de paiement acceptés, ce qu’une créatrice voit de toi, et les bons réflexes pour s’abonner discrètement.',
      excerpt: 'Un abonnement laisse des traces, mais moins qu’on ne le croit si on sait où regarder. Ce guide passe en revue le libellé bancaire, les cartes acceptées, ce que voit la créatrice, ce que conserve la plateforme, et les réflexes simples pour rester discret.',
      published: '2026-09-01',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>La question revient dans presque tous les messages que nous recevons : « est-ce que ça se voit ? ». Sur le relevé bancaire, sur le téléphone, du côté de la créatrice. La réponse honnête est que s’abonner laisse quelques traces, mais qu’elles sont connues, limitées, et que quelques réflexes simples règlent l’essentiel. Cet article fait le tour sans dramatiser ni minimiser. Il décrit le fonctionnement général de la plateforme tel qu’il est documenté publiquement ; les détails peuvent évoluer, vérifie toujours sur place avant de payer.</p>

<h2>Ce qui apparaît sur ton relevé bancaire</h2>
<p>Le paiement est traité par la société qui exploite la plateforme, et le libellé sur le relevé mentionne en général le nom de la plateforme ou celui de cette société, jamais le nom de la créatrice. Concrètement, quelqu’un qui lit ton relevé peut comprendre que tu as payé un abonnement sur la plateforme, mais pas à qui. Il n’existe pas d’option pour rendre le libellé neutre : c’est une exigence des réseaux de cartes, pas un choix de la plateforme. Si le relevé est partagé, la seule solution vraiment discrète est un moyen de paiement que tu es seul à consulter.</p>

<h2>Cartes acceptées, cartes prépayées, crypto</h2>
<p>La plateforme accepte les cartes bancaires classiques des grands réseaux, débit ou crédit. Les portefeuilles électroniques du type PayPal ne sont pas acceptés, et les cryptomonnaies non plus, malgré des annonces passées. Les cartes prépayées fonctionnent parfois, à condition d’être au nom d’une personne, de supporter les paiements récurrents et d’être acceptées par le réseau ; beaucoup de cartes cadeaux anonymes sont refusées. Une carte virtuelle générée par ta banque, avec un plafond, est souvent le bon compromis : elle limite le montant et se désactive en un clic, sans être anonyme pour autant.</p>

<h2>Un compte abonné sans ton vrai nom</h2>
<p>Pour s’abonner, il faut un compte, mais pas une identité publique. Le nom affiché et le nom d’utilisateur sont libres ; utilise un pseudonyme qui ne ressemble pas à tes autres identifiants en ligne. L’adresse e-mail n’est pas visible des créatrices ; une adresse dédiée reste une bonne idée, ne serait-ce que pour tenir les notifications à l’écart de ta boîte principale. Les informations de carte sont demandées pour payer et, dans certains pays, pour prouver la majorité ; elles sont traitées par le prestataire de paiement, pas affichées. La vérification d’identité complète est exigée des créatrices, pas des abonnés, sauf si tu veux toi-même publier.</p>

<h2>Ce que la créatrice voit de toi</h2>
<p>Elle voit ton pseudonyme, ton nom affiché, ce que tu lui écris, et le montant de ce que tu as dépensé chez elle. Elle ne voit ni ton vrai nom, ni ton e-mail, ni ta carte, ni ton adresse. Elle peut voir approximativement d’où viennent ses abonnés dans ses statistiques, mais pas t’identifier. Beaucoup de créatrices bloquent volontairement les abonnés de leur propre région ; c’est leur droit, et ça n’a rien à voir avec toi.</p>

<h2>Ce que la plateforme conserve</h2>
<p>La plateforme garde ton compte, tes paiements et tes échanges tant que le compte existe, comme n’importe quel service payant, et elle est soumise au RGPD pour les utilisateurs européens : tu peux demander l’accès à tes données et la suppression du compte. Les captures d’écran des contenus sont interdites par les conditions et, sur certains appareils, techniquement bloquées. Enfin, une part des contenus payants circule illégalement sur des sites de « fuites » : n’y va pas, tu y risques plus pour ton appareil que ce que tu y gagnes.</p>

<h2>Les réflexes simples</h2>
<ul>
<li>Un pseudonyme et une adresse e-mail dédiés, différents de tes autres comptes.</li>
<li>Une carte que tu es seul à consulter, ou une carte virtuelle plafonnée.</li>
<li>Les notifications désactivées ou envoyées sur l’adresse dédiée.</li>
<li>Une fenêtre de navigation privée si l’appareil est partagé ; elle ne rend pas anonyme, mais elle n’enregistre pas l’historique.</li>
<li>La date de fin d’un <a href="${h('essais-gratuits')}">essai gratuit</a> notée quelque part, pour ne pas découvrir un renouvellement sur le relevé.</li>
</ul>

<h2>Et cet annuaire ?</h2>
<p>Ce site ne te demande rien : pas de compte, pas de cookie, aucun script tiers, aucun bouton de partage. Ta visite laisse uniquement une ligne dans le journal technique de l’hébergeur, conservée au plus trente jours pour la sécurité, comme expliqué sur la page <a href="${h('confidentialite')}">confidentialité</a>. Les liens vers les pages officielles sont de simples liens : cliquer dessus ne nous envoie rien. C’est aussi pour ça que tu ne vois pas de bandeau de consentement : il n’y a rien à consentir.</p>
<p>Si tu veux commencer sans rien payer, la page des <a href="${h('onlyfans-gratuit')}">pages gratuites</a> liste les créatrices francophones qui en proposent une, et l’article <a href="${h('magazine/onlyfans-gratuit-comment-ca-marche')}">OnlyFans gratuit : comment ça marche</a> explique ce que chaque formule donne. Le classement des <a href="${h('meilleures')}">meilleures créatrices</a> montre les fiches les plus complètes, et la page <a href="${h('notre-verification')}">notre vérification</a> décrit comment elles sont contrôlées. Ce site est indépendant et n’est affilié à aucune plateforme ; les noms cités le sont uniquement pour dire où se trouve la page officielle.</p>`,
    },
    {
      slug: 'createurs-onlyfans-par-ville',
      title: 'Créatrices OnlyFans par ville : le guide francophone',
      description: 'Pourquoi la ville compte, comment nos pages par ville sont construites, la liste des villes couvertes en France, Belgique, Suisse et au Québec.',
      excerpt: 'La ville est le premier critère de recherche, et c’est le plus mal servi par la plateforme. Ce guide explique comment nos pages par ville sont construites, liste celles qui existent aujourd’hui, et donne les particularités de chaque zone francophone.',
      published: '2026-09-01',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>Quand on cherche une créatrice, la ville arrive presque toujours en premier : parce qu’on veut quelqu’un qui parle la même langue avec le même accent, parce que la proximité rend les choses plus concrètes, ou simplement parce que c’est le filtre le plus naturel. C’est aussi le critère que la plateforme sert le plus mal : sa recherche ne connaît pas la géographie. Ce guide explique comment les pages par ville de cet annuaire sont construites, lesquelles existent aujourd’hui, et comment continuer quand ta ville n’y est pas encore.</p>

<h2>D’où vient la ville d’une fiche</h2>
<p>La ville affichée sur une fiche est celle que la créatrice a elle-même rendue publique, sur sa page officielle ou auprès de nos sources. Nous ne la déduisons ni de la langue, ni de l’indicatif téléphonique, ni d’une adresse IP. Quand une créatrice n’indique qu’un pays, la fiche n’affiche que le pays et elle n’apparaît sur aucune page de ville ; quand elle n’indique rien, la fiche ne dit rien. Cette rigueur a un prix : les listes sont plus courtes que sur les sites qui devinent. Elle a aussi un avantage : ce qui est sur la page de Lyon est à Lyon.</p>
<p>La ville est revérifiée à chaque contrôle de la fiche, avec les liens et les catégories. Un déménagement récent peut donc mettre quelques semaines à apparaître, et une créatrice qui change de ville change automatiquement de page à la reconstruction suivante. La méthode complète est sur la page <a href="${h('notre-verification')}">notre vérification</a>.</p>

<h2>Comment une page de ville naît, vit et disparaît</h2>
<p>Une page de ville existe dès qu’au moins une créatrice vérifiée y est rattachée, mais elle n’est proposée aux moteurs de recherche qu’à partir de six profils complets. En dessous, la page reste consultable et reliée depuis le reste du site ; elle bascule automatiquement quand l’inventaire grandit. Sur chaque page, les créatrices sont triées par activité au dernier contrôle, puis par complétude de la fiche, et les catégories les plus fréquentes dans la ville sont indiquées. Quand une catégorie compte au moins cinq créatrices dans une ville, le croisement obtient sa propre page, par exemple les créatrices tatouées à Bruxelles.</p>

<h2>Les villes couvertes aujourd’hui</h2>
${hubs.cities.length ? `<p>Voici les pages de ville qui existent dans cette édition de l’annuaire, mises à jour à chaque reconstruction :</p>
<ul>
${hubs.cities.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('\n')}
</ul>` : `<p>Aucune page de ville n’est encore publiée dans cette édition : l’inventaire francophone est en cours de constitution et les premières pages apparaîtront automatiquement dès que des créatrices vérifiées indiqueront leur ville. En attendant, les pages par type de lien listent déjà tout ce qui est disponible.</p>`}
<p>Le jeu de villes suivi couvre les grandes agglomérations françaises (Paris, Marseille, Lyon, Toulouse, Nice, Nantes, Montpellier, Strasbourg, Bordeaux, Lille, Rennes, Reims, Toulon, Grenoble, Dijon, Angers), la Belgique francophone et Anvers (Bruxelles, Liège, Anvers), la Suisse romande et Zurich (Genève, Lausanne, Zurich) et le Québec (Montréal, Québec). Une ville absente de la liste ci-dessus n’a simplement pas encore de créatrice vérifiée.</p>

<h2>France, Belgique, Suisse, Québec : ce qui change</h2>
<p><strong>France.</strong> Paris concentre logiquement le plus de profils, mais Lyon, Marseille, Lille et Bordeaux ont chacune une scène propre, avec plus de créatrices en couple ou au style naturel qu’à Paris, où le glamour et le cosplay sont plus présents. Les villes moyennes progressent vite ; leurs pages passent souvent le seuil des six profils en quelques mois.</p>
<p><strong>Belgique.</strong> Bruxelles et Liège sont francophones ; à Anvers, une partie des créatrices publie surtout en néerlandais ou en anglais, ce que la fiche indique dans le champ « langues ». Regarde-le avant de t’abonner si la langue des messages compte pour toi.</p>
<p><strong>Suisse.</strong> Genève et Lausanne sont francophones ; Zurich est germanophone, et les créatrices zurichoises listées ici parlent aussi français ou anglais, sinon elles ne seraient pas dans l’édition française. Les prix des abonnements y sont souvent un peu plus élevés qu’en France.</p>
<p><strong>Québec.</strong> Montréal et Québec ont une scène très active, majoritairement bilingue : beaucoup de créatrices publient en français et en anglais, et les essais gratuits y sont plus fréquents qu’en Europe. Les fuseaux horaires comptent aussi : une créatrice « en ligne » au dernier contrôle l’était à l’heure de Montréal.</p>

<h2>Si ta ville est vide</h2>
<p>Trois options, dans l’ordre. D’abord la grande ville la plus proche : une créatrice basée à Villeurbanne indique souvent Lyon, et une créatrice de la banlieue parisienne indique Paris. Ensuite les pages par type de lien, qui listent toutes les créatrices francophones sans filtre de lieu : les <a href="${h('onlyfans-gratuit')}">pages gratuites</a> et les <a href="${h('essais-gratuits')}">essais gratuits</a>. Enfin les <a href="${h('nouveau')}">derniers profils ajoutés</a>, parce que les nouvelles villes apparaissent d’abord là. Le classement des <a href="${h('meilleures')}">meilleures créatrices</a> indique aussi quelles villes sont représentées dans le top actuel.</p>
<p>Si tu es créatrice et que ta ville est absente ou fausse sur ta fiche, la page <a href="${h('contact')}">contact</a> explique comment la corriger ; la modification passe à la reconstruction suivante. Et si tu préfères ne pas figurer dans l’annuaire, la page <a href="${h('suppression')}">suppression</a> décrit le retrait définitif. Pour comprendre comment chercher au-delà de la ville, l’article <a href="${h('magazine/trouver-createurs-onlyfans-france')}">trouver une créatrice OnlyFans française</a> couvre les catégories et les types de lien. Ce site est indépendant et n’est affilié à aucune plateforme.</p>`,
    },
  ];
}
