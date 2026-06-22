// Initialize Lucide Icons
lucide.createIcons();

/* ==========================================================================
   ADAPTIVE CUSTOM CURSOR WITH TEXT
   ========================================================================== */
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');
const cursorText = document.querySelector('.cursor-text');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth transition
    const animateCursor = () => {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover settings based on action
    const hoverActions = [
        { selector: '.journal-page-card', text: 'VOIR' },
        { selector: 'a, button:not(.btn-submit), .nav-link', text: 'ALLER' },
        { selector: 'input, textarea', text: 'ÉCRIRE' },
        { selector: '.btn-submit', text: 'ENVOYER' },
        { selector: '.close-drawer-btn', text: 'FERMER' }
    ];

    hoverActions.forEach(action => {
        document.querySelectorAll(action.selector).forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
                if (cursorText) {
                    cursorText.textContent = action.text;
                }
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
                if (cursorText) {
                    cursorText.textContent = '';
                }
            });
        });
    });
}

/* ==========================================================================
   INTERACTIVE EDITORIAL JOURNAL DRAWERS
   ========================================================================== */
const journalCards = document.querySelectorAll('.journal-page-card');
const closeDrawerBtns = document.querySelectorAll('.close-drawer-btn');
const drawers = document.querySelectorAll('.journal-drawer');

journalCards.forEach(card => {
    card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-project');
        const targetDrawer = document.getElementById(`drawer-${projectId}`);
        if (targetDrawer) {
            targetDrawer.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock main scroll
            
            // GSAP slide in animation for the gallery images inside
            const galleryItems = targetDrawer.querySelectorAll('.gallery-item');
            gsap.fromTo(galleryItems, 
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power2.out', delay: 0.3 }
            );
        }
    });
});

const closeAllDrawers = () => {
    drawers.forEach(drawer => drawer.classList.remove('active'));
    document.body.style.overflow = ''; // Unlock main scroll
};

closeDrawerBtns.forEach(btn => {
    btn.addEventListener('click', closeAllDrawers);
});

// Close drawer on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllDrawers();
    }
});

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}

// Navbar scrolled styling
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ==========================================================================
   TYPING TEXT ANIMATION
   ========================================================================== */
const typingElement = document.querySelector('.typing-text');
const roles = [
    "Développeur FullStack",
    "Marketeur Digital",
    "Concepteur Graphique",
    "Community Manager",
    "Directeur Artistique"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

const typeEffect = () => {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2500; // hold
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
};

if (typingElement) {
    setTimeout(typeEffect, 1000);
}

/* ==========================================================================
   THREE.JS - 3D CONSTELLATIONS BACKGROUND
   ========================================================================== */
const container = document.getElementById('canvas-container');
if (container) {
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    
    // Constellation Group
    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);
    
    // Generate Stars coordinates
    const starCount = 200;
    const coords = [];
    
    for (let i = 0; i < starCount; i++) {
        // Random positions inside a sphere
        const r = 3 + Math.random() * 6;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        
        coords.push(new THREE.Vector3(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
        ));
    }
    
    // 1. Stars representation (Points)
    const starGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    
    coords.forEach((coord, i) => {
        positions[i * 3] = coord.x;
        positions[i * 3 + 1] = coord.y;
        positions[i * 3 + 2] = coord.z;
    });
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Circular star texture
    const createStarTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
        return new THREE.CanvasTexture(canvas);
    };
    
    const starMaterial = new THREE.PointsMaterial({
        size: 0.08,
        transparent: true,
        opacity: 0.8,
        map: createStarTexture(),
        depthWrite: false
    });
    
    const starPoints = new THREE.Points(starGeometry, starMaterial);
    constellationGroup.add(starPoints);
    
    // 2. Lines representation (Constellations)
    const lineCoords = [];
    const maxDistance = 1.6;
    
    // Double loop to connect close stars
    for (let i = 0; i < starCount; i++) {
        for (let j = i + 1; j < starCount; j++) {
            const dist = coords[i].distanceTo(coords[j]);
            if (dist < maxDistance) {
                lineCoords.push(coords[i].x, coords[i].y, coords[i].z);
                lineCoords.push(coords[j].x, coords[j].y, coords[j].z);
            }
        }
    }
    
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineCoords), 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.08,
        linewidth: 1
    });
    
    const constellationLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    constellationGroup.add(constellationLines);
    
    // Interaction coordinates
    let targetX = 0, targetY = 0;
    document.addEventListener('mousemove', (e) => {
        targetX = (e.clientX - window.innerWidth / 2) * 0.0008;
        targetY = (e.clientY - window.innerHeight / 2) * 0.0008;
    });
    
    // Render loop
    const clock = new THREE.Clock();
    const tick = () => {
        const elapsedTime = clock.getElapsedTime();
        
        // Auto slow rotation
        constellationGroup.rotation.y = elapsedTime * 0.015;
        constellationGroup.rotation.x = elapsedTime * 0.007;
        
        // Gentle follow
        constellationGroup.position.x += (targetX - constellationGroup.position.x) * 0.05;
        constellationGroup.position.y += (-targetY - constellationGroup.position.y) * 0.05;
        
        renderer.render(scene, camera);
        requestAnimationFrame(tick);
    };
    tick();
    
    // Window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
}

