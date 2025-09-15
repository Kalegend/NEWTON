// Universal Language Switcher for Newton International School
// This script provides comprehensive language switching functionality for all pages

// Language Switcher Functions
let currentLanguage = localStorage.getItem('language') || 'en';

// Comprehensive translation object for all pages
const translations = {
    en: {
        // Navigation
        home: 'Home',
        about: 'About',
        academics: 'Academics',
        admissions: 'Admissions',
        studentLife: 'Student Life',
        news: 'News',
        contact: 'Contact',
        
        // Buttons
        login: 'Login',
        applyNow: 'Apply Now',
        visitUs: 'Visit Us',
        backToHome: 'Back to Home',
        learnMore: 'Learn More',
        contactUs: 'Contact Us',
        discoverMore: 'Discover More',
        bookVisit: 'Book a Visit',
        watchStory: 'Watch Our Story',
        
        // Dashboard
        dashboard: 'Dashboard',
        userManager: 'User Manager',
        profile: 'Profile',
        settings: 'Settings',
        logout: 'Logout',
        
        // Hero Section
        heroTitle: 'Newton International School',
        heroSubtitle: 'Mohammedia',
        heroTagline: 'Excellence in Education Since 1998',
        heroDescription: 'Nurturing young minds with world-class education, modern facilities, and a commitment to developing well-rounded global citizens.',
        
        // Quick Access Cards
        quickAccess: 'Quick Access',
        quickAccessDesc: 'Navigate to different sections of our school',
        academicsCard: 'Academics',
        academicsCardDesc: 'Explore our programs and curriculum',
        admissionsCard: 'Admissions',
        admissionsCardDesc: 'Start your application process',
        eventsCard: 'Events',
        eventsCardDesc: 'View upcoming school events',
        newsCard: 'News',
        newsCardDesc: 'Latest school news and updates',
        contactCard: 'Contact',
        contactCardDesc: 'Get in touch with us',
        visitUsCard: 'Visit Us',
        visitUsCardDesc: 'Schedule a campus tour',
        
        // Dashboard Section
        yourDashboard: 'Your Dashboard',
        dashboardDesc: 'Access your personalized school information and tools',
        viewGrades: 'View Grades',
        viewGradesDesc: 'Check your academic performance and progress',
        schedule: 'Schedule',
        scheduleDesc: 'View your class schedule and upcoming events',
        profileCard: 'Profile',
        profileCardDesc: 'Manage your personal information and settings',
        
        // Footer
        footerDescription: 'Excellence in education since 1998. We provide world-class education with modern facilities, experienced faculty, and a commitment to developing well-rounded global citizens.',
        quickLinks: 'Quick Links',
        contactInfo: 'Contact Info',
        followUs: 'Follow Us',
        allRightsReserved: 'All rights reserved.',
        
        // About page
        pageTitle: 'About Newton International School',
        pageDescription: 'Discover our rich history, mission, and the dedicated team that makes Newton International School a beacon of educational excellence.',
        ourJourney: 'Our Journey Through Time',
        journeyDescription: 'From humble beginnings to becoming a leading educational institution, explore the milestones that shaped our legacy.',
        foundation: 'Foundation',
        foundationDesc: 'Newton International School was established with a vision to provide world-class education in Mohammedia.',
        firstGraduation: 'First Graduation',
        firstGraduationDesc: 'Our first graduating class marked a significant milestone in our educational journey.',
        campusExpansion: 'Campus Expansion',
        campusExpansionDesc: 'Major infrastructure development to accommodate growing student population.',
        internationalRecognition: 'International Recognition',
        internationalRecognitionDesc: 'Achieved international accreditation and recognition for educational excellence.',
        digitalTransformation: 'Digital Transformation',
        digitalTransformationDesc: 'Embraced technology to enhance learning experiences and modernize education.',
        anniversary: '25th Anniversary',
        anniversaryDesc: 'Celebrating 25 years of educational excellence and community impact.',
        missionVision: 'Our Mission & Vision',
        missionVisionDesc: 'Guided by our core values and commitment to nurturing future leaders.',
        ourMission: 'Our Mission',
        missionText: 'To provide a comprehensive, world-class education that nurtures critical thinking, creativity, and global citizenship while preserving cultural values.',
        ourVision: 'Our Vision',
        visionText: 'To be the leading educational institution in Morocco, recognized internationally for academic excellence and innovative learning approaches.',
        leadershipTeam: 'Meet Our Leadership Team',
        leadershipDesc: 'Our experienced leaders are committed to providing the best educational experience for every student.',
        readyToJoin: 'Ready to Join Our Community?',
        ctaDescription: 'Discover how Newton International School can help your child achieve their full potential.',
        
        // Login page
        portalTitle: 'Newton School Portal',
        signInMessage: 'Sign in to access your dashboard',
        email: 'Email Address',
        password: 'Password',
        systemAccounts: 'System Accounts',
        resetSystem: 'Reset System'
    },
    fr: {
        // Navigation
        home: 'Accueil',
        about: 'À propos',
        academics: 'Académique',
        admissions: 'Admissions',
        studentLife: 'Vie étudiante',
        news: 'Actualités',
        contact: 'Contact',
        
        // Buttons
        login: 'Connexion',
        applyNow: 'Postuler maintenant',
        visitUs: 'Nous rendre visite',
        backToHome: 'Retour à l\'accueil',
        learnMore: 'En savoir plus',
        contactUs: 'Nous contacter',
        discoverMore: 'Découvrir plus',
        bookVisit: 'Réserver une visite',
        watchStory: 'Regarder notre histoire',
        
        // Dashboard
        dashboard: 'Tableau de bord',
        userManager: 'Gestion des utilisateurs',
        profile: 'Profil',
        settings: 'Paramètres',
        logout: 'Déconnexion',
        
        // Hero Section
        heroTitle: 'École Internationale Newton',
        heroSubtitle: 'Mohammedia',
        heroTagline: 'Excellence en éducation depuis 1998',
        heroDescription: 'Nourrir les jeunes esprits avec une éducation de classe mondiale, des installations modernes et un engagement à développer des citoyens du monde équilibrés.',
        
        // Quick Access Cards
        quickAccess: 'Accès rapide',
        quickAccessDesc: 'Naviguez vers différentes sections de notre école',
        academicsCard: 'Académique',
        academicsCardDesc: 'Explorez nos programmes et notre curriculum',
        admissionsCard: 'Admissions',
        admissionsCardDesc: 'Commencez votre processus de candidature',
        eventsCard: 'Événements',
        eventsCardDesc: 'Consultez les événements scolaires à venir',
        newsCard: 'Actualités',
        newsCardDesc: 'Dernières nouvelles et mises à jour de l\'école',
        contactCard: 'Contact',
        contactCardDesc: 'Entrez en contact avec nous',
        visitUsCard: 'Nous rendre visite',
        visitUsCardDesc: 'Planifiez une visite du campus',
        
        // Dashboard Section
        yourDashboard: 'Votre tableau de bord',
        dashboardDesc: 'Accédez à vos informations et outils scolaires personnalisés',
        viewGrades: 'Voir les notes',
        viewGradesDesc: 'Vérifiez votre performance académique et vos progrès',
        schedule: 'Horaire',
        scheduleDesc: 'Consultez votre horaire de cours et les événements à venir',
        profileCard: 'Profil',
        profileCardDesc: 'Gérez vos informations personnelles et paramètres',
        
        // Footer
        footerDescription: 'Excellence en éducation depuis 1998. Nous offrons une éducation de classe mondiale avec des installations modernes, une faculté expérimentée et un engagement à développer des citoyens du monde équilibrés.',
        quickLinks: 'Liens rapides',
        contactInfo: 'Informations de contact',
        followUs: 'Suivez-nous',
        allRightsReserved: 'Tous droits réservés.',
        
        // About page
        pageTitle: 'À propos de l\'École Internationale Newton',
        pageDescription: 'Découvrez notre riche histoire, notre mission et l\'équipe dévouée qui fait de l\'École Internationale Newton un phare d\'excellence éducative.',
        ourJourney: 'Notre parcours à travers le temps',
        journeyDescription: 'Des débuts modestes à devenir une institution éducative de premier plan, explorez les étapes qui ont façonné notre héritage.',
        foundation: 'Fondation',
        foundationDesc: 'L\'École Internationale Newton a été établie avec la vision de fournir une éducation de classe mondiale à Mohammedia.',
        firstGraduation: 'Premier diplôme',
        firstGraduationDesc: 'Notre première promotion a marqué une étape importante dans notre parcours éducatif.',
        campusExpansion: 'Expansion du campus',
        campusExpansionDesc: 'Développement majeur de l\'infrastructure pour accueillir une population étudiante croissante.',
        internationalRecognition: 'Reconnaissance internationale',
        internationalRecognitionDesc: 'Obtenu l\'accréditation internationale et la reconnaissance pour l\'excellence éducative.',
        digitalTransformation: 'Transformation numérique',
        digitalTransformationDesc: 'Adopté la technologie pour améliorer les expériences d\'apprentissage et moderniser l\'éducation.',
        anniversary: '25e anniversaire',
        anniversaryDesc: 'Célébrer 25 ans d\'excellence éducative et d\'impact communautaire.',
        missionVision: 'Notre mission et vision',
        missionVisionDesc: 'Guidés par nos valeurs fondamentales et notre engagement à former les futurs leaders.',
        ourMission: 'Notre mission',
        missionText: 'Fournir une éducation complète et de classe mondiale qui cultive la pensée critique, la créativité et la citoyenneté mondiale tout en préservant les valeurs culturelles.',
        ourVision: 'Notre vision',
        visionText: 'Être l\'institution éducative leader au Maroc, reconnue internationalement pour l\'excellence académique et les approches d\'apprentissage innovantes.',
        leadershipTeam: 'Rencontrez notre équipe de direction',
        leadershipDesc: 'Nos dirigeants expérimentés s\'engagent à fournir la meilleure expérience éducative à chaque étudiant.',
        readyToJoin: 'Prêt à rejoindre notre communauté?',
        ctaDescription: 'Découvrez comment l\'École Internationale Newton peut aider votre enfant à atteindre son plein potentiel.',
        
        // Login page
        portalTitle: 'Portail de l\'École Newton',
        signInMessage: 'Connectez-vous pour accéder à votre tableau de bord',
        email: 'Adresse e-mail',
        password: 'Mot de passe',
        systemAccounts: 'Comptes système',
        resetSystem: 'Réinitialiser le système'
    }
};

