/* ===== Navbar Scroll Effect ===== */

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header-wrapper');
    const hamburger = document.getElementById('hamburger');

    // Langue de la page, lue dans <html lang="...">
    const pageLang = ['fr', 'en', 'ar'].includes(document.documentElement.lang) ? document.documentElement.lang : 'fr';
    const siteRoot = pageLang === 'fr' ? '' : '../';
    const menuLabels = {
        fr: { close: 'Fermer le menu', home: 'Accueil', about: 'À propos', prices: 'Tarifs', contact: 'Contact', menu: 'Menu' },
        en: { close: 'Close menu', home: 'Home', about: 'About', prices: 'Pricing', contact: 'Contact', menu: 'Menu' },
        ar: { close: 'إغلاق القائمة', home: 'الرئيسية', about: 'من نحن', prices: 'الأسعار', contact: 'اتصل بنا', menu: 'القائمة' }
    }[pageLang];

    // Check if mobile
    const isMobile = window.innerWidth <= 820;
    
    /* ===== Mobile Hamburger Menu ===== */
    if (hamburger) {
        // Create mobile menu element
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.innerHTML = `
            <button class="mobile-menu-close" aria-label="${menuLabels.close}"></button>
            <div class="mobile-menu-content">
                <nav class="mobile-menu-nav">
                    <ul>
                        <li><a href="index.html">${menuLabels.home}</a></li>
                        <li><a href="about.html">${menuLabels.about}</a></li>
                        <li><a href="pricing.html">${menuLabels.prices}</a></li>
                        <li><a href="contact.html">${menuLabels.contact}</a></li>
                    </ul>
                </nav>
                <a href="menu.html" class="menu-btn">${menuLabels.menu}</a>
                <div class="mobile-menu-lang">
                    <a href="${siteRoot}index.html">FR</a>
                    <a href="${siteRoot}en/index.html">EN</a>
                    <a href="${siteRoot}ar/index.html">AR</a>
                </div>
            </div>
        `;
        document.body.appendChild(mobileMenu);
        
        const menuClose = mobileMenu.querySelector('.mobile-menu-close');
        
        // Toggle menu function
        const toggleMenu = function() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        };
        
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            toggleMenu();
        });
        
        // Close button
        if (menuClose) {
            menuClose.addEventListener('click', function() {
                toggleMenu();
            });
        }
        
        // Close menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    }

    /* ===== Header Scroll Effect - Different behavior for mobile vs desktop ===== */
    let lastScrollTop = 0;
    const scrollTolerance = 5;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (header) {
            // On mobile (820px and below), header stays FIXED and visible at all times
            if (window.innerWidth <= 820) {
                // Mobile: header always visible - just add scrolled class for background
                if (scrollTop > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                // Keep header always visible - no translateY on mobile
                header.style.transform = 'translateY(0)';
                return;
            }
            
            // Desktop: smart hide/show behavior
            // Add scrolled class when scrolling down
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
                header.style.transform = 'translateY(0)';
                return;
            }
            
            // Smart hide/show behavior with tolerance
            if (Math.abs(scrollTop - lastScrollTop) > scrollTolerance) {
                if (scrollTop > lastScrollTop) {
                    // Scrolling down - hide header
                    header.style.transform = 'translateY(-100%)';
                } else {
                    // Scrolling up - show header directly at top
                    header.style.transform = 'translateY(0)';
                }
                lastScrollTop = scrollTop;
            }
        }
    });
    
    // Ensure header is visible on initial load
    if (header) {
        header.style.transform = 'translateY(0)';
        header.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), background 0.3s ease';
    }
    
    /* ===== Smooth Scroll for Navigation Links ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    /* ===== Form Submission Handling ===== */
    // Le formulaire prépare un e-mail adressé au Loft : le visiteur n'a plus qu'à appuyer sur « Envoyer ».
    const LOFT_EMAIL = 'loftworklounge@gmail.com';
    const formTexts = {
        fr: {
            notice: 'Votre application e-mail va s\'ouvrir avec le message prêt. Appuyez sur « Envoyer » pour nous le transmettre.\n\nSi rien ne s\'ouvre, écrivez-nous à ' + LOFT_EMAIL,
            newsletterSubject: 'Inscription à la newsletter',
            newsletterBody: 'Bonjour, je souhaite recevoir votre newsletter à cette adresse : '
        },
        en: {
            notice: 'Your email app will open with the message ready. Press "Send" to deliver it to us.\n\nIf nothing opens, write to us at ' + LOFT_EMAIL,
            newsletterSubject: 'Newsletter subscription',
            newsletterBody: 'Hello, I would like to receive your newsletter at this address: '
        },
        ar: {
            notice: 'سيفتح تطبيق البريد الإلكتروني والرسالة جاهزة. اضغط على «إرسال» لتصل إلينا.\n\nإذا لم يفتح شيء، راسلنا على ' + LOFT_EMAIL,
            newsletterSubject: 'الاشتراك في النشرة الإخبارية',
            newsletterBody: 'مرحباً، أرغب في استلام نشرتكم الإخبارية على هذا العنوان: '
        }
    }[pageLang];

    const forms = document.querySelectorAll('.contact-form, .newsletter-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            let subject, body;
            if (this.classList.contains('newsletter-form')) {
                subject = formTexts.newsletterSubject;
                body = formTexts.newsletterBody + this.querySelector('input[type="email"]').value;
            } else {
                const topic = this.querySelector('#subject');
                subject = topic.options[topic.selectedIndex].text + ' - ' + this.querySelector('#name').value;
                body = this.querySelector('#message').value + '\r\n\r\n' +
                       this.querySelector('#name').value + '\r\n' +
                       this.querySelector('#email').value;
            }

            alert(formTexts.notice);
            window.location.href = 'mailto:' + LOFT_EMAIL +
                '?subject=' + encodeURIComponent(subject) +
                '&body=' + encodeURIComponent(body);
        });
    });
    


    /* ===== FAQ Accordion ===== */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                // Close other answers
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherQuestion = otherItem.querySelector('.faq-question');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherQuestion && otherAnswer) {
                            otherQuestion.classList.remove('active');
                            otherAnswer.classList.remove('active');
                        }
                    }
                });
                
                // Toggle current answer
                question.classList.toggle('active');
                answer.classList.toggle('active');
            });
        }
    });
    
    /* ===== Gallery Lightbox (Simple Version) ===== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                cursor: pointer;
            `;
            
            const img = document.createElement('img');
            img.src = imgSrc;
            img.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                border-radius: 8px;
            `;
            
            lightbox.appendChild(img);
            document.body.appendChild(lightbox);
            
            lightbox.addEventListener('click', function() {
                document.body.removeChild(lightbox);
            });
        });
    });
    
    /* ===== Reservation Form Validation ===== */
    const reservationForm = document.querySelector('.reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const plan = document.getElementById('plan').value;
            const guests = document.getElementById('guests').value;
            const notes = document.getElementById('notes').value;
            
            if (!name || !phone || !email || !date || !time || !plan) {
                alert('Veuillez remplir tous les champs obligatoires');
                return;
            }
            
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Veuillez entrer une adresse email valide');
                return;
            }
            
            // Phone validation (Moroccan format)
            const phoneRegex = /^\+?212?[67][0-9]{8}$/;
            if (!phoneRegex.test(phone)) {
                alert('Veuillez entrer un numéro de téléphone marocain valide');
                return;
            }
            
            // Create reservation object
            const newReservation = {
                id: Date.now().toString(),
                name: name,
                phone: phone,
                email: email,
                date: date,
                time: time,
                plan: getPlanLabel(plan),
                guests: parseInt(guests),
                notes: notes,
                status: 'pending',
                createdAt: new Date().toISOString()
            };
            
            // Save to localStorage for POS system
            saveReservationToLocalStorage(newReservation);
            
            // If all validations pass
            alert('Réservation réussie!');
            this.reset();
        });
    }
    
    /* ===== Save reservation to localStorage ===== */
    function saveReservationToLocalStorage(reservation) {
        // Get existing POS data or initialize
        let posData = JSON.parse(localStorage.getItem('posData') || '{"sessions":[],"clients":[],"reservations":[],"products":[],"payments":[],"profitHistory":[]}');
        
        // Add reservation to POS data
        posData.reservations.push(reservation);
        
        // Save updated POS data
        localStorage.setItem('posData', JSON.stringify(posData));
        
        // Log for debugging
        console.log('Reservation saved to POS system:', reservation);
    }
    
    /* ===== Get plan label ===== */
    function getPlanLabel(planValue) {
        const planLabels = {
            'half-day-regular': 'Half-Day Regular',
            'half-day-premium': 'Half-Day Premium',
            'full-day-regular': 'Full-Day Regular',
            'full-day-premium': 'Full-Day Premium'
        };
        
        return planLabels[planValue] || planValue;
    }
    
    /* ===== Price Calculation for Reservation ===== */
    const planSelect = document.getElementById('plan');
    const priceDisplay = document.getElementById('price');
    
    if (planSelect && priceDisplay) {
        const planPrices = {
            'half-day-regular': 25,
            'half-day-premium': 35,
            'full-day-regular': 40,
            'full-day-premium': 50
        };
        
        planSelect.addEventListener('change', function() {
            const selectedPlan = this.value;
            if (planPrices[selectedPlan]) {
                priceDisplay.textContent = planPrices[selectedPlan] + ' DH';
            }
        });
    }
    
     /* ===== Language Support ===== */