/* ==========================================================================
   3D TILT EFFECT FOR EDITORIAL CARDS
   ========================================================================== */
const tiltElements = document.querySelectorAll('.tilt-element');
tiltElements.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * 8; // gentle editorial 8deg tilt
        const rotateY = -((x - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
});

/* ==========================================================================
   GSAP EDITORIAL SCROLL ANIMATIONS
   ========================================================================== */
// Hero transitions (no scrollTrigger involved, safe to run immediately)
gsap.from('.hero-tag', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 0.2 });
gsap.from('.hero-title', { opacity: 0, y: 40, duration: 1.4, ease: 'power4.out', delay: 0.4 });
gsap.from('.hero-subtitle', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 0.8 });
gsap.from('.hero-description', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 1.0 });
gsap.from('.hero-actions', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 1.2 });
gsap.from('.scroll-indicator', { opacity: 0, duration: 1, delay: 1.6 });

// Everything below reveals content as it enters the viewport. GSAP's
// ScrollTrigger computes pixel-based trigger positions up front and caches
// them; with this many large portfolio images shifting layout as they load,
// those cached positions go stale and sections (e.g. the journal cards) can
// get stuck permanently invisible. IntersectionObserver has no such cache —
// the browser re-evaluates each element's actual on-screen position live, so
// reveals are correct no matter when images finish loading or how layout
// shifts. A card is also made visible immediately as a fallback if, for any
// reason, the browser doesn't support IntersectionObserver.

const revealGroup = (container, items, { y = 40, stagger = 0, duration = 1.1 } = {}) => {
    if (!container || !items.length) return;

    if (!('IntersectionObserver' in window)) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
    }

    gsap.set(items, { opacity: 0, y });

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.to(items, {
                    opacity: 1,
                    y: 0,
                    duration,
                    stagger,
                    ease: 'power3.out',
                    overwrite: true
                });
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

    observer.observe(container);
};

// Section titles (each title reveals itself independently)
document.querySelectorAll('.section-title').forEach(title => {
    revealGroup(title, [title], { y: 30 });
});

// Profile card + editorial bio + education
if (document.querySelector('.about-grid')) {
    const aboutGrid = document.querySelector('.about-grid');
    revealGroup(aboutGrid, document.querySelectorAll('.about-card, .bio-card'), { y: 40, stagger: 0.1 });
}
if (document.querySelector('.education-card')) {
    const eduCard = document.querySelector('.education-card');
    revealGroup(eduCard, [eduCard], { y: 40 });
}

// Skills progress bars
const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
    if ('IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.skill-fill').forEach(fill => {
                        const targetWidth = fill.style.width;
                        fill.style.width = '0%';
                        setTimeout(() => {
                            fill.style.transition = 'width 1.8s cubic-bezier(0.16, 1, 0.3, 1)';
                            fill.style.width = targetWidth;
                        }, 50);
                    });
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        skillsObserver.observe(skillsSection);
    }
}

// Service cards
const servicesGrid = document.querySelector('.services-grid');
if (servicesGrid) {
    revealGroup(servicesGrid, document.querySelectorAll('.service-card'), { y: 40, stagger: 0.1 });
}

// Timeline items (revealed individually as each one comes into view)
document.querySelectorAll('.timeline-item').forEach(item => {
    revealGroup(item, [item], { y: 40 });
});

// Journal / project cards — the "dossiers" must be visible as soon as the
// journal section is in view, not only on click.
const journalGrid = document.querySelector('.journal-grid');
if (journalGrid) {
    revealGroup(journalGrid, document.querySelectorAll('.journal-page-card'), { y: 50, stagger: 0.12 });
}

// Tarifs card
const tarifsWrapper = document.querySelector('.tarifs-wrapper');
if (tarifsWrapper) {
    revealGroup(tarifsWrapper, [tarifsWrapper], { y: 50 });
}

// Contact section
const contactGrid = document.querySelector('.contact-grid');
if (contactGrid) {
    revealGroup(
        contactGrid,
        document.querySelectorAll('.contact-info-panel, .contact-form-panel'),
        { y: 30, stagger: 0.1, duration: 1 }
    );
}

/* ==========================================================================
   CONTACT FORM SUBMISSION LOGIC
   ========================================================================== */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.btn-submit');
        const submitBtnText = submitBtn.querySelector('span');
        
        submitBtnText.textContent = "Transmission en cours...";
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtnText.textContent = "Message Envoyé";
            submitBtn.style.backgroundColor = "#262626";
            submitBtn.style.color = "#ffffff";
            submitBtn.querySelector('i').setAttribute('data-lucide', 'check');
            lucide.createIcons();
            
            contactForm.reset();
            
            setTimeout(() => {
                submitBtnText.textContent = "Envoyer la demande";
                submitBtn.style.backgroundColor = "";
                submitBtn.style.color = "";
                submitBtn.querySelector('i').setAttribute('data-lucide', 'arrow-up-right');
                lucide.createIcons();
                submitBtn.disabled = false;
            }, 3000);
        }, 1500);
    });
}