// Initialize language on page load
function initLanguage() {
    changeLanguage(currentLanguage);
}

// Change language function
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';
    
    // Update language switcher display
    updateLanguageSwitcher(lang);
    
    // Update all translatable text
    updateTexts(translations[lang]);
}

// Update language switcher display
function updateLanguageSwitcher(lang) {
    const flags = { en: '🇺🇸', fr: '🇫🇷' };
    const texts = { en: 'EN', fr: 'FR' };
    
    // Update desktop switcher
    const languageBtn = document.getElementById('languageBtn');
    if (languageBtn) {
        const flag = languageBtn.querySelector('.language-flag');
        const text = languageBtn.querySelector('.language-text');
        if (flag) flag.textContent = flags[lang];
        if (text) text.textContent = texts[lang];
    }
    
    // Update mobile switcher
    const mobileLanguageBtn = document.getElementById('mobileLanguageBtn');
    if (mobileLanguageBtn) {
        const flag = mobileLanguageBtn.querySelector('.language-flag');
        const text = mobileLanguageBtn.querySelector('.language-text');
        if (flag) flag.textContent = flags[lang];
        if (text) text.textContent = texts[lang];
    }
}

// Update all translatable texts - COMPREHENSIVE VERSION
function updateTexts(translation) {
    console.log('Updating texts with translation:', translation);
    
    try {
        // 1. Update ALL navigation links
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        navLinks.forEach(link => {
            if (!link) return;
            const href = link.getAttribute('href');
            if (href === 'index.html') link.textContent = translation.home;
            else if (href === 'about.html') link.textContent = translation.about;
            else if (href === 'academics.html') link.textContent = translation.academics;
            else if (href === 'admissions.html') link.textContent = translation.admissions;
            else if (href === 'student-life.html') link.textContent = translation.studentLife;
            else if (href === 'news.html') link.textContent = translation.news;
            else if (href === 'contact.html') link.textContent = translation.contact;
        });

        // 2. Update ALL buttons with comprehensive matching
        const allButtons = document.querySelectorAll('button, .btn, a[class*="btn"]');
        allButtons.forEach(btn => {
            if (!btn) return;
            const text = btn.textContent.trim();
            
            // Apply Now buttons - FIX THE ISSUE
            if (text.includes('Apply Now') || text.includes('Postuler maintenant')) {
                btn.textContent = translation.applyNow;
            }
            // Visit Us buttons
            else if (text.includes('Visit Us') || text.includes('Nous rendre visite')) {
                btn.textContent = translation.visitUs;
            }
            // Login buttons
            else if (text.includes('Login') || text.includes('Connexion') || text.includes('Sign In')) {
                btn.textContent = translation.login;
            }
            // Home buttons
            else if (text.includes('Home') || text.includes('Accueil') || text.includes('🏠')) {
                btn.textContent = '🏠 ' + translation.home;
            }
            // Learn More buttons
            else if (text.includes('Learn More') || text.includes('En savoir plus')) {
                btn.textContent = translation.learnMore;
            }
            // Contact Us buttons
            else if (text.includes('Contact Us') || text.includes('Nous contacter')) {
                btn.textContent = translation.contactUs;
            }
            // Discover More buttons
            else if (text.includes('Discover More') || text.includes('Découvrir plus')) {
                btn.textContent = translation.discoverMore;
            }
            // Book a Visit buttons
            else if (text.includes('Book a Visit') || text.includes('Réserver une visite')) {
                btn.textContent = translation.bookVisit;
            }
            // Watch Our Story buttons
            else if (text.includes('Watch Our Story') || text.includes('Regarder notre histoire')) {
                btn.textContent = translation.watchStory;
            }
        });

        // 3. Update profile dropdown items
        const dashboardLinks = document.querySelectorAll('#dashboardLink, #mobileDashboardLink');
        dashboardLinks.forEach(link => {
            if (link) link.textContent = translation.dashboard;
        });

        const userManagerLinks = document.querySelectorAll('#userManagerLink, #mobileUserManagerLink');
        userManagerLinks.forEach(link => {
            if (link) link.textContent = translation.userManager;
        });

        const profileLinks = document.querySelectorAll('#profileLink, #mobileProfileLink');
        profileLinks.forEach(link => {
            if (link) link.textContent = translation.profile;
        });

        const settingsLinks = document.querySelectorAll('#settingsLink, #mobileSettingsLink');
        settingsLinks.forEach(link => {
            if (link) link.textContent = translation.settings;
        });

        const logoutLinks = document.querySelectorAll('#logoutLink, #mobileLogoutLink');
        logoutLinks.forEach(link => {
            if (link) link.textContent = translation.logout;
        });

        // 4. Update hero section - COMPREHENSIVE
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) heroTitle.textContent = translation.heroTitle;

        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) heroSubtitle.textContent = translation.heroSubtitle;

        const heroTagline = document.querySelector('.hero-tagline');
        if (heroTagline) heroTagline.textContent = translation.heroTagline;

        const heroDescription = document.querySelector('.hero-description');
        if (heroDescription) heroDescription.textContent = translation.heroDescription;

        // 5. Update section headers
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            if (!title) return;
            if (title.textContent.includes('Quick Access')) title.textContent = translation.quickAccess;
            else if (title.textContent.includes('Your Dashboard')) title.textContent = translation.yourDashboard;
            else if (title.textContent.includes('Journey')) title.textContent = translation.ourJourney;
            else if (title.textContent.includes('Mission')) title.textContent = translation.missionVision;
            else if (title.textContent.includes('Leadership')) title.textContent = translation.leadershipTeam;
        });

        const sectionDescriptions = document.querySelectorAll('.section-description');
        sectionDescriptions.forEach(desc => {
            if (!desc) return;
            if (desc.textContent.includes('Navigate to different sections')) desc.textContent = translation.quickAccessDesc;
            else if (desc.textContent.includes('Access your personalized')) desc.textContent = translation.dashboardDesc;
            else if (desc.textContent.includes('milestones')) desc.textContent = translation.journeyDescription;
            else if (desc.textContent.includes('values')) desc.textContent = translation.missionVisionDesc;
            else if (desc.textContent.includes('leaders')) desc.textContent = translation.leadershipDesc;
        });

        // 6. Update card titles and descriptions - COMPREHENSIVE
        const cardTitles = document.querySelectorAll('.card-title');
        cardTitles.forEach(title => {
            if (!title) return;
            if (title.textContent.includes('Academics')) title.textContent = translation.academicsCard;
            else if (title.textContent.includes('Admissions')) title.textContent = translation.admissionsCard;
            else if (title.textContent.includes('Events')) title.textContent = translation.eventsCard;
            else if (title.textContent.includes('News')) title.textContent = translation.newsCard;
            else if (title.textContent.includes('Contact')) title.textContent = translation.contactCard;
            else if (title.textContent.includes('Visit Us')) title.textContent = translation.visitUsCard;
            else if (title.textContent.includes('View Grades')) title.textContent = translation.viewGrades;
            else if (title.textContent.includes('Schedule')) title.textContent = translation.schedule;
            else if (title.textContent.includes('Profile')) title.textContent = translation.profileCard;
        });

        const cardDescriptions = document.querySelectorAll('.card-description');
        cardDescriptions.forEach(desc => {
            if (!desc) return;
            if (desc.textContent.includes('Explore our programs')) desc.textContent = translation.academicsCardDesc;
            else if (desc.textContent.includes('Start your application')) desc.textContent = translation.admissionsCardDesc;
            else if (desc.textContent.includes('View upcoming school events')) desc.textContent = translation.eventsCardDesc;
            else if (desc.textContent.includes('Latest school news')) desc.textContent = translation.newsCardDesc;
            else if (desc.textContent.includes('Get in touch with us')) desc.textContent = translation.contactCardDesc;
            else if (desc.textContent.includes('Schedule a campus tour')) desc.textContent = translation.visitUsCardDesc;
            else if (desc.textContent.includes('Check your academic performance')) desc.textContent = translation.viewGradesDesc;
            else if (desc.textContent.includes('View your class schedule')) desc.textContent = translation.scheduleDesc;
            else if (desc.textContent.includes('Manage your personal information')) desc.textContent = translation.profileCardDesc;
        });

        // 7. Update page content
        const pageTitle = document.querySelector('.page-title');
        if (pageTitle) pageTitle.textContent = translation.pageTitle;

        const pageDescription = document.querySelector('.page-description');
        if (pageDescription) pageDescription.textContent = translation.pageDescription;

        // 8. Update timeline content
        const timelineTitles = document.querySelectorAll('.timeline-title');
        timelineTitles.forEach(title => {
            if (!title) return;
            if (title.textContent.includes('Foundation')) title.textContent = translation.foundation;
            else if (title.textContent.includes('First Graduation')) title.textContent = translation.firstGraduation;
            else if (title.textContent.includes('Campus Expansion')) title.textContent = translation.campusExpansion;
            else if (title.textContent.includes('International Recognition')) title.textContent = translation.internationalRecognition;
            else if (title.textContent.includes('Digital Transformation')) title.textContent = translation.digitalTransformation;
            else if (title.textContent.includes('25th Anniversary')) title.textContent = translation.anniversary;
        });

        // 9. Update CTA section
        const ctaTitle = document.querySelector('.cta-title');
        if (ctaTitle) ctaTitle.textContent = translation.readyToJoin;

        const ctaDescription = document.querySelector('.cta-description');
        if (ctaDescription) ctaDescription.textContent = translation.ctaDescription;

        // 10. Update login form elements
        const portalTitle = document.querySelector('.auth-header h1');
        if (portalTitle) portalTitle.textContent = translation.portalTitle;

        const signInMessage = document.querySelector('.auth-header p');
        if (signInMessage) signInMessage.textContent = translation.signInMessage;

        const emailLabel = document.querySelector('label[for="email"]');
        if (emailLabel) emailLabel.textContent = translation.email;

        const passwordLabel = document.querySelector('label[for="password"]');
        if (passwordLabel) passwordLabel.textContent = translation.password;

        // 11. Update system accounts section
        const systemAccountsSection = document.getElementById('systemAccountsSection');
        if (systemAccountsSection) {
            const strong = systemAccountsSection.querySelector('strong');
            if (strong) strong.textContent = translation.systemAccounts + ':';
            
            const resetBtn = systemAccountsSection.querySelector('button');
            if (resetBtn) resetBtn.textContent = translation.resetSystem;
        }

        // 12. Update dashboard elements
        const dashboardBrands = document.querySelectorAll('.nav-brand');
        dashboardBrands.forEach(brand => {
            if (!brand) return;
            if (brand.textContent.includes('Admin Dashboard')) {
                brand.textContent = translation.dashboard + ' - Admin';
            } else if (brand.textContent.includes('Student Dashboard')) {
                brand.textContent = translation.dashboard + ' - Student';
            } else if (brand.textContent.includes('Teacher Dashboard')) {
                brand.textContent = translation.dashboard + ' - Teacher';
            }
        });

        // 13. Update footer content - COMPREHENSIVE
        const footerDescriptions = document.querySelectorAll('.footer-description');
        footerDescriptions.forEach(desc => {
            if (!desc) return;
            if (desc.textContent.includes('Excellence in education')) {
                desc.textContent = translation.footerDescription;
            }
        });

        // 14. Update footer headings
        const footerHeadings = document.querySelectorAll('.footer h3, .footer h4');
        footerHeadings.forEach(heading => {
            if (!heading) return;
            if (heading.textContent.includes('Quick Links')) {
                heading.textContent = translation.quickLinks;
            } else if (heading.textContent.includes('Contact Info')) {
                heading.textContent = translation.contactInfo;
            } else if (heading.textContent.includes('Follow Us')) {
                heading.textContent = translation.followUs;
            }
        });

        // 15. Update copyright text
        const copyrightTexts = document.querySelectorAll('p, span');
        copyrightTexts.forEach(text => {
            if (!text) return;
            if (text.textContent.includes('All rights reserved')) {
                text.textContent = translation.allRightsReserved;
            }
        });

        console.log('Comprehensive text update completed');
    } catch (error) {
        console.error('Error updating translations:', error);
    }
}