const translations = {
    fr: {
        // Navbar
        home: 'Accueil',
        prices: 'Tarifs',
        about: 'À propos',
        contact: 'Contact',
        services: 'Services',
        reservation: 'Réservation',
        gallery: 'Galerie',
        
        // Hero Section
        heroTitle: 'Bienvenue au Loft Work Lounge',
        heroSubtitle: 'Un espace de coworking premium dans le cœur de Fès',
        heroButton: 'Découvrir',
        heroButtonPrimary: 'Voir nos tarifs',
        
        // Contact Section
        contactTitle: 'Contactez-Nous',
        contactSubtitle: 'Nous sommes là pour répondre à vos questions et vous aider à démarrer.',
        contactInfo: 'Informations de Contact',
        address: '1 avenue le prince héritier<br>Fès 30010',
        email: 'loftworklounge@gmail.com',
        emailLabel: 'Email',
        status: 'Statut',
        hours: 'Horaires',
        hoursText: 'Ouvert tous les jours · 9h00 à 23h00',
        openNow: 'Ouvert maintenant',
        closedNow: 'Fermé actuellement',
        sendMessage: 'Envoyez-Nous un Message',
        name: 'Nom Complet *',
        emailPlaceholder: 'votre@email.com',
        subject: 'Sujet *',
        message: 'Message *',
        sendButton: 'Envoyer le Message',
        
        // FAQ Section
        faqTitle: 'Questions Fréquentes',
        faq1: 'Comment puis-je contacter le support ?',
        faq1Answer: 'Vous pouvez nous contacter par email à loftworklounge@gmail.com ou via le formulaire ci-dessus.',
        faq2: 'Est-ce que vous offrez des visites guidées ?',
        faq2Answer: 'Oui, nous offrons des visites guidées à votre convenance. Contactez-nous pour réserver un rendez-vous.',
        faq3: 'Peut-on louer l\'espace pour des événements ?',
        faq3Answer: 'Oui, nous louons l\'espace pour des événements comme des conférences, des ateliers et des réunions. Contactez-nous pour plus de détails.',
        
        // CTA Section
        ctaTitle: 'Découvrez Loft Work Lounge',
        ctaText: 'Un espace de coworking moderne, élégant et inspirant, conçu pour les professionnels, entrepreneurs et créateurs à Fès.',
        ctaButton: 'Nous contacter',
        
        // Footer
        quickLinks: 'Liens Rapides',
        contactFooter: 'Contact',
        newsletter: 'Newsletter',
        newsletterText: 'Abonnez-vous pour recevoir nos offres spéciales et actualités.',
        newsletterPlaceholder: 'Votre email',
        subscribeButton: 'S\'abonner',
        copyright: '© 2026 LOFT Work Lounge. Tous droits réservés.',
        
        // Map Section
        locationTitle: 'Notre Localisation',
        locationAddress: '1 avenue le prince héritier, Fès 30010, Maroc',
        
        // About Section
        aboutTitle: 'À Propos de Nous',
        aboutSubtitle: 'Un espace coworking premium dans le cœur de Fès',
        aboutText: 'Le Loft Work Lounge est plus qu\'un simple espace de travail. C\'est un lieu inspirant où les professionnels, les entrepreneurs et les créateurs peuvent se rencontrer, collaborer et développer leurs projets.',
        
        // Prices Section
        pricesTitle: 'Nos Tarifs',
        pricesSubtitle: 'Choisissez le plan qui correspond à vos besoins',
        halfDayRegular: 'Demi-Journee',
        halfDayPremium: 'Complete (de 9h a 23h)',
        fullDayRegular: 'Complete (de 9h a 23h)',
        fullDayPremium: 'Journée Premium',
        monthlyPass: 'Abonnement Mensuel',
        price: 'Price',
        bookNow: 'Voir notre menu',
        
        // Services Section
        servicesTitle: 'Nos Services',
        servicesSubtitle: 'Des services concrets pour votre confort et votre productivité',
        service1: 'Impression disponible',
        service1Text: 'Service d\'impression accessible selon vos besoins.',
        service2: 'Climatisation disponible',
        service2Text: 'Un espace agréable pour travailler dans de bonnes conditions.',
        service3: 'Horaires flexibles',
        service3Text: 'Ouvert 7j/7 de 9h00 à 23h00 pour s’adapter à votre rythme de travail.',
        service4: 'Espace adapté aux groupes ou équipes',
        service4Text: 'Idéal pour les groupes, équipes ou réservations de l\'espace.',
        
        // Gallery Section
        galleryTitle: 'Notre Espace',
        gallerySubtitle: 'Découvrez le Loft Work Lounge',
        
        // Reviews Section
        reviewsTitle: 'Avis Clients',
        reviewsSubtitle: 'Ce que nos clients disent de nous',
        
        // Reservation Section
        reservationTitle: 'Réservation',
        reservationSubtitle: 'Réservez votre place maintenant',
        selectPlan: 'Sélectionnez un plan',
        halfDay: 'Demi-Journée',
        fullDay: 'Journée',
        monthly: 'Mensuel',
        selectDate: 'Sélectionnez une date',
        selectTime: 'Sélectionnez un horaire',
        numberGuests: 'Nombre de personnes',
        additionalNotes: 'Notes supplémentaires',
        total: 'Total',
        dh: ' DH',
        bookButton: 'Réserver',
        
        // POS Section
        posTitle: 'POS System',
        posSubtitle: 'Gérez votre entreprise facilement',
        sessions: 'Sessions',
        clients: 'Clients',
        reservations: 'Réservations',
        products: 'Produits',
        payments: 'Paiements',
        profit: 'Bénéfice',
        login: 'Connexion',
        username: 'Nom d\'utilisateur',
        password: 'Mot de passe',
        submit: 'Envoyer'
    },
    en: {
        // Navbar
        home: 'Home',
        prices: 'Prices',
        about: 'About',
        contact: 'Contact',
        services: 'Services',
        reservation: 'Reservation',
        gallery: 'Gallery',
        
        // Hero Section
        heroTitle: 'Welcome to Loft Work Lounge',
        heroSubtitle: 'A premium coworking space in the heart of Fes',
        heroButton: 'Discover',
        heroButtonPrimary: 'View our prices',
        
        // Contact Section
        contactTitle: 'Contact Us',
        contactSubtitle: 'We are here to answer your questions and help you get started.',
        contactInfo: 'Contact Information',
        address: '1 avenue le prince héritier<br>Fes 30010',
        email: 'loftworklounge@gmail.com',
        emailLabel: 'Email',
        status: 'Status',
        hours: 'Hours',
        hoursText: 'Open every day · 9am to 11pm',
        openNow: 'Open now',
        closedNow: 'Closed now',
        sendMessage: 'Send Us a Message',
        name: 'Full Name *',
        emailPlaceholder: 'your@email.com',
        subject: 'Subject *',
        message: 'Message *',
        sendButton: 'Send Message',
        
        // FAQ Section
        faqTitle: 'Frequently Asked Questions',
        faq1: 'How can I contact support?',
        faq1Answer: 'You can contact us by email at loftworklounge@gmail.com or via the form above.',
        faq2: 'Do you offer guided tours?',
        faq2Answer: 'Yes, we offer guided tours at your convenience. Contact us to schedule an appointment.',
        faq3: 'Can we rent the space for events?',
        faq3Answer: 'Yes, we rent the space for events such as conferences, workshops and meetings. Contact us for more details.',
        
        // CTA Section
        ctaTitle: 'Ready to Start Your Adventure?',
        ctaText: 'Book your place now and enjoy our premium coworking space.',
        ctaButton: 'Book Now',
        
        // Footer
        quickLinks: 'Quick Links',
        contactFooter: 'Contact',
        newsletter: 'Newsletter',
        newsletterText: 'Subscribe to receive our special offers and news.',
        newsletterPlaceholder: 'Your email',
        subscribeButton: 'Subscribe',
        copyright: '© 2026 LOFT Work Lounge. All rights reserved.',
        
        // Map Section
        locationTitle: 'Our Location',
        locationAddress: '1 avenue le prince héritier, Fes 30010, Morocco',
        
        // About Section
        aboutTitle: 'About Us',
        aboutSubtitle: 'A premium coworking space in the heart of Fes',
        aboutText: 'The Loft Work Lounge is more than just a workspace. It\'s an inspiring place where professionals, entrepreneurs and creators can meet, collaborate and develop their projects.',
        
        // Prices Section
        pricesTitle: 'Our Prices',
        pricesSubtitle: 'Choose the plan that suits your needs',
        halfDayRegular: 'Half-Day Regular',
        halfDayPremium: 'Half-Day Premium',
        fullDayRegular: 'Full-Day Regular',
        fullDayPremium: 'Full-Day Premium',
        monthlyPass: 'Monthly Pass',
        price: 'Price',
        bookNow: 'Book Now',
        
        // Services Section
        servicesTitle: 'Our Services',
        servicesSubtitle: 'Quality services to make your work easier',
        service1: 'Workspace',
        service1Text: 'Ergonomic and comfortable workstations',
        service2: 'Meeting Rooms',
        service2Text: 'Equipped meeting rooms for your meetings',
        service3: 'Coffee & Snacks',
        service3Text: 'Free hot drinks and snacks',
        service4: 'High Speed Wifi',
        service4Text: 'A fast and stable internet connection',
        service5: 'Printing & Scanning',
        service5Text: 'Office equipment available',
        service6: 'Events & Workshops',
        service6Text: 'Events and workshops for your professional development',
        
        // Gallery Section
        galleryTitle: 'Our Space',
        gallerySubtitle: 'Discover the Loft Work Lounge',
        
        // Reviews Section
        reviewsTitle: 'Client Reviews',
        reviewsSubtitle: 'What our clients say about us',
        
        // Reservation Section
        reservationTitle: 'Reservation',
        reservationSubtitle: 'Book your place now',
        selectPlan: 'Select a plan',
        halfDay: 'Half-Day',
        fullDay: 'Full-Day',
        monthly: 'Monthly',
        selectDate: 'Select a date',
        selectTime: 'Select a time',
        numberGuests: 'Number of guests',
        additionalNotes: 'Additional notes',
        total: 'Total',
        dh: ' DH',
        bookButton: 'Book',
        
        // POS Section
        posTitle: 'POS System',
        posSubtitle: 'Manage your business easily',
        sessions: 'Sessions',
        clients: 'Clients',
        reservations: 'Reservations',
        products: 'Products',
        payments: 'Payments',
        profit: 'Profit',
        login: 'Login',
        username: 'Username',
        password: 'Password',
        submit: 'Submit'
    },
    ar: {
        // Navbar
        home: 'الرئيسية',
        prices: 'الأسعار',
        about: 'عن нас',
        contact: 'اتصل بنا',
        services: 'الخدمات',
        reservation: 'الحجز',
        gallery: 'الصالة',
        
        // Hero Section
        heroTitle: 'مرحباً بك في لافت وورك لونج',
        heroSubtitle: 'مكان عمل متعاون في قلب فيس',
        heroButton: 'اكتشف',
        heroButtonPrimary: 'شاهد أسعارنا',
        
        // Contact Section
        contactTitle: 'اتصل بنا',
        contactSubtitle: 'نحن هنا لاستجابة لاستفساراتكم ومساعدتكم في البدء.',
        contactInfo: 'معلومات الاتصال',
        address: '1 شارع الأمير المستعد<br>فيس 30010',
        email: 'loftworklounge@gmail.com',
        emailLabel: 'البريد الإلكتروني',
        status: 'الحالة',
        hours: 'الساعات',
        hoursText: 'مفتوح كل يوم · 9ص إلى 11م',
        openNow: 'مفتوح الآن',
        closedNow: 'مغلق الآن',
        sendMessage: 'إرسال رسالة',
        name: 'الاسم الكامل *',
        emailPlaceholder: 'بريدك الإلكتروني',
        subject: 'الموضوع *',
        message: 'الرسالة *',
        sendButton: 'إرسال الرسالة',
        
        // FAQ Section
        faqTitle: 'الأسئلة الشائعة',
        faq1: 'كيف يمكنني الاتصال بالدعم؟',
        faq1Answer: 'يمكنك الاتصال بنا عبر البريد الإلكتروني إلى loftworklounge@gmail.com أو عبر النموذج أعلاه.',
        faq2: 'هل تقدمون جولات دقيقة؟',
        faq2Answer: 'نعم، نقدم جولات دقيقة حسب رغبتكم. اتصل بنا لحجز موعد.',
        faq3: 'هل يمكننا إيجار المكان للفعاليات؟',
        faq3Answer: 'نعم، نؤجر المكان للفعاليات مثل المؤتمرات والورشات الاجتماعات. اتصل بنا لمزيد من التفاصيل.',
        
        // CTA Section
        ctaTitle: 'جاهز لبدء مغامرتك؟',
        ctaText: 'احجز مقعدك الآن واستمتع بمكان عمل متعاون.',
        ctaButton: 'احجز الآن',
        
        // Footer
        quickLinks: 'روابط سريعة',
        contactFooter: 'اتصل بنا',
        newsletter: 'النشرة الإخبارية',
        newsletterText: 'اشترك لاستلام العروض الخاصة والأخبار.',
        newsletterPlaceholder: 'بريدك الإلكتروني',
        subscribeButton: 'اشترك',
        copyright: '© 2026 LOFT Work Lounge. جميع الحقوق محفوظة.',
        
        // Map Section
        locationTitle: 'موقعنا',
        locationAddress: '1 شارع الأمير المستعد، فيس 30010، المغرب',
        
        // About Section
        aboutTitle: 'عن нас',
        aboutSubtitle: 'مكان عمل متعاون في قلب فيس',
        aboutText: 'Loft Work Lounge هو أكثر من مجرد مساحة عمل. إنه مكان ملهم حيث يمكن للمحترفين والرياديين والمبدعين أن يلتقون والتعاون ويتطورون مشاريعهم.',
        
        // Prices Section
        pricesTitle: 'أسعارنا',
        pricesSubtitle: 'اختر الخطة التي تناسب احتياجاتك',
        halfDayRegular: 'نصف يوم عادي',
        halfDayPremium: 'نصف يوم متميز',
        fullDayRegular: 'يوم كامل عادي',
        fullDayPremium: 'يوم كامل متميز',
        monthlyPass: 'عضوية شهرية',
        price: 'السعر',
        bookNow: 'احجز الآن',
        
        // Services Section
        servicesTitle: 'خدماتنا',
        servicesSubtitle: 'خدمات ذات جودة لمساعدتك في عملك',
        service1: 'مساحة العمل',
        service1Text: 'مواضع عمل احترافية ومريحة',
        service2: 'غرف الاجتماع',
        service2Text: 'غرف اجتماع مجهزة لاجتماعاتك',
        service3: 'قهوة وجبات خفيفة',
        service3Text: 'مشروبات ساخنة وجبات خفيفة مجانية',
        service4: 'واي فاي عالي السرعة',
        service4Text: 'اتصال إنترنت سريع ومستقر',
        service5: 'طباعة ومسح',
        service5Text: 'معدات مكتبية متاحة',
        service6: 'الفعاليات والورشات',
        service6Text: 'الفعاليات والورشات لتطويرك المهني',
        
        // Gallery Section
        galleryTitle: 'فضائنا',
        gallerySubtitle: 'اكتشف Loft Work Lounge',
        
        // Reviews Section
        reviewsTitle: 'آراء العملاء',
        reviewsSubtitle: 'ماذا يقول عملاؤنا عنا',
        
        // Reservation Section
        reservationTitle: 'الحجز',
        reservationSubtitle: 'احجز مقعدك الآن',
        selectPlan: 'اختر خطة',
        halfDay: 'نصف يوم',
        fullDay: 'يوم كامل',
        monthly: 'شهري',
        selectDate: 'اختر تاريخ',
        selectTime: 'اختر وقت',
        numberGuests: 'عدد الضيوف',
        additionalNotes: 'ملاحظات إضافية',
        total: 'الإجمالي',
        dh: ' درهم',
        bookButton: 'احجز',
        
        // POS Section
        posTitle: 'نظام نقاط البيع',
        posSubtitle: 'إدارة عملك بسهولة',
        sessions: 'الفترات',
        clients: 'العملاء',
        reservations: 'الحجوزات',
        products: 'المنتجات',
        payments: 'المدفوعات',
        profit: 'الأرباح',
        login: 'تسجيل الدخول',
        username: 'اسم المستخدم',
        password: 'كلمة المرور',
        submit: 'إرسال'
    }
};

