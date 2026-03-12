// Image Gallery Data
const galleryData = [
    {
        id: 1,
        src: 'https://picsum.photos/id/10/800/600',
        title: 'Serene Forest',
        category: 'nature'
    },
    {
        id: 2,
        src: 'https://picsum.photos/id/15/800/600',
        title: 'Waterfall Paradise',
        category: 'nature'
    },
    {
        id: 3,
        src: 'https://picsum.photos/id/28/800/600',
        title: 'Mountain Lake',
        category: 'nature'
    },
    {
        id: 4,
        src: 'https://picsum.photos/id/48/800/600',
        title: 'Modern Building',
        category: 'architecture'
    },
    {
        id: 5,
        src: 'https://picsum.photos/id/58/800/600',
        title: 'Lighthouse',
        category: 'architecture'
    },
    {
        id: 6,
        src: 'https://picsum.photos/id/96/800/600',
        title: 'Urban Skyline',
        category: 'architecture'
    },
    {
        id: 7,
        src: 'https://picsum.photos/id/1015/800/600',
        title: 'Mountain Adventure',
        category: 'travel'
    },
    {
        id: 8,
        src: 'https://picsum.photos/id/1016/800/600',
        title: 'Canyon Explorer',
        category: 'travel'
    },
    {
        id: 9,
        src: 'https://picsum.photos/id/1035/800/600',
        title: 'Beach Paradise',
        category: 'travel'
    },
    {
        id: 10,
        src: 'https://picsum.photos/id/1080/800/600',
        title: 'Gourmet Dish',
        category: 'food'
    },
    {
        id: 11,
        src: 'https://picsum.photos/id/1060/800/600',
        title: 'Fresh Fruits',
        category: 'food'
    },
    {
        id: 12,
        src: 'https://picsum.photos/id/1076/800/600',
        title: 'Healthy Bowl',
        category: 'food'
    }
];

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const currentIndexEl = document.getElementById('currentIndex');
const totalImagesEl = document.getElementById('totalImages');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightboxClose = document.getElementById('lightboxClose');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// State
let currentFilter = 'all';
let filteredImages = [...galleryData];
let currentImageIndex = 0;

// Initialize Gallery
function initGallery() {
    renderGallery(filteredImages);
    setupEventListeners();
}

// Render Gallery
function renderGallery(images) {
    galleryGrid.innerHTML = '';
    
    if (images.length === 0) {
        galleryGrid.innerHTML = '<p class="no-images">No images found for this category.</p>';
        return;
    }

    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.style.animationDelay = `${index * 0.1}s`;
        
        item.innerHTML = `
            <img src="${image.src}" alt="${image.title}" loading="lazy">
            <span class="category-badge">${image.category}</span>
            <div class="gallery-item-overlay">
                <h3>${image.title}</h3>
                <span>${image.category}</span>
            </div>
        `;
        
        item.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(item);
    });
}

// Filter Images
function filterImages(category) {
    currentFilter = category;
    
    if (category === 'all') {
        filteredImages = [...galleryData];
    } else {
        filteredImages = galleryData.filter(image => image.category === category);
    }
    
    renderGallery(filteredImages);
}

// Lightbox Functions
function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxContent() {
    const image = filteredImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
    currentIndexEl.textContent = currentImageIndex + 1;
    totalImagesEl.textContent = filteredImages.length;
}

function navigatePrev() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightboxContent();
}

function navigateNext() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateLightboxContent();
}

// Event Listeners
function setupEventListeners() {
    // Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterImages(btn.dataset.filter);
        });
    });

    // Lightbox Controls
    lightboxClose.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', navigatePrev);
    nextBtn.addEventListener('click', navigateNext);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                navigatePrev();
                break;
            case 'ArrowRight':
                navigateNext();
                break;
        }
    });

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                navigateNext();
            } else {
                navigatePrev();
            }
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initGallery);