// Add hover effects for language switcher
function addLanguageSwitcherHoverEffects() {
    // Desktop language switcher hover
    const languageSwitcher = document.querySelector('.language-switcher');
    if (languageSwitcher) {
        languageSwitcher.addEventListener('mouseenter', function() {
            const dropdown = this.querySelector('.language-dropdown');
            if (dropdown) {
                dropdown.style.display = 'block';
            }
        });
        
        languageSwitcher.addEventListener('mouseleave', function() {
            const dropdown = this.querySelector('.language-dropdown');
            if (dropdown) {
                dropdown.style.display = 'none';
            }
        });
    }

    // Mobile language switcher hover
    const mobileLanguageSwitcher = document.querySelector('.mobile-language-switcher');
    if (mobileLanguageSwitcher) {
        mobileLanguageSwitcher.addEventListener('mouseenter', function() {
            const dropdown = this.querySelector('.mobile-language-dropdown');
            if (dropdown) {
                dropdown.style.display = 'block';
            }
        });
        
        mobileLanguageSwitcher.addEventListener('mouseleave', function() {
            const dropdown = this.querySelector('.mobile-language-dropdown');
            if (dropdown) {
                dropdown.style.display = 'none';
            }
        });
    }
}

// Initialize language when page loads
document.addEventListener('DOMContentLoaded', function() {
    initLanguage();
    addLanguageSwitcherHoverEffects();
});

