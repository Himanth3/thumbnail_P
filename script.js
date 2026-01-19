/* Portfolio Data */
// Images are assumed to be in assets/works/ based on categorization logic
const portfolioItems = [
    {
        src: 'assets/works/18 Vs 28.jpg',
        category: 'youtube',
        title: 'Age Transformation',
        desc: 'YouTube Thumbnail'
    },
    {
        src: 'assets/works/JOB VS NO JOB.jpg',
        category: 'youtube',
        title: 'Career Comparison',
        desc: 'YouTube Thumbnail'
    },
    {
        src: 'assets/works/c++.jpg',
        category: 'youtube',
        title: 'Programming Tutorial',
        desc: 'YouTube Thumbnail'
    },
    {
        src: 'assets/works/vibe coding.jpg',
        category: 'youtube',
        title: 'Vibe Coding',
        desc: 'YouTube Thumbnail'
    },
    {
        src: 'assets/works/vacna.jpg',
        category: 'youtube',
        title: 'Stranger Things',
        desc: 'YouTube Thumbnail'
    },
    {
        src: 'assets/works/tony doomsday.jpg',
        category: 'youtube',
        title: 'Marvel Theory',
        desc: 'YouTube Thumbnail'
    },
    {
        src: 'assets/works/Captain America.jpg',
        category: 'instagram',
        title: 'Captain America',
        desc: 'Social Media Art'
    },
    {
        src: 'assets/works/new batman.jpg',
        category: 'instagram',
        title: 'Batman Reboot',
        desc: 'Social Media Art'
    },
    {
        src: 'assets/works/spider man.jpg',
        category: 'instagram',
        title: 'Spider-Man',
        desc: 'Social Media Art'
    },
    {
        src: 'assets/works/dark AI.jpg',
        category: 'instagram',
        title: 'Dark AI Concept',
        desc: 'Social Media Art'
    },
    {
        src: 'assets/works/badham ad.jpg',
        category: 'ads',
        title: 'Product Advertisement',
        desc: 'Ad Poster'
    },
    {
        src: 'assets/works/Gym.jpg',
        category: 'ads',
        title: 'Fitness Promotion',
        desc: 'Ad Poster'
    }
];

// DOM Element Selection
const galleryContainer = document.getElementById('gallery');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const mobileMenu = document.querySelector('.mobile-menu');
const hamburger = document.querySelector('.hamburger');
const closeMenu = document.querySelector('.close-menu');
const navLinks = document.querySelectorAll('.mobile-menu a');

// Initialize Gallery
function loadGallery(filter = 'all') {
    galleryContainer.innerHTML = '';
    
    const filteredItems = filter === 'all' 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === filter);

    filteredItems.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('gallery-item');
        // Provide category for potential future hook
        div.setAttribute('data-category', item.category);

        div.innerHTML = `
            <img src="${item.src}" alt="${item.title}" loading="lazy">
            <div class="overlay">
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
            </div>
        `;
        
        // Add click event for lightbox
        div.addEventListener('click', () => {
            openLightbox(item.src, item.title);
        });

        galleryContainer.appendChild(div);
    });
}

// Filter Logic
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterButtons.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        loadGallery(filter);
    });
});

// Lightbox Logic
function openLightbox(src, caption) {
    lightbox.style.display = 'flex';
    lightboxImg.src = src;
    // Optional caption handling if needed
}

lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// Mobile Menu
hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Intersection Observer for Scroll Animations
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Apply initial styles for animation
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 1s ease-out';
    observer.observe(section);
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
});
