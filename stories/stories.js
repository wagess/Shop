import { fetchGalleryPhotos } from '../js/api.js';

// Escapades = collections réelles du dossier "Voyages" de la photothèque
// (hiérarchie WP/LR, dossier id 3), remplace les 4 stories de démo
// (Unsplash + légendes placeholder). Choisies pour la diversité
// géographique et un nombre de photos suffisant ; à ajuster ici au besoin
// — voir js/api.js fetchGalleryPhotos pour le mécanisme (même cache/file
// d'attente que le reste du site).
// date : saisie manuelle (l'API photo ne fournit aucune date de voyage,
// juste titre/photo) — [à définir] en attendant les vraies dates.
const ESCAPADE_COLLECTIONS = [
    { id: 79, key: 'cuba',      name: 'Cuba',      date: '[à définir]' },
    { id: 29, key: 'thailande', name: 'Thaïlande', date: '[à définir]' },
    { id: 5,  key: 'bresil',    name: 'Brésil',    date: '[à définir]' },
    { id: 78, key: 'sicile',    name: 'Sicile',    date: '[à définir]' },
];
const PHOTOS_PER_ESCAPADE = 8;

// Micro-histoires — gabarit inspiré de Courrier International (demande PO
// du 2026-12-13, voir https://www.courrierinternational.com/stories/
// musique-prets-a-tout-pour-rencontrer-leur-audio-twin-spotify_294460) :
// 3 types de slides dans la même visionneuse swipe qu'Escapades plutôt
// qu'un seul type "photo" —
//   - cover  : photo + titre en surimpression (mot de catégorie accentué)
//   - text   : fond noir plein écran, pas de photo, paragraphes centrés
//   - photo  : photo + légende courte (seul type utilisé par Escapades)
// Texte repris tel quel de micro-histoires-data.js (même source,
// photographie.stephanewagner.com/la-chaise/) — ce fichier n'est donc plus
// "inutilisé" comme indiqué précédemment, juste restructuré en slides
// plutôt qu'en scroll continu. micro-histoire.html (gabarit article long
// format/scroll) reste conservé à part pour un futur blog séparé.
const MICRO_HISTOIRES_SUMMARY = {
    'la-chaise-buissonniere': {
        title: 'La chaise buissonnière',
        date: '5 juin 2026',
        slides: [
            {
                type: 'cover',
                image: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0163.webp',
                category: 'Micro-histoires',
                title: 'La chaise buissonnière',
            },
            { type: 'text', paragraphs: [
                'Concord, une bourgade de quelques 1100 habitants, est une petite ville américaine située dans le Comté d’Essex, dans le Vermont. La scène se passe autour de mai 2016 …',
                'Je trouve la symbolique de cette scène très forte au moment où l\'intelligence artificielle domine le paysage médiatique, technologique et scolaire ! Elle évoque de manière assez évidente cette tendance à reléguer notre propre intelligence au banc d’une école désuète où les médias remplacent les professeurs, où le savoir long-terme perd en consistance et le sens critique est de plus en plus léger.',
            ] },
            { type: 'text', paragraphs: [
                'C’était une simple sortie de week-end, un voyage outre frontière, de l’autre côté des lignes canadiennes, dans l’État du Vermont. Il n’y avait pas de programme particulier et c’est toujours ce qui donne son charme à ces courtes virées. Une petite fermette isolée dans la vaste campagne du Vermont; une herbe grasse et fraîche; des chevaux paisibles et des poules en liberté nous fournissant des oeufs frais; un beurre local d’une qualité surprenante. Le cliché était complet pour agrémenter notre petite escapade rurale.',
                'C’est en sillonnant les environs de ce havre de simplicité que je suis intrigué par un cheval tout droit sorti d’une BD de Lucky Luke. Dans le champ d’à côté, se trouve une roulotte dont le supposé locataire aurait pu être notre Jolly Jumper solitaire à qui je venais de donner une bouchée de foin, et bien non ?!',
            ] },
            {
                type: 'photo',
                image: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0118-uai-1731x973.webp',
                caption: "Sur le chemin, un cheval tout droit sorti d'une bande dessinée de Lucky Luke.",
            },
            { type: 'text', paragraphs: [
                'La roulotte en aluminium de couleur gris métallisé et aux formes parfaitement arrondies mais abîmées par le temps a l’allure d’un objet futuriste dont le design était courant dans les années 70. Percé de trous réguliers, ornementé de fentes et de bandes d’aérations, le conteneur se révèle être plutôt un bloc de stockage, fourre-tout dans lequel j’imagine trouver antiquités et vieilleries locales, ce qui est plutôt commun dans la région qui regorge de ce genre de cavernes d’ali baba pour touristes.',
                'Mon regard est attiré comme un aimant vers cette mystérieuse boîte. Je suis certain d’y trouver mille choses et cela excite ma curiosité ! Un temps d’adaptation optique dû au contraste lumineux entre l’extérieur ensoleillé et la pénombre caverneuse de la remorque oblige la transition entre ce que je visualisais mentalement et ce qui va être révélé dans l’instant. Un vide au milieu duquel je vois ce banc datant d’une autre époque et placé au milieu de l’espace avec une précision presque préméditée. Cette mise en scène m’intrigue et me fait sourire béatement.',
            ] },
            { type: 'text', paragraphs: [
                'Il y avait quelque chose d’orwellien dans cette scène, c’était comme si le secret que je venais de découvrir me révélait toute une mascarade qui consistait en une omerta silencieuse dont le sombre objectif est d’oblitérer le moindre symbole d’apprentissage. J’y voyais presque un message apocalyptique.',
                'L’autre contraste saisissant, pour moi européen vivant en amérique du nord, était que je voyais en ce pupitre d’école la représentation symbolique d’une vieille europe que seuls mes parents avaient peut-être connus. Ces bancs d’école dont le siège est solidaire de la table sont généralement désuets et n’existent quasiment plus de mon vivant, me semble-t-il ?!',
            ] },
            {
                type: 'photo',
                image: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0171-uai-1731x973.webp',
                caption: "À l'intérieur, une mascarade silencieuse : un symbole d'apprentissage qu'on dirait oblitéré à dessein.",
            },
            { type: 'text', paragraphs: [
                'Je reste scotché à la mise en scène et fantasme sur l’avant … ou l’après ! Que fait donc cet objet insolite dans cet endroit ? Qui l’a placé là et surtout, pourquoi l’avoir placé au centre de cette remorque d’une manière si méticuleuse ? Est-ce la trace d’une étrange histoire de village que l’on veut faire oublier ? Est-ce la preuve d’un autre dessin d’une sombre politique que je ne saurai comprendre ? J’y voyais presque quelque chose de Lynchien et mon imaginaire fantasmait à tout va sur des scénarios dignes d’un épisode de Twin Peaks.',
                'Lorsque je me retire de cette enveloppe métallique et poussiéreuse, je me reconnecte avec la réalité bucolique environnante. Empreint d’un sentiment d’abandon qui ne durera pas, je retrouve mes amis de la ferme et leur petite fille de 6 ans qui de son sourire prometteur et authentique me rappelle que l’avenir de notre éducation se perpétue juste en face de moi dans une version bien plus humaine que nos vies numériqes.',
            ] },
            {
                type: 'photo',
                image: 'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0033-uai-1731x973.webp',
                caption: "Je reste scotché à cette mise en scène, à fantasmer sur son avant… et son après.",
            },
        ],
    },
};

