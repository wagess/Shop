// Données éditoriales des "Micro-histoires" (récits longs : texte +
// photos), catégorie "Escapades" du blog WordPress
// (photographie.stephanewagner.com/escapades/). Saisies manuellement ici —
// contenu éditorial, pas des métadonnées de la photothèque (pas d'API pour
// ça, contrairement aux collections utilisées par ESCAPADE_COLLECTIONS
// dans stories.js). Texte repris tel quel de la source (y compris ses
// imperfections — pas à Claude de corriger la prose du PO).
//
// VOLONTAIREMENT INUTILISÉ pour l'instant (2026-12-13) : la section
// "Micro-histoires" de /stories/ utilise finalement le même gabarit que
// les Escapades (grille + visionneuse swipe, résumé condensé par photo —
// voir MICRO_HISTOIRES_SUMMARY dans stories.js), pas cet article long
// format. Ce fichier et le gabarit qui le consomme
// (micro-histoire.html/micro-histoire.js) sont conservés tels quels pour
// un futur blog (demande explicite du PO) — ne pas les supprimer comme du
// code mort.
//
// "La mère et la fille" (2e sujet demandé par le PO) volontairement
// absent : le billet correspondant sur WordPress a un texte qui ne
// correspond pas à son titre/sa photo (texte sur la Sicile sous un portrait
// mère/fille — bug de contenu côté WordPress, confirmé avec le PO). À
// ajouter ici une fois corrigé à la source.
export const MICRO_HISTOIRES = [
    {
        slug: 'la-chaise-buissonniere',
        title: 'La chaise buissonnière',
        episode: 'Épisode 1/10',
        episodeTitle: "Vermont et merveilles, la chaise d'écolier",
        date: '5 juin 2026',
        hero: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0163.webp',
        blocks: [
            { type: 'text', content: 'Concord, une bourgade de quelques 1100 habitants, est une petite ville américaine située dans le Comté d’Essex, dans le Vermont. La scène se passe autour de mai 2016 …' },
            { type: 'text', content: 'Je trouve la symbolique de cette scène très forte au moment où l\'intelligence artificielle domine le paysage médiatique, technologique et scolaire ! Elle évoque de manière assez évidente cette tendance à reléguer notre propre intelligence au banc d’une école désuète où les médias remplacent les professeurs, où le savoir long-terme perd en consistance et le sens critique est de plus en plus léger.' },
            { type: 'text', content: 'C’était une simple sortie de week-end, un voyage outre frontière, de l’autre côté des lignes canadiennes, dans l’État du Vermont. Il n’y avait pas de programme particulier et c’est toujours ce qui donne son charme à ces courtes virées. Une petite fermette isolée dans la vaste campagne du Vermont; une herbe grasse et fraîche; des chevaux paisibles et des poules en liberté nous fournissant des oeufs frais; un beurre local d’une qualité surprenante. Le cliché était complet pour agrémenter notre petite escapade rurale.' },
            { type: 'text', content: 'C’est en sillonnant les environs de ce havre de simplicité que je suis intrigué par un cheval tout droit sorti d’une BD de Lucky Luke. Dans le champ d’à côté, se trouve une roulotte dont le supposé locataire aurait pu être notre Jolly Jumper solitaire à qui je venais de donner une bouchée de foin, et bien non ?!' },
            { type: 'image', src: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0118-uai-1731x973.webp' },
            { type: 'text', content: 'La roulotte en aluminium de couleur gris métallisé et aux formes parfaitement arrondies mais abîmées par le temps a l’allure d’un objet futuriste dont le design était courant dans les années 70. Percé de trous réguliers, ornementé de fentes et de bandes d’aérations, le conteneur se révèle être plutôt un bloc de stockage, fourre-tout dans lequel j’imagine trouver antiquités et vieilleries locales, ce qui est plutôt commun dans la région qui regorge de ce genre de cavernes d’ali baba pour touristes.' },
            { type: 'text', content: 'Mon regard est attiré comme un aimant vers cette mystérieuse boîte. Je suis certain d’y trouver mille choses et cela excite ma curiosité ! Un temps d’adaptation optique dû au contraste lumineux entre l’extérieur ensoleillé et la pénombre caverneuse de la remorque oblige la transition entre ce que je visualisais mentalement et ce qui va être révélé dans l’instant. Un vide au milieu duquel je vois ce banc datant d’une autre époque et placé au milieu de l’espace avec une précision presque préméditée. Cette mise en scène m’intrigue et me fait sourire béatement.' },
            { type: 'text', content: 'Il y avait quelque chose d’orwellien dans cette scène, c’était comme si le secret que je venais de découvrir me révélait toute une mascarade qui consistait en une omerta silencieuse dont le sombre objectif est d’oblitérer le moindre symbole d’apprentissage. J’y voyais presque un message apocalyptique.' },
            { type: 'text', content: 'L’autre contraste saisissant, pour moi européen vivant en amérique du nord, était que je voyais en ce pupitre d’école la représentation symbolique d’une vieille europe que seuls mes parents avaient peut-être connus. Ces bancs d’école dont le siège est solidaire de la table sont généralement désuets et n’existent quasiment plus de mon vivant, me semble-t-il ?!' },
            { type: 'image', src: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0171-uai-1731x973.webp' },
            { type: 'text', content: 'Je reste scotché à la mise en scène et fantasme sur l’avant … ou l’après ! Que fait donc cet objet insolite dans cet endroit ? Qui l’a placé là et surtout, pourquoi l’avoir placé au centre de cette remorque d’une manière si méticuleuse ? Est-ce la trace d’une étrange histoire de village que l’on veut faire oublier ? Est-ce la preuve d’un autre dessin d’une sombre politique que je ne saurai comprendre ? J’y voyais presque quelque chose de Lynchien et mon imaginaire fantasmait à tout va sur des scénarios dignes d’un épisode de Twin Peaks.' },
            { type: 'text', content: 'Lorsque je me retire de cette enveloppe métallique et poussiéreuse, je me reconnecte avec la réalité bucolique environnante. Empreint d’un sentiment d’abandon qui ne durera pas, je retrouve mes amis de la ferme et leur petite fille de 6 ans qui de son sourire prometteur et authentique me rappelle que l’avenir de notre éducation se perpétue juste en face de moi dans une version bien plus humaine que nos vies numériqes.' },
            { type: 'image', src: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0033-uai-1731x973.webp' },
        ],
    },
];