window.currentLang = 'fr';

window.changeLanguage = function(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }
    
    updateTextContent();
    updateOpeningStatus();
}

function updateTextContent() {
    const t = translations[currentLang];
    
    // Navbar links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === 'index.html') link.textContent = t.home;
        if (href === 'pricing.html') link.textContent = t.prices;
        if (href === 'about.html') link.textContent = t.about;
        if (href === 'contact.html') link.textContent = t.contact;
        if (href === 'services.html') link.textContent = t.services;
        if (href === 'reservation.html') link.textContent = t.reservation;
        if (href === 'gallery.html') link.textContent = t.gallery;
    });
    
    // Hero section - only update on homepage (not pricing/contact pages with premium hero)
    const heroTitle = document.querySelector('.hero-video .hero-title');
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;
    
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    if (heroButtons.length >= 2) {
        heroButtons[0].textContent = t.heroButtonPrimary; // Bouton principal
        heroButtons[1].textContent = t.heroButton; // Bouton secondaire
    }
    
    // Contact section
    const contactTitle = document.querySelector('.contact-title');
    if (contactTitle) contactTitle.textContent = t.contactTitle;
    
    const contactSubtitle = document.querySelector('.contact-subtitle');
    if (contactSubtitle) contactSubtitle.textContent = t.contactSubtitle;
    
    const contactInfo = document.querySelector('.contact-details h3');
    if (contactInfo) contactInfo.textContent = t.contactInfo;
    
    // Contact information - ID-based approach
    const addressItem = document.getElementById('contact-address');
    if (addressItem) {
        addressItem.querySelector('p').innerHTML = t.address;
        addressItem.querySelector('h4').textContent = t.addressLabel || 'Adresse';
    }
    
    const emailItem = document.getElementById('contact-email');
    if (emailItem) {
        emailItem.querySelector('p').textContent = t.email;
        emailItem.querySelector('h4').textContent = t.emailLabel || 'Email';
    }
    
    const statusItem = document.getElementById('contact-status');
    if (statusItem) {
        statusItem.querySelector('h4').textContent = t.status;
        // Status text is handled by updateOpeningStatus()
    }
    
    const hoursItem = document.getElementById('contact-hours');
    if (hoursItem) {
        const p = hoursItem.querySelector('p:not(.opening-status)');
        if (p) {
            p.textContent = t.hoursText;
            hoursItem.querySelector('h4').textContent = t.hours;
        }
    }
    
    // Ensure we don't update the status text with email content
    const statusText = document.querySelector('.opening-status');
    if (statusText) {
        updateOpeningStatus();
    }
    
    // Update status text
    updateOpeningStatus();
    
    const sendMessage = document.querySelector('.contact-form-container h3');
    if (sendMessage) sendMessage.textContent = t.sendMessage;
    
    const name = document.querySelector('label[for="name"]');
    if (name) name.textContent = t.name;
    
    const emailInput = document.querySelector('input[type="email"]');
    if (emailInput) emailInput.placeholder = t.emailPlaceholder;
    
    const subject = document.querySelector('label[for="subject"]');
    if (subject) subject.textContent = t.subject;
    
    const message = document.querySelector('label[for="message"]');
    if (message) message.textContent = t.message;
    
    const sendButton = document.querySelector('.contact-form button');
    if (sendButton) sendButton.textContent = t.sendButton;
    
    // FAQ section
    const faqTitle = document.querySelector('.faq-section .section-title');
    if (faqTitle) faqTitle.textContent = t.faqTitle;
    
    const faq1 = document.querySelector('.faq-item:nth-child(1) .faq-question span');
    if (faq1) faq1.textContent = t.faq1;
    
    const faq1Answer = document.querySelector('.faq-item:nth-child(1) .faq-answer');
    if (faq1Answer) faq1Answer.textContent = t.faq1Answer;
    
    const faq2 = document.querySelector('.faq-item:nth-child(2) .faq-question span');
    if (faq2) faq2.textContent = t.faq2;
    
    const faq2Answer = document.querySelector('.faq-item:nth-child(2) .faq-answer');
    if (faq2Answer) faq2Answer.textContent = t.faq2Answer;
    
    const faq3 = document.querySelector('.faq-item:nth-child(3) .faq-question span');
    if (faq3) faq3.textContent = t.faq3;
    
    const faq3Answer = document.querySelector('.faq-item:nth-child(3) .faq-answer');
    if (faq3Answer) faq3Answer.textContent = t.faq3Answer;
    
    // CTA section
    const ctaTitle = document.querySelector('.cta h2');
    if (ctaTitle) ctaTitle.textContent = t.ctaTitle;
    
    const ctaText = document.querySelector('.cta p');
    if (ctaText) ctaText.textContent = t.ctaText;
    
    const ctaButton = document.querySelector('.cta .btn');
    if (ctaButton) ctaButton.textContent = t.ctaButton;
    
    // Footer
    const quickLinks = document.querySelector('.footer-col:nth-child(2) h3');
    if (quickLinks) quickLinks.textContent = t.quickLinks;
    
    const contactFooter = document.querySelector('.footer-col:nth-child(3) h3');
    if (contactFooter) contactFooter.textContent = t.contactFooter;
    
    const newsletter = document.querySelector('.footer-col:nth-child(4) h3');
    if (newsletter) newsletter.textContent = t.newsletter;
    
    const newsletterText = document.querySelector('.footer-col:nth-child(4) p:nth-child(2)');
    if (newsletterText) newsletterText.textContent = t.newsletterText;
    
    const newsletterInput = document.querySelector('.newsletter-form input[type="email"]');
    if (newsletterInput) newsletterInput.placeholder = t.newsletterPlaceholder;
    
    const subscribeButton = document.querySelector('.newsletter-form button');
    if (subscribeButton) subscribeButton.textContent = t.subscribeButton;
    
    const copyright = document.querySelector('.footer-bottom p');
    if (copyright) copyright.textContent = t.copyright;
    
    // Map section
    const locationTitle = document.querySelector('.map-section .section-title');
    if (locationTitle) locationTitle.textContent = t.locationTitle;
    
    // About section
    const aboutTitle = document.querySelector('.about-title');
    if (aboutTitle) aboutTitle.textContent = t.aboutTitle;
    
    const aboutSubtitle = document.querySelector('.about-subtitle');
    if (aboutSubtitle) aboutSubtitle.textContent = t.aboutSubtitle;
    
    const aboutText = document.querySelector('.about-text');
    if (aboutText) aboutText.textContent = t.aboutText;
    
    // Prices section
    const pricesTitle = document.querySelector('.prices-title');
    if (pricesTitle) pricesTitle.textContent = t.pricesTitle;
    
    const pricesSubtitle = document.querySelector('.prices-subtitle');
    if (pricesSubtitle) pricesSubtitle.textContent = t.pricesSubtitle;
    
    const halfDayRegular = document.querySelector('.pricing-card:nth-child(1) h3');
    // if (halfDayRegular) halfDayRegular.textContent = t.halfDayRegular;
    
    const halfDayPremium = document.querySelector('.pricing-card:nth-child(2) h3');
    // if (halfDayPremium) halfDayPremium.textContent = t.halfDayPremium;
    
    const fullDayRegular = document.querySelector('.pricing-card:nth-child(3) h3');
    // if (fullDayRegular) fullDayRegular.textContent = t.fullDayRegular;
    
    const fullDayPremium = document.querySelector('.pricing-card:nth-child(4) h3');
    // if (fullDayPremium) fullDayPremium.textContent = t.fullDayPremium;
    
    const monthlyPass = document.querySelector('.pricing-card:nth-child(5) h3');
    // if (monthlyPass) monthlyPass.textContent = t.monthlyPass;
    
    const bookNowButtons = document.querySelectorAll('.pricing-card .btn');
    // bookNowButtons.forEach(button => {
    //     if (button) button.textContent = t.bookNow;
    // });
    
    // Services section
    const servicesTitle = document.querySelector('.services-title');
    if (servicesTitle) servicesTitle.textContent = t.servicesTitle;
    
    const servicesSubtitle = document.querySelector('.services-subtitle');
    if (servicesSubtitle) servicesSubtitle.textContent = t.servicesSubtitle;
    
    const service1 = document.querySelector('.service-card:nth-child(1) h3');
    if (service1) service1.textContent = t.service1;
    
    const service1Text = document.querySelector('.service-card:nth-child(1) p');
    if (service1Text) service1Text.textContent = t.service1Text;
    
    const service2 = document.querySelector('.service-card:nth-child(2) h3');
    if (service2) service2.textContent = t.service2;
    
    const service2Text = document.querySelector('.service-card:nth-child(2) p');
    if (service2Text) service2Text.textContent = t.service2Text;
    
    const service3 = document.querySelector('.service-card:nth-child(3) h3');
    if (service3) service3.textContent = t.service3;
    
    const service3Text = document.querySelector('.service-card:nth-child(3) p');
    if (service3Text) service3Text.textContent = t.service3Text;
    
    const service4 = document.querySelector('.service-card:nth-child(4) h3');
    if (service4) service4.textContent = t.service4;
    
    const service4Text = document.querySelector('.service-card:nth-child(4) p');
    if (service4Text) service4Text.textContent = t.service4Text;
    
    const service5 = document.querySelector('.service-card:nth-child(5) h3');
    if (service5) service5.textContent = t.service5;
    
    const service5Text = document.querySelector('.service-card:nth-child(5) p');
    if (service5Text) service5Text.textContent = t.service5Text;
    
    const service6 = document.querySelector('.service-card:nth-child(6) h3');
    if (service6) service6.textContent = t.service6;
    
    const service6Text = document.querySelector('.service-card:nth-child(6) p');
    if (service6Text) service6Text.textContent = t.service6Text;
    
    // Gallery section
    const galleryTitle = document.querySelector('.gallery-title');
    if (galleryTitle) galleryTitle.textContent = t.galleryTitle;
    
    const gallerySubtitle = document.querySelector('.gallery-subtitle');
    if (gallerySubtitle) gallerySubtitle.textContent = t.gallerySubtitle;
    
    // Reviews section
    const reviewsTitle = document.querySelector('.reviews-title');
    if (reviewsTitle) reviewsTitle.textContent = t.reviewsTitle;
    
    const reviewsSubtitle = document.querySelector('.reviews-subtitle');
    if (reviewsSubtitle) reviewsSubtitle.textContent = t.reviewsSubtitle;
    
    // Reservation section
    const reservationTitle = document.querySelector('.reservation-title');
    if (reservationTitle) reservationTitle.textContent = t.reservationTitle;
    
    const reservationSubtitle = document.querySelector('.reservation-subtitle');
    if (reservationSubtitle) reservationSubtitle.textContent = t.reservationSubtitle;
    
    const selectPlan = document.querySelector('label[for="plan"]');
    if (selectPlan) selectPlan.textContent = t.selectPlan;
    
    const selectDate = document.querySelector('label[for="date"]');
    if (selectDate) selectDate.textContent = t.selectDate;
    
    const selectTime = document.querySelector('label[for="time"]');
    if (selectTime) selectTime.textContent = t.selectTime;
    
    const numberGuests = document.querySelector('label[for="guests"]');
    if (numberGuests) numberGuests.textContent = t.numberGuests;
    
    const additionalNotes = document.querySelector('label[for="notes"]');
    if (additionalNotes) additionalNotes.textContent = t.additionalNotes;
    
    const total = document.querySelector('#total');
    if (total) total.textContent = t.total;
    
    const bookButton = document.querySelector('.reservation-form button');
    if (bookButton) bookButton.textContent = t.bookButton;
    
    // POS section
    const posTitle = document.querySelector('.pos-title');
    if (posTitle) posTitle.textContent = t.posTitle;
    
    const posSubtitle = document.querySelector('.pos-subtitle');
    if (posSubtitle) posSubtitle.textContent = t.posSubtitle;
    
    const sessions = document.querySelector('.pos-nav a:nth-child(1)');
    if (sessions) sessions.textContent = t.sessions;
    
    const clients = document.querySelector('.pos-nav a:nth-child(2)');
    if (clients) clients.textContent = t.clients;
    
    const reservations = document.querySelector('.pos-nav a:nth-child(3)');
    if (reservations) reservations.textContent = t.reservations;
    
    const products = document.querySelector('.pos-nav a:nth-child(4)');
    if (products) products.textContent = t.products;
    
    const payments = document.querySelector('.pos-nav a:nth-child(5)');
    if (payments) payments.textContent = t.payments;
    
    const profit = document.querySelector('.pos-nav a:nth-child(6)');
    if (profit) profit.textContent = t.profit;
    
    const login = document.querySelector('.pos-login h3');
    if (login) login.textContent = t.login;
    
    const username = document.querySelector('.pos-login label[for="username"]');
    if (username) username.textContent = t.username;
    
    const password = document.querySelector('.pos-login label[for="password"]');
    if (password) password.textContent = t.password;
    
    const submit = document.querySelector('.pos-login button');
    if (submit) submit.textContent = t.submit;
}