// Rempli par loadEscapades() avant generateGallery() — voir DOMContentLoaded
// en bas de fichier. Les clés des Escapades et des Micro-histoires
// cohabitent dans le même registre (nécessaire à openStory()), chaque
// grille ne parcourt que ses propres clés (escapadeKeys / clés fixes de
// MICRO_HISTOIRES_SUMMARY).
let stories = {};
let escapadeKeys = [];

async function loadEscapades() {
    const entries = await Promise.all(ESCAPADE_COLLECTIONS.map(async ({ id, key, name, date }) => {
        const photos = (await fetchGalleryPhotos(id)).slice(0, PHOTOS_PER_ESCAPADE);
        return [key, {
            title: name,
            date,
            photos: photos.length,
            images: photos.map(p => p.full_size),
            captions: photos.map(p => p.title || ''),
        }];
    }));
    escapadeKeys = entries.map(([key]) => key);
    Object.assign(stories, Object.fromEntries(entries), MICRO_HISTOIRES_SUMMARY);
}

// Variables globales
let currentStory = null;
let currentSlideIndex = 0;
let progressInterval = null;
let touchStartX = 0;
let touchEndX = 0;

// Éléments DOM
const gallery = document.getElementById('gallery');
const microHistoiresGallery = document.getElementById('microHistoiresGallery');
const storiesViewer = document.getElementById('storiesViewer');
const storyBackdrop = document.getElementById('storyBackdrop');
const storySlides = document.getElementById('storySlides');
const storyProgress = document.getElementById('storyProgress');
const shareOptions = document.getElementById('shareOptions');
const shareBtn = document.getElementById('shareBtn');
const closeBtn = document.getElementById('closeBtn');
const prevSlideBtn = document.getElementById('prevSlideBtn');
const nextSlideBtn = document.getElementById('nextSlideBtn');
const toast = document.getElementById('toast');

