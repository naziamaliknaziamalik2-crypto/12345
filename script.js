// ==========================================
// TRANSLATION DICTIONARY (English -> Urdu)
// ==========================================
const translations = {
    "en": {
        "logo": "StreetBites",
        "nav.home": "Home",
        "nav.explore": "Explore",
        "nav.recipes": "Recipes",
        "nav.videos": "Videos",
        "nav.blog": "Blog",
        "nav.testimonials": "Reviews",
        "nav.contact": "Contact",
        "nav.order": "<i class='fa-solid fa-motorcycle'></i> Order Now",
        "hero.title": "Taste the <span class='gradient-text'>World's Streets</span>",
        "hero.tagline": "Your ultimate AI-powered guide to global street food culture, recipes, and hidden gems. From Karachi to the world.",
        "hero.btn.explore": "Start Exploring <i class='fa-solid fa-compass'></i>",
        "hero.btn.recipes": "Get Recipes <i class='fa-solid fa-book-open'></i>",
        "explore.title": "Global <span class='gradient-text'>Food Map</span>",
        "explore.desc": "Interactive AI-powered recommendations based on your location and tastes.",
        "explore.ai.title": "<i class='fa-solid fa-wand-magic-sparkles'></i> AI Picks For You",
        "recipes.title": "AI-Generated <span class='gradient-text'>Recipes</span>",
        "recipes.desc": "Authentic step-by-step street food recipes customized by AI.",
        "videos.title": "Street Food <span class='gradient-text'>In Action</span>",
        "videos.desc": "Watch mesmerizing street food preparation from master chefs worldwide.",
        "blog.title": "Culture & <span class='gradient-text'>Trends</span>",
        "blog.desc": "AI-generated insights into global street food culture.",
        "reviews.title": "Foodie <span class='gradient-text'>Testimonials</span>",
        "reviews.desc": "AI-summarized highlights from our global community.",
        "contact.title": "Get in <span class='gradient-text'>Touch</span>",
        "contact.desc": "Reach out for business inquiries, collaborations, or feedback.",
        "contact.form.name": "Full Name",
        "contact.form.email": "Email Address",
        "contact.form.msg": "Your Message",
        "contact.form.btn": "Send Message <i class='fa-solid fa-paper-plane'></i>"
    },
    "ur": {
        "logo": "اسٹریٹ بائٹس",
        "nav.home": "ہوم",
        "nav.explore": "تلاش کریں",
        "nav.recipes": "ترکیبیں",
        "nav.videos": "ویڈیوز",
        "nav.blog": "بلاگ",
        "nav.testimonials": "جائزے",
        "nav.contact": "رابطہ",
        "nav.order": "<i class='fa-solid fa-motorcycle'></i> آرڈر کریں",
        "hero.title": "دنیا کی <span class='gradient-text'>سڑکوں کا ذائقہ</span>",
        "hero.tagline": "عالمی اسٹریٹ فوڈ، ترکیبوں اور چھپے ہوئے ذائقوں کے لیے آپ کا حتمی AI سے چلنے والا گائیڈ۔ کراچی سے دنیا تک۔",
        "hero.btn.explore": "آغاز کریں <i class='fa-solid fa-compass'></i>",
        "hero.btn.recipes": "ترکیبیں دیکھیں <i class='fa-solid fa-book-open'></i>",
        "explore.title": "عالمی <span class='gradient-text'>فوڈ میپ</span>",
        "explore.desc": "آپ کے مقام اور پسند کی بنیاد پر AI کی تجاویز۔",
        "explore.ai.title": "<i class='fa-solid fa-wand-magic-sparkles'></i> آپ کے لیے AI کا انتخاب",
        "recipes.title": "AI سے تیار کردہ <span class='gradient-text'>ترکیبیں</span>",
        "recipes.desc": "AI کے ذریعے تیار کردہ مستند اسٹریٹ فوڈ کی ترکیبیں۔",
        "videos.title": "اسٹریٹ فوڈ <span class='gradient-text'>ویڈیوز</span>",
        "videos.desc": "دنیا بھر کے ماسٹر شیفس سے اسٹریٹ فوڈ کی تیاری دیکھیں۔",
        "blog.title": "ثقافت اور <span class='gradient-text'>رجحانات</span>",
        "blog.desc": "اسٹریٹ فوڈ کلچر کے بارے میں AI سے تیار کردہ بصیرت۔",
        "reviews.title": "فوڈی <span class='gradient-text'>جائزے</span>",
        "reviews.desc": "ہماری عالمی کمیونٹی کی جھلکیاں۔",
        "contact.title": "ہم سے <span class='gradient-text'>رابطہ کریں</span>",
        "contact.desc": "کاروباری پوچھ گچھ، تعاون یا تاثرات کے لیے رابطہ کریں۔",
        "contact.form.name": "پورا نام",
        "contact.form.email": "ای میل ایڈریس",
        "contact.form.msg": "آپ کا پیغام",
        "contact.form.btn": "پیغام بھیجیں <i class='fa-solid fa-paper-plane'></i>"
    }
};

