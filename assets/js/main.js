document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');
    const closeSidebarBtn = document.getElementById('close-sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    function toggleMenu() {
        sidebar.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener('click', toggleMenu);
    }

    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }

    // Close menu when clicking a link on mobile
    const sidebarLinks = sidebar.querySelectorAll('a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1024) { // lg breakpoint
                toggleMenu();
            }
        });
    });

    // Copy to Clipboard & Code Styling
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(block => {
        // Create Header for Mac-style buttons
        const header = document.createElement('div');
        header.className = 'code-header';

        const dots = document.createElement('div');
        dots.className = 'code-dots';
        dots.innerHTML = `
            <div class="code-dot bg-red-500"></div>
            <div class="code-dot bg-yellow-500"></div>
            <div class="code-dot bg-green-500"></div>
        `;

        header.appendChild(dots);

        // Insert header at the top of pre
        // Since pre content is usually code, we should prepend header
        // But pre tag usually renders everything verbatim, so we need to be careful.
        // Better approach: wrap content of pre in code if not already, then insert header before code?
        // Actually, CSS relative positioning allows us to just append the header absolutely if we wanted.
        // But let's stick to appending it as a child.

        // ISSUE: <pre> treats newlines literally. Appending child might mess up layout if not absolute.
        // Our CSS .code-header uses absolute positioning (top:0, left:0), so we can just append it.
        block.appendChild(header);

        // Create copy button
        const btn = document.createElement('button');
        btn.className = 'code-copy-btn';
        btn.innerText = 'Copy';

        btn.addEventListener('click', () => {
            // Get simple text only from code element to avoid getting header text
            const codeEl = block.querySelector('code');
            const code = codeEl ? codeEl.innerText : block.innerText.replace('Copy', '').trim();

            navigator.clipboard.writeText(code).then(() => {
                btn.innerText = 'Copied!';
                setTimeout(() => {
                    btn.innerText = 'Copy';
                }, 2000);
            });
        });

        block.appendChild(btn);
    });

    // Language Switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    const currentLang = localStorage.getItem('manual_lang') || 'en';

    function setLanguage(lang) {
        // Update Content
        document.querySelectorAll('[data-lang-en]').forEach(el => {
            el.style.display = lang === 'en' ? '' : 'none';
        });
        document.querySelectorAll('[data-lang-id]').forEach(el => {
            el.style.display = lang === 'id' ? '' : 'none';
        });

        // Update Specific Text Elements (for simple text replacements)
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update Buttons
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('bg-white', 'shadow-sm', 'text-brand-600', 'ring-1', 'ring-black/5');
                btn.classList.remove('text-slate-400', 'hover:bg-white');
            } else {
                btn.classList.remove('bg-white', 'shadow-sm', 'text-brand-600', 'ring-1', 'ring-black/5');
                btn.classList.add('text-slate-400', 'hover:bg-white');
            }
        });

        localStorage.setItem('manual_lang', lang);
    }

    // Initialize Translations Object (Simple Map)
    const translations = {
        en: {
            // Sidebar
            'nav_getting_started': 'Getting Started',
            'nav_intro': 'Introduction',
            'nav_features': 'Features',
            'nav_req': 'Requirements',
            'nav_install': 'Installation',
            'nav_config': 'Configuration',
            'nav_creds': 'Admin Credentials',
            'nav_structure': 'Project Structure',
            'nav_usage': 'Usage Guide',
            'nav_advanced': 'Advanced Guides',
            'nav_footer': 'Modern Footer',
            'nav_highlights': 'Highlights & Collections',
            'nav_slider': 'Auto Slider',
            'nav_wishlist': 'Wishlist & Currency',
            'nav_perf': 'Performance',
            'nav_trouble': 'Troubleshooting',
            'nav_other': 'Other',
            'nav_roadmap': 'Roadmap & Todo',
            'nav_security': 'Security',
            'nav_support': 'Credits & Support',
        },
        id: {
            // Sidebar
            'nav_getting_started': 'Memulai',
            'nav_intro': 'Pendahuluan',
            'nav_features': 'Fitur',
            'nav_req': 'Persyaratan',
            'nav_install': 'Instalasi',
            'nav_config': 'Konfigurasi',
            'nav_creds': 'Kredensial Admin',
            'nav_structure': 'Struktur Project',
            'nav_usage': 'Panduan Penggunaan',
            'nav_advanced': 'Panduan Lanjutan',
            'nav_footer': 'Footer Modern',
            'nav_highlights': 'Sorotan & Koleksi',
            'nav_slider': 'Slider Otomatis',
            'nav_wishlist': 'Wishlist & Mata Uang',
            'nav_perf': 'Performa',
            'nav_trouble': 'Pemecahan Masalah',
            'nav_other': 'Lainnya',
            'nav_roadmap': 'Roadmap & To-do',
            'nav_security': 'Keamanan',
            'nav_support': 'Kredit & Dukungan',
        }
    };

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // Initial Set
    setLanguage(currentLang);

    // Scroll Spy / Active Link Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.sidebar-nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Adjust active area
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                // Remove active from all
                navLinks.forEach(link => {
                    link.classList.remove('bg-indigo-50', 'text-indigo-600', 'border-r-4', 'border-indigo-600');
                    link.classList.add('text-gray-600', 'hover:bg-gray-50');
                });

                // Add active to current
                const activeLink = document.querySelector(`.sidebar-nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.remove('text-gray-600', 'hover:bg-gray-50');
                    activeLink.classList.add('bg-indigo-50', 'text-indigo-600', 'border-r-4', 'border-indigo-600');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Fade in animation
    const fadeElems = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });

    fadeElems.forEach(elem => fadeObserver.observe(elem));

    // Back to Top Button
    const backToTopBtn = document.createElement('div');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.innerHTML = '<i data-lucide="arrow-up" class="w-6 h-6"></i>';
    document.body.appendChild(backToTopBtn);

    // Re-init icons for the new button
    lucide.createIcons();

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