// Générer la galerie — markup aligné sur .series-card (même structure
// badge/gradient/content que js/components/series-cards.js, utilisé sur
// l'accueil et /series.html, /serie.html) : badge = date plutôt qu'un
// numéro d'ordre, meta = catégorie ("Escapades") plutôt que période.
function generateGallery() {
    escapadeKeys.forEach(storyId => {
        const story = stories[storyId];
        const card = document.createElement('div');
        card.className = 'story-card';
        card.setAttribute('data-story', storyId);
        card.innerHTML = `
            <div class="story-card__image" style="background-image: url('${story.images[0]}')"></div>
            <div class="story-card__gradient"></div>
            <span class="story-card__badge py-2 px-3">📅 ${story.date}</span>
            <div class="story-card__content p-8">
                <p class="story-card__meta m-0">Escapades — ${story.photos} photos</p>
                <h3 class="story-card__title mt-2">${story.title}</h3>
            </div>
        `;
        card.addEventListener('click', () => {
            currentSlideIndex = 0;
            openStory(storyId);
            updateSlide();
        });
        gallery.appendChild(card);
    });
}

// Grille "Micro-histoires" — même gabarit que generateGallery() (markup
// .story-card + visionneuse swipe au clic) : chaque micro-histoire est
// traitée comme une série à part avec un résumé condensé, pas comme un
// article long format — voir MICRO_HISTOIRES_SUMMARY plus haut.
function generateMicroHistoiresGallery() {
    if (!microHistoiresGallery) return;
    Object.keys(MICRO_HISTOIRES_SUMMARY).forEach(storyId => {
        const story = stories[storyId];
        const photoCount = story.slides.filter(s => s.type !== 'text').length;
        const card = document.createElement('div');
        card.className = 'story-card';
        card.setAttribute('data-story', storyId);
        card.innerHTML = `
            <div class="story-card__image" style="background-image: url('${story.slides[0].image}')"></div>
            <div class="story-card__gradient"></div>
            <span class="story-card__badge py-2 px-3">📅 ${story.date}</span>
            <div class="story-card__content p-8">
                <p class="story-card__meta m-0">Micro-histoires — ${photoCount} photos</p>
                <h3 class="story-card__title mt-2">${story.title}</h3>
            </div>
        `;
        card.addEventListener('click', () => {
            currentSlideIndex = 0;
            openStory(storyId);
            updateSlide();
        });
        microHistoiresGallery.appendChild(card);
    });
}

// Légende standardisée (2026-12-13) pour les slides "photo" : un seul
// traitement pour toutes les photos (remplace les 4 variantes historiques
// — bottom/overlay/paysage/par défaut — incohérentes d'une slide à
// l'autre). "cover" et "text" sont les 2 autres types possibles — voir
// MICRO_HISTOIRES_SUMMARY plus haut et stories.css pour leurs styles
// (.story-cover__*, .story-slide--text).
function renderStorySlide(slide, story, index = 0) {
    if (slide.type === 'cover') {
        return `
            <div class="story-slide story-slide--cover">
                <img src="${slide.image}" alt="${slide.title}">
                <span class="story-cover__badge py-2 px-3">📅 ${story.date}</span>
                <h2 class="story-cover__headline pt-13 px-6 pb-6">
                    <span class="story-cover__category">${slide.category}.</span> ${slide.title}
                </h2>
            </div>
        `;
    }
    if (slide.type === 'text') {
        return `
            <div class="story-slide story-slide--text pt-13 px-6 pb-6">
                ${slide.paragraphs.map(p => `<p class="m-0 mb-4">${p}</p>`).join('')}
            </div>
        `;
    }
    return `
        <div class="story-slide">
            <img src="${slide.image}" alt="${story.title} - Photo ${index + 1}">
            ${slide.caption ? `<div class="story-caption pt-13 px-6 pb-6">${slide.caption}</div>` : ''}
        </div>
    `;
}