let currentLang = 'en';

// ==========================================
// DOM ELEMENTS & INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initStickyNav();
    initScrollAnimations();
    initLanguageToggle();
    initModals();
    initRecipeFilters();
    initMobileMenu();
    initMapPins();
    initContactForm();
});

// ==========================================
// STICKY NAVIGATION
// ==========================================
function initStickyNav() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        // Toggle mobile menu visibility (simple implementation for now)
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(15, 23, 42, 0.95)';
        navLinks.style.padding = '20px';
    });
}

function initMobileMenu() {
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(window.innerWidth <= 900) {
                document.querySelector('.nav-links').style.display = 'none';
            }
        });
    });
    
    window.addEventListener('resize', () => {
        if(window.innerWidth > 900) {
            document.querySelector('.nav-links').style.display = 'flex';
            document.querySelector('.nav-links').style.position = 'static';
            document.querySelector('.nav-links').style.flexDirection = 'row';
            document.querySelector('.nav-links').style.background = 'transparent';
            document.querySelector('.nav-links').style.padding = '0';
        } else {
            document.querySelector('.nav-links').style.display = 'none';
        }
    });
}

// ==========================================
// SCROLL ANIMATIONS (Intersection Observer)
// ==========================================
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in, .slide-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// ==========================================
// LANGUAGE TOGGLE
// ==========================================
function initLanguageToggle() {
    const langBtn = document.getElementById('lang-toggle');
    
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ur' : 'en';
        document.body.className = `lang-${currentLang}`;
        document.body.dir = currentLang === 'ur' ? 'rtl' : 'ltr';
        updateTranslations();
        
        // Add a flashy effect to button to indicate change
        langBtn.style.animation = 'none';
        setTimeout(() => langBtn.style.animation = 'multiColorGlow 0.5s', 10);
    });
}

function updateTranslations() {
    const elements = document.querySelectorAll('[data-td]');
    elements.forEach(el => {
        const key = el.getAttribute('data-td');
        if (translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key]; // Using innerHTML to support span elements inside text
        }
    });
}

// ==========================================
// MAP PINS INTERACTIONS
// ==========================================
function initMapPins() {
    const pins = document.querySelectorAll('.map-pin');
    const popup = document.getElementById('map-popup');
    const popupCity = document.getElementById('popup-city');
    const popupFood = document.getElementById('popup-food');
    const popupRating = document.getElementById('popup-rating');
    const mapContainer = document.querySelector('.world-map');
    
    pins.forEach(pin => {
        pin.addEventListener('mouseenter', (e) => {
            const city = pin.getAttribute('data-city');
            const food = pin.getAttribute('data-food');
            const rating = pin.getAttribute('data-rating');
            
            popupCity.textContent = city;
            popupFood.textContent = food;
            popupRating.textContent = rating;
            
            // Position popup above pin
            const pinRect = pin.getBoundingClientRect();
            const mapRect = mapContainer.getBoundingClientRect();
            
            const top = pinRect.top - mapRect.top;
            const left = pinRect.left - mapRect.left + (pinRect.width / 2);
            
            popup.style.top = `${top}px`;
            popup.style.left = `${left}px`;
            popup.classList.remove('hidden');
            popup.style.opacity = '1';
        });
        
        pin.addEventListener('mouseleave', () => {
            popup.classList.add('hidden');
            popup.style.opacity = '0';
        });
    });
}

// ==========================================
// MODALS (Order & Recipes)
// ==========================================
function initModals() {
    // Order Modal
    const orderBtn = document.getElementById('order-btn');
    const orderModal = document.getElementById('order-modal');
    
    if(orderBtn) {
        orderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            orderModal.style.display = 'flex';
        });
    }

    // Close buttons
    const closeBtns = document.querySelectorAll('.close-modal');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').style.display = 'none';
        });
    });

    // Click outside to close
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

// Simulated Order AI
window.simulateOrder = function(foodName) {
    const simContainer = document.getElementById('order-sim');
    simContainer.innerHTML = `
        <div class="processing-animation" style="text-align:center; padding: 20px;">
            <i class="fa-solid fa-spinner fa-spin fa-3x" style="color: var(--primary);"></i>
            <p style="margin-top: 15px;">AI is preparing your order for <strong>${foodName}</strong>...</p>
        </div>
    `;
    
    setTimeout(() => {
        simContainer.innerHTML = `
            <div style="text-align:center; padding: 20px;">
                <i class="fa-solid fa-circle-check fa-4x" style="color: var(--accent); margin-bottom: 15px;"></i>
                <h3 style="margin-bottom: 10px;">Order Placed Successfully!</h3>
                <p>Your <strong>${foodName}</strong> will be prepared authentically.</p>
                <div style="margin-top: 20px; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 8px;">
                    <p><i class="fa-solid fa-clock"></i> Estimated Delivery: 35 mins</p>
                    <p><i class="fa-solid fa-motorcycle"></i> Driver: AI Agent Alpha</p>
                </div>
                <button class="special-btn primary-btn" style="margin-top: 20px;" onclick="document.getElementById('order-modal').style.display='none'">Awesome!</button>
            </div>
        `;
    }, 2000);
}

