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

// Micro-histoires = même gabarit que les Escapades (visionneuse swipe,
// légende courte par photo), chaque micro-histoire traitée comme une
// série à part avec un résumé condensé — PAS le gabarit article long
// format (micro-histoire.html/micro-histoires-data.js) : ces fichiers
// sont volontairement conservés inutilisés pour un futur blog (demande
// PO du 2026-12-13), le texte long n'est pas réutilisé ici. Résumé écrit
// à partir du texte original (photographie.stephanewagner.com/la-chaise/),
// pas du contenu inventé.
const MICRO_HISTOIRES_SUMMARY = {
    'la-chaise-buissonniere': {
        title: 'La chaise buissonnière',
        date: '5 juin 2026',
        images: [
            'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0163.webp',
            'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0118-uai-1731x973.webp',
            'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0171-uai-1731x973.webp',
            'https://www.photographie.stephanewagner.com/wp-content/uploads/2024/09/lightroom-0033-uai-1731x973.webp',
        ],
        captions: [
            "Dans une roulotte abandonnée du Vermont, un vieux pupitre d'école mis en scène avec une précision troublante.",
            "Sur le chemin, un cheval tout droit sorti d'une bande dessinée de Lucky Luke.",
            "À l'intérieur, une mascarade silencieuse : un symbole d'apprentissage qu'on dirait oblitéré à dessein.",
            "Je reste scotché à cette mise en scène, à fantasmer sur son avant… et son après.",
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
        const card = document.createElement('div');
        card.className = 'story-card';
        card.setAttribute('data-story', storyId);
        card.innerHTML = `
            <div class="story-card__image" style="background-image: url('${story.images[0]}')"></div>
            <div class="story-card__gradient"></div>
            <span class="story-card__badge py-2 px-3">📅 ${story.date}</span>
            <div class="story-card__content p-8">
                <p class="story-card__meta m-0">Micro-histoires — ${story.images.length} photos</p>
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

// Légende standardisée (2026-12-13) : un seul traitement pour toutes les
// photos de toutes les stories (remplace les 4 variantes historiques —
// bottom/overlay/paysage/par défaut — incohérentes d'une slide à l'autre).
// Voir stories.css pour le style de .story-caption.
function renderStorySlide(image, caption, title = '', index = 0) {
    return `
        <div class="story-slide">
            <img src="${image}" alt="${title} - Photo ${index + 1}">
            ${caption ? `<div class="story-caption pt-13 px-6 pb-6">${caption}</div>` : ''}
        </div>
    `;
}

// Ouvrir une story
function openStory(storyId) {
    currentStory = stories[storyId];

    // Générer les slides
    storySlides.innerHTML = '';
    currentStory.images.forEach((image, index) => {
        const caption = currentStory.captions && currentStory.captions[index] ? currentStory.captions[index] : '';
        storySlides.innerHTML += renderStorySlide(image, caption, currentStory.title, index);
    });

    // Générer les barres de progression
    storyProgress.innerHTML = '';
    currentStory.images.forEach(() => {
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