// Escapades n'a qu'un type de slide ("photo", simple liste de photos —
// voir MICRO_HISTOIRES_SUMMARY plus haut pour pourquoi Micro-histoires en
// a 3) : pas de champ `slides`, on le dérive ici de images[]/captions[].
function getStorySlides(story) {
    return story.slides || story.images.map((image, i) => ({
        type: 'photo',
        image,
        caption: story.captions?.[i] || '',
    }));
}

// Ouvrir une story
function openStory(storyId) {
    currentStory = stories[storyId];
    const slides = getStorySlides(currentStory);

    // Fond flou (2026-12-13, gabarit Courrier International) : une photo
    // aléatoire parmi celles de la story (slides "cover"/"photo" — les
    // slides "text" n'ont pas d'image), fixe pour toute la durée de la
    // story. Voir .stories-backdrop (stories.css).
    const slideImages = slides.map(s => s.image).filter(Boolean);
    if (slideImages.length) {
        const randomImage = slideImages[Math.floor(Math.random() * slideImages.length)];
        storyBackdrop.style.backgroundImage = `url('${randomImage}')`;
    }

    // Générer les slides
    storySlides.innerHTML = slides.map((slide, index) => renderStorySlide(slide, currentStory, index)).join('');

    // Générer les barres de progression
    storyProgress.innerHTML = '';
    slides.forEach(() => {
        const bar = document.createElement('div');
        bar.className = 'progress-bar';
        bar.innerHTML = '<div class="progress-fill"></div>';
        storyProgress.appendChild(bar);
    });

    // Afficher le viewer
    storiesViewer.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Démarrer la barre de progression
function startProgress() {
    clearInterval(progressInterval);
    const progressBars = document.querySelectorAll('.progress-fill');
    const currentBar = progressBars[currentSlideIndex];
    
    let progress = 0;
    const duration = 10000; // 5 secondes
    const interval = 50;
    const increment = (interval / duration) * 100;
    
    progressInterval = setInterval(() => {
        progress += increment;
        currentBar.style.width = `${Math.min(progress, 100)}%`;
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            nextSlide();
        }
    }, interval);
}

// Slide suivante
function nextSlide() {
    const slides = document.querySelectorAll('.story-slide');
    
    if (currentSlideIndex < slides.length - 1) {
        currentSlideIndex++;
        updateSlide();
    } else {
        closeStory();
    }
}

// Slide précédente
function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateSlide();
    }
}

// Mettre à jour la slide courante
function updateSlide() {
    const slides = document.querySelectorAll('.story-slide');
    const progressBars = document.querySelectorAll('.progress-fill');
    
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlideIndex);
    });
    
    progressBars.forEach((bar, index) => {
        if (index < currentSlideIndex) {
            bar.style.width = '100%';
        } else if (index === currentSlideIndex) {
            bar.style.width = '0%';
        } else {
            bar.style.width = '0%';
        }
    });
    
    const storyId = Object.keys(stories).find(key => stories[key] === currentStory);
    updateURL(storyId, currentSlideIndex);
    
    startProgress();
}

// Fermer la story
function closeStory() {
    clearInterval(progressInterval);
    storiesViewer.classList.remove('active');
    shareOptions.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Réinitialiser l'URL
    history.replaceState(null, '', window.location.pathname);
}

// Ouvrir les options de partage
function toggleShareOptions() {
    shareOptions.classList.toggle('active');
}

// Mettre à jour l'URL
function updateURL(storyId, slideIndex) {
    const newUrl = `${window.location.pathname}?story=${storyId}&slide=${slideIndex}`;
    history.replaceState(null, '', newUrl);
}