function updateOpeningStatus() {
    const t = translations[currentLang];
    const hours = new Date().getHours();

    // Ouvert tous les jours de 9h00 à 23h00, comme affiché sur le site
    const isOpen = hours >= 9 && hours < 23;
    
    const statusElements = document.querySelectorAll('.opening-status');
    statusElements.forEach(element => {
        element.textContent = isOpen ? t.openNow : t.closedNow;
        element.className = `opening-status ${isOpen ? 'open' : 'closed'}`;
    });
}
 
      /* ===== Handle Logo Click ===== */
      function handleLogoClick(event) {
          event.preventDefault();
          
          const correctPassword = 'admin123'; // Mot de passe administrateur
          const password = prompt('Veuillez entrer le mot de passe administrateur :');
          
          if (password === correctPassword) {
              window.location.href = 'pos.html'; // Redirection vers la page admin
          } else if (password !== null) {
              alert('Mot de passe incorrect !');
          }
      }
      
      /* ===== Initialize ===== */
      function initializePage() {
          // Enhanced scroll animations with staggered effects
          const observerOptions = {
              threshold: 0.1,
              rootMargin: '0px 0px -100px 0px'
          };
          
          const observer = new IntersectionObserver(function(entries) {
              entries.forEach((entry, index) => {
                  if (entry.isIntersecting) {
                      // Stagger animation delay based on index
                      setTimeout(() => {
                          entry.target.classList.add('visible');
                      }, index * 100);
                  }
              });
          }, observerOptions);
          
          // Observe elements with animation classes
          const animatedElements = document.querySelectorAll('.scroll-animate');
          animatedElements.forEach(element => {
              observer.observe(element);
          });
          
          // Initialize price display on reservation page
          if (planSelect && priceDisplay) {
              priceDisplay.textContent = planPrices[planSelect.value] + ' DH';
          }
          

         
         // Initialize opening status
         updateOpeningStatus();
         // Update every minute
         setInterval(updateOpeningStatus, 60000);
         
          // Initialize language selector
          const languageSelect = document.getElementById('languageSelect');
          console.log('Language select element:', languageSelect); // Debug log
          if (languageSelect) {
              // Add change event listener
              languageSelect.addEventListener('change', function() {
                  console.log('Language selected (change event):', this.value); // Debug log
                  changeLanguage(this.value);
              });
              
              // Add click event to the select element
              languageSelect.addEventListener('click', function() {
                  console.log('Select clicked'); // Debug log
              });
              
              // Also try to handle click on options
              languageSelect.addEventListener('input', function() {
                  console.log('Language selected (input event):', this.value); // Debug log
                  changeLanguage(this.value);
              });
          }
          
          // Chaque page est déjà écrite dans sa langue (<html lang="...">) :
          // on garde le texte des pages /ar/ et /en/ au lieu de le remplacer par le français.
         if (pageLang === 'fr') {
             changeLanguage('fr');
         } else {
             currentLang = pageLang;
             updateOpeningStatus();
         }
     }
    
    initializePage();
});