// Recipe Details Modal AI generation simulation
const recipesData = {
    'samosa-chaat': {
        title: 'Karachi Style Samosa Chaat',
        img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        content: `
            <p class="ai-badge"><i class="fa-solid fa-robot"></i> AI Optimized Recipe</p>
            <p style="margin-bottom: 20px;">The quintessential street food of Pakistan, loaded with complex flavors—sweet, spicy, tangy, and crunchy.</p>
            <h4>Ingredients</h4>
            <ul style="margin: 10px 0 20px 20px; line-height: 1.8;">
                <li>2 crispy potato and pea samosas</li>
                <li>1 cup Cholay (spicy chickpea curry)</li>
                <li>1/4 cup whisked sweetened yogurt</li>
                <li>2 tbsp Tamarind (Imli) Chutney</li>
                <li>2 tbsp Green Mint/Coriander Chutney</li>
                <li>1/4 cup chopped red onions and tomatoes</li>
                <li>Pinch of Chaat Masala and roasted cumin powder</li>
                <li>Sev (crispy chickpea noodles) for garnish</li>
            </ul>
            <h4>AI Step-by-Step Instructions</h4>
            <ol style="margin: 10px 0 20px 20px; line-height: 1.8;">
                <li><strong>The Base:</strong> Lightly crush the warm samosas in a wide serving bowl. Do not mash them completely; maintain textured chunks.</li>
                <li><strong>The Heat:</strong> Pour the hot chickpea curry generously over the crushed samosas. Let it absorb the flavors for 30 seconds.</li>
                <li><strong>The Balance:</strong> Drizzle the whisked yogurt generously to balance the heat.</li>
                <li><strong>The Tang:</strong> Pour lines of tamarind chutney and green chutney back and forth.</li>
                <li><strong>The Final Touch:</strong> Top with fresh onions, tomatoes, a generous dust of chaat masala, and a handful of crispy sev. Serve immediately!</li>
            </ol>
        `
    },
    'arepas': {
        title: 'Authentic Colombian Stuffed Arepas',
        img: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        content: `
            <p class="ai-badge"><i class="fa-solid fa-robot"></i> AI Optimized Recipe</p>
            <p style="margin-bottom: 20px;">A daily staple in Colombia, these golden cornmeal pockets are crispy outside and fluffy inside.</p>
            <h4>AI Tips for the perfect dough</h4>
            <p>Always use warm water to hydrate the precooked cornmeal (masarepa). Let it rest for 5 minutes before forming patties to ensure maximum hydration and crack-free edges.</p>
        `
    },
    'falafel': {
        title: 'Classic Egyptian Falafel (Ta\'ameya)',
        img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        content: `
            <p class="ai-badge"><i class="fa-solid fa-robot"></i> AI Optimized Recipe</p>
            <p style="margin-bottom: 20px;">Unlike Middle Eastern falafel made from chickpeas, authentic Egyptian Ta'ameya uses fava beans for a lighter, greener, and fluffier texture.</p>
            <h4>AI Secret Technique</h4>
            <p>Do not use canned beans! Soak dried peeled fava beans overnight. Blend them raw with lots of fresh parsley, cilantro, leeks, and coriander seeds. Add a pinch of baking soda right before frying for the ultimate fluffy interior.</p>
        `
    }
};

window.openRecipeModal = function(recipeId) {
    const modal = document.getElementById('recipe-modal');
    const detailsContainer = document.getElementById('recipe-details');
    const recipe = recipesData[recipeId];
    
    if(recipe) {
        detailsContainer.innerHTML = `
            <h2 style="margin-bottom: 15px; font-family: var(--font-heading);">${recipe.title}</h2>
            <img src="${recipe.img}" alt="${recipe.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
            ${recipe.content}
        `;
        modal.style.display = 'flex';
    }
}

// ==========================================
// RECIPE FILTERING
// ==========================================
function initRecipeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            recipeCards.forEach(card => {
                // Initial hide
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        // Re-animate
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
}

// ==========================================
// CONTACT FORM
// ==========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            
            // Simulate API Call
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
                btn.style.background = 'var(--accent)';
                form.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
}