// Partager sur les réseaux sociaux
async function shareToSocial(platform) {
    const storyId = Object.keys(stories).find(key => stories[key] === currentStory);
    const pageUrl = `${window.location.origin}${window.location.pathname}?story=${storyId}&slide=${currentSlideIndex}`;
    const storyTitle = currentStory.title;
    const currentSlide = document.querySelector('.story-slide.active');
    const imageUrl = currentSlide ? currentSlide.src : '';
    
    // Web Share API natif (principalement mobile)
    if (platform === 'native' && navigator.share) {
        try {
            await navigator.share({
                title: storyTitle,
                text: `Découvrez "${storyTitle}"`,
                url: pageUrl
            });
            showToast('✅ Partagé avec succès !');
            shareOptions.classList.remove('active');
            trackEvent('share', 'native');
            return;
        } catch (err) {
            if (err.name !== 'AbortError') {
                console.log('Erreur de partage:', err);
            }
            return;
        }
    }
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(storyTitle)}&url=${encodeURIComponent(pageUrl)}`;
            break;
        case 'instagram':
            downloadImage(imageUrl, `${storyTitle.replace(/\s+/g, '_')}_${currentSlideIndex + 1}.jpg`);
            showToast('📸 Image téléchargée ! Partagez-la sur Instagram depuis votre galerie.');
            shareOptions.classList.remove('active');
            trackEvent('share', 'instagram');
            return;
        case 'whatsapp':
            shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(storyTitle + '\n' + pageUrl)}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
            break;
        case 'copy':
            try {
                await navigator.clipboard.writeText(pageUrl);
                showToast('✅ Lien copié dans le presse-papiers !');
                shareOptions.classList.remove('active');
                trackEvent('share', 'copy');
            } catch (err) {
                showToast('❌ Erreur lors de la copie du lien');
            }
            return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
        shareOptions.classList.remove('active');
        trackEvent('share', platform);
    }
}

// Télécharger une image
function downloadImage(url, filename) {
    fetch(url)
        .then(response => response.blob())
        .then(blob => {
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
        })
        .catch(err => {
            console.error('Erreur de téléchargement:', err);
            showToast('❌ Erreur lors du téléchargement');
        });
}

// Afficher une notification toast
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Tracking simple
function trackEvent(action, label) {
    console.log(`📊 Event: ${action} - ${label}`);
    // Intégrez ici Google Analytics ou autre
    // gtag('event', action, {'event_label': label});
}

// Support tactile (swipe)
storySlides.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

storySlides.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
        clearInterval(progressInterval);
        nextSlide();
    }
    if (touchEndX > touchStartX + swipeThreshold) {
        clearInterval(progressInterval);
        prevSlide();
    }
}

// Navigation clavier
document.addEventListener('keydown', (e) => {
    if (storiesViewer.classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            clearInterval(progressInterval);
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            clearInterval(progressInterval);
            prevSlide();
        } else if (e.key === 'Escape') {
            closeStory();
        }
    }
});

// Event listeners
shareBtn.addEventListener('click', toggleShareOptions);
closeBtn.addEventListener('click', closeStory);
prevSlideBtn.addEventListener('click', () => {
    clearInterval(progressInterval);
    prevSlide();
});
nextSlideBtn.addEventListener('click', () => {
    clearInterval(progressInterval);
    nextSlide();
});

// Partage sur les réseaux
document.querySelectorAll('.share-option').forEach(option => {
    option.addEventListener('click', function() {
        const platform = this.getAttribute('data-platform');
        shareToSocial(platform);
    });
});

// Fermer le menu de partage en cliquant à l'extérieur
document.addEventListener('click', (e) => {
    if (!shareOptions.contains(e.target) && e.target !== shareBtn && !shareBtn.contains(e.target)) {
        shareOptions.classList.remove('active');
    }
});

// Charger une story depuis l'URL au démarrage
window.addEventListener('DOMContentLoaded', async () => {
    await loadEscapades();
    generateGallery();
    generateMicroHistoiresGallery();

    const urlParams = new URLSearchParams(window.location.search);
    const storyId = urlParams.get('story');
    const slideIndex = urlParams.get('slide');
    
    if (storyId && stories[storyId]) {
        currentSlideIndex = slideIndex ? parseInt(slideIndex) : 0;
        openStory(storyId);
        updateSlide();
    }
});