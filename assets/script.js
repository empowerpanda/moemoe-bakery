/* =========================================================
   萌萌烘焙屋 Moe Moe Bakery — script.js
   - Simple SPA-style page switcher (no framework)
   - Event delegation, keyboard support, hash routing
   ========================================================= */

(function () {
    'use strict';

    const PAGES = ['home', 'menu', 'craft', 'order', 'storage'];
    const DEFAULT_PAGE = 'home';

    /**
     * Show one of the pseudo-pages and update nav state.
     * @param {string} pageId
     * @param {object} [opts]
     * @param {boolean} [opts.updateHash=true]
     * @param {boolean} [opts.scroll=true]
     */
    function showPage(pageId, opts = {}) {
        const { updateHash = true, scroll = true } = opts;
        if (!PAGES.includes(pageId)) pageId = DEFAULT_PAGE;

        // Hide all pages
        document.querySelectorAll('.page-content').forEach((page) => {
            page.classList.remove('active');
            page.setAttribute('hidden', '');
        });

        // Show target
        const target = document.getElementById('page-' + pageId);
        if (target) {
            target.classList.add('active');
            target.removeAttribute('hidden');
            if (scroll) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }

        // Update nav highlights (active class + aria-current)
        document.querySelectorAll('.nav-btn').forEach((btn) => {
            const isActive = btn.dataset.target === pageId;
            btn.classList.toggle('active', isActive);
            if (isActive) {
                btn.setAttribute('aria-current', 'page');
            } else {
                btn.removeAttribute('aria-current');
            }
        });

        // Close mobile menu if open
        closeMobileMenu();

        // Update document title
        const titleMap = {
            home:    '萌萌烘焙屋 Moe Moe Bakery | 首頁',
            menu:    '萌萌烘焙屋 Moe Moe Bakery | 美味清單',
            craft:   '萌萌烘焙屋 Moe Moe Bakery | 職人精神',
            order:   '萌萌烘焙屋 Moe Moe Bakery | 訂購流程',
            storage: '萌萌烘焙屋 Moe Moe Bakery | 保存指南',
        };
        if (titleMap[pageId]) document.title = titleMap[pageId];

        // Update URL hash (without forcing a scroll jump)
        if (updateHash && window.location.hash !== '#' + pageId) {
            history.pushState({ pageId }, '', '#' + pageId);
        }
    }

    /* ---------- Mobile menu ---------- */
    function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        const btn = document.getElementById('mobile-menu-btn');
        if (!menu) return;
        const isHidden = menu.classList.toggle('hidden');
        menu.classList.toggle('flex', !isHidden);
        if (btn) btn.setAttribute('aria-expanded', String(!isHidden));
    }
    function closeMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        const btn = document.getElementById('mobile-menu-btn');
        if (!menu) return;
        if (!menu.classList.contains('hidden')) {
            menu.classList.add('hidden');
            menu.classList.remove('flex');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        }
    }

    /* ---------- Initial bootstrap ---------- */
    function init() {
        // Event delegation: any element with data-target routes to its page
        document.addEventListener('click', (e) => {
            const targetBtn = e.target.closest('[data-target]');
            if (targetBtn) {
                const pageId = targetBtn.dataset.target;
                if (PAGES.includes(pageId)) {
                    e.preventDefault();
                    showPage(pageId);
                }
                return;
            }
            const menuBtn = e.target.closest('#mobile-menu-btn');
            if (menuBtn) {
                e.preventDefault();
                toggleMobileMenu();
            }
        });

        // Close mobile menu on ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMobileMenu();
        });

        // Close mobile menu when clicking outside the nav
        document.addEventListener('click', (e) => {
            const menu = document.getElementById('mobile-menu');
            if (!menu || menu.classList.contains('hidden')) return;
            if (!e.target.closest('nav')) closeMobileMenu();
        });

        // Back/forward navigation support
        window.addEventListener('popstate', () => {
            const pageId = (window.location.hash || '#' + DEFAULT_PAGE).slice(1);
            showPage(pageId, { updateHash: false, scroll: false });
        });

        // Initial page from URL hash
        const initial = (window.location.hash || '#' + DEFAULT_PAGE).slice(1);
        showPage(initial, { updateHash: false, scroll: false });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose for inline/legacy calls (if any remain)
    window.showPage = showPage;
    window.toggleMobileMenu = toggleMobileMenu;
})();
