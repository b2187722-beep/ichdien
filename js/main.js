/**
 * ICH DIEN SOLUTIONS PRIVATE LIMITED - Law Firm Interactive Engine
 * Advocates, Legal Counsel & Multi-Disciplinary Advisory
 */

document.addEventListener('DOMContentLoaded', () => {
    const COMPANY_PHONE = '919354052787';
    const COMPANY_EMAIL = 'ichdiensolutionsindia@gmail.com';

    // -------------------------------------------------------------------------
    // 1. Current Year Injection
    // -------------------------------------------------------------------------
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // -------------------------------------------------------------------------
    // 2. Sticky Header Shadow, Scroll Progress Bar & Scroll-To-Top
    // -------------------------------------------------------------------------
    const mainHeader = document.getElementById('mainHeader');
    let progressBar = document.getElementById('scrollProgressBar');
    if (mainHeader && !progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'scrollProgressBar';
        progressBar.className = 'scroll-progress-bar';
        mainHeader.appendChild(progressBar);
    }

    let scrollTopBtn = document.getElementById('scrollTopBtn');
    if (!scrollTopBtn) {
        scrollTopBtn = document.createElement('button');
        scrollTopBtn.id = 'scrollTopBtn';
        scrollTopBtn.className = 'scroll-top-btn';
        scrollTopBtn.title = 'Back to top';
        scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
        scrollTopBtn.innerHTML = '&uarr;';
        document.body.appendChild(scrollTopBtn);
    }

    function handleScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (mainHeader) {
            mainHeader.classList.toggle('scrolled', scrollTop > 18);
        }
        if (progressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            progressBar.style.width = `${pct}%`;
        }
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', scrollTop > 320);
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // -------------------------------------------------------------------------
    // 3. Mobile Menu Toggle
    // -------------------------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
        });

        mobileMenu.querySelectorAll('a, button').forEach(item => {
            item.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // -------------------------------------------------------------------------
    // 4. Global Law Firm Search & Quick Chamber Conference Modal
    // -------------------------------------------------------------------------
    const GLOBAL_SEARCH_ITEMS = [
        { title: 'Litigation Management (Civil, Criminal, Commercial, NCLT, DRT, RERA)', tag: 'Litigation Desk', color: 'bg-blue-100 text-blue-800', url: 'legal-services.html#litigation', keywords: 'litigation court advocate lawyer dispute arbitration consumer rera ibc banking ni act cheque bounce sarfaesi nclt nclat ngt ipr labour pmla narcotics white collar' },
        { title: '42 Contracts & Legal Agreements Directory (JDA, M&A, SPA, BOT, PPA, Will)', tag: 'Deeds & Contracts', color: 'bg-rose-100 text-rose-800', url: 'legal-services.html#contracts', keywords: 'contracts agreement lease deed leave license maintenance o&m vendors builder buyer sale conveyance mou loi assignment jda jva gift will poa undertaking allotment spa ppa service concession software transmission technical franchise hotel collaboration m&a jct construction bot loan mortgage hospital bts equipment amc book authors ipr tender' },
        { title: 'Property, Entity & Establishment Due Diligence (30-Yr Title Search)', tag: 'Due Diligence', color: 'bg-blue-100 text-blue-800', url: 'legal-services.html#contracts', keywords: 'due diligence title search encumbrance entity audit legal opinion report verification' },
        { title: 'Intellectual Property Rights (Trademark, Copyright, Design, Patent & FTO)', tag: 'IPR Practice', color: 'bg-purple-100 text-purple-900', url: 'ipr.html', keywords: 'ipr trademark copyright design patent infringement renewal opposition passing off madrid pct fto clearance' },
        { title: 'Statutory Deadline & Limitation Checker (NI Act 138, SARFAESI, IBC, Sec 34)', tag: 'Legal Tool', color: 'bg-amber-100 text-amber-800', url: 'index.html#statutory-checker', keywords: 'limitation deadline notice days 138 sarfaesi ibc rera arbitration bail urgent' },
        { title: 'Government & Municipal Liaison (MCD, NDMC, Approvals, Licenses, NOCs)', tag: 'Govt. Liaison', color: 'bg-emerald-100 text-emerald-800', url: 'contact.html', keywords: 'liaison government authority municipal corporation permissions approvals licenses noc directions' },
        { title: 'Business Incorporation (Company, LLP, Firm, Society, Trust)', tag: 'Corporate Law', color: 'bg-emerald-100 text-emerald-800', url: 'corporate-affairs.html#incorporation', keywords: 'company incorporation startup pvt ltd opc llp partnership firm society trust section 8 spice+ moa aoa' },
        { title: 'ROC / MCA Filings, Board Resolutions, DPDPA, Anti-Corruption, CSR & PPP', tag: 'Corporate Secretarial', color: 'bg-teal-100 text-teal-800', url: 'corporate-affairs.html#governance', keywords: 'roc mca compliance aoc-4 mgt-7 dir-3 kyc chg-1 board resolution ss-1 dpdpa data protection anti corruption csr section 135 ppp crisis management' },
        { title: 'RERA Registrations, Escrow & Clearances (Malls, Hotels, Hospitals, Colleges)', tag: 'Real Estate Law', color: 'bg-amber-100 text-amber-800', url: 'real-estate.html#rera', keywords: 'rera registration promoter builder escrow 70 30 qpr reat commercial residential mall hotel restaurant hospital clinic institution college fire noc clu' },
        { title: 'Schools, Colleges & Higher Studies Setup & Education Franchisee Legalities', tag: 'Education Law', color: 'bg-indigo-100 text-indigo-800', url: 'education.html#school-setup', keywords: 'school college university cbse icse aicte bci pci nmc ugc franchisee agreement ec noc' },
        { title: 'Bank Debt Syndication, Project Loans, CGTMSE/MUDRA/PLI Schemes & OTS', tag: 'Banking & Finance', color: 'bg-sky-100 text-sky-800', url: 'finance.html#debt', keywords: 'finance bank loan term loan working capital cc od lc bg govt scheme cgtmse mudra pli ots settlement drt' },
        { title: 'About ICH DIEN Law Firm & Chamber Philosophy', tag: 'About Chambers', color: 'bg-rose-100 text-rose-800', url: 'about.html', keywords: 'about ich dien prestige law firm advocates delhi team values' },
        { title: 'Amber Tower Azadpur Delhi Chambers & Chamber Appointment', tag: 'Contact Chambers', color: 'bg-blue-100 text-blue-800', url: 'contact.html', keywords: 'contact address phone email whatsapp amber tower azadpur delhi chamber appointment' }
    ];

    function buildGlobalModals() {
        if (!document.getElementById('globalSearchModal')) {
            const searchModalHtml = `
                <div id="globalSearchModal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="globalSearchTitle">
                    <div class="modal-container overflow-hidden">
                        <div class="p-4 sm:p-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/50 flex items-center gap-3">
                            <svg class="w-5 h-5 text-blue-700 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            <input type="text" id="globalSearchInput" placeholder="Search legal forums (NCLT, DRT, PMLA), deeds (JDA, Will), RERA, DPDPA..." class="w-full bg-transparent text-base text-slate-900 placeholder-slate-400 focus:outline-none" autocomplete="off">
                            <button type="button" id="closeGlobalSearchBtn" class="px-2.5 py-1 rounded-md text-xs font-bold bg-white border border-slate-200 text-slate-500 hover:text-slate-800">ESC</button>
                        </div>
                        <div class="px-5 py-3 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center gap-2">
                            <span id="globalSearchTitle" class="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">Common Legal Queries:</span>
                            <button type="button" class="quick-search-chip px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors" data-q="NCLT">NCLT / SARFAESI</button>
                            <button type="button" class="quick-search-chip px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 hover:bg-rose-200 transition-colors" data-q="JDA">Contracts / Deeds</button>
                            <button type="button" class="quick-search-chip px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 transition-colors" data-q="RERA">RERA &amp; NOCs</button>
                            <button type="button" class="quick-search-chip px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors" data-q="DPDPA">Corporate / DPDPA</button>
                            <button type="button" class="quick-search-chip px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 hover:bg-indigo-200 transition-colors" data-q="Notice">Legal Deadlines</button>
                        </div>
                        <div id="globalSearchResults" class="p-3 max-h-[380px] overflow-y-auto divide-y divide-slate-100"></div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', searchModalHtml);
        }

        if (!document.getElementById('quickConsultModal')) {
            const consultModalHtml = `
                <div id="quickConsultModal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="quickConsultHeading">
                    <div class="modal-container overflow-hidden">
                        <div class="h-1.5 w-full bg-gradient-to-r from-blue-700 via-rose-700 to-amber-500"></div>
                        <div class="p-6 sm:p-8">
                            <div class="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                                <div class="flex items-center gap-3.5">
                                    <img src="assets/images/ichdien-logo.png" alt="ICHDIEN SOLUTIONS Logo" class="w-12 h-12 object-contain flex-shrink-0">
                                    <div>
                                        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-rose-100 text-rose-800 mb-1.5">Chambers Intake Desk</span>
                                        <h3 id="quickConsultHeading" class="text-2xl font-serif font-bold text-slate-900">Schedule Chamber Conference</h3>
                                        <p class="text-sm text-slate-600 mt-1">Share brief case facts or documentation needs directly with our Legal Chambers in Delhi.</p>
                                    </div>
                                </div>
                                <button type="button" id="closeQuickConsultBtn" class="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors" aria-label="Close modal">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                                </button>
                            </div>
                            <form id="quickConsultForm" class="pt-5 space-y-4">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-sm font-bold text-slate-700 mb-1.5" for="qcName">Client / Organization Name *</label>
                                        <input id="qcName" type="text" required placeholder="Full name or entity" class="w-full px-3.5 py-2.5 text-base border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100">
                                    </div>
                                    <div>
                                        <label class="block text-sm font-bold text-slate-700 mb-1.5" for="qcPhone">Phone / WhatsApp *</label>
                                        <input id="qcPhone" type="tel" required placeholder="+91-XXXXXXXXXX" class="w-full px-3.5 py-2.5 text-base border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100">
                                    </div>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-sm font-bold text-slate-700 mb-1.5" for="qcPractice">Practice Chamber *</label>
                                        <select id="qcPractice" required class="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100">
                                            <option value="Legal Services & Litigation">Litigation &amp; 42 Contracts</option>
                                            <option value="Corporate Affairs & Secretarial">Corporate Affairs, ROC &amp; DPDPA</option>
                                            <option value="Real Estate & RERA">Real Estate Law, RERA &amp; Clearances</option>
                                            <option value="Intellectual Property Rights (IPR)">Intellectual Property Rights (IPR)</option>
                                            <option value="Education Setup & Franchise">Education Institution &amp; Franchisee</option>
                                            <option value="Corporate Finance & Banking">Banking Finance, OTS &amp; Schemes</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-sm font-bold text-slate-700 mb-1.5" for="qcMode">Preferred Consultation Mode</label>
                                        <select id="qcMode" class="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100">
                                            <option value="Chamber Visit (Amber Tower, Azadpur)">Chamber Visit (Amber Tower, Delhi)</option>
                                            <option value="Urgent Telephone / WhatsApp Counsel">Urgent Telephone Counsel</option>
                                            <option value="Video Conference Briefing">Video Conference Briefing</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-slate-700 mb-1.5" for="qcBrief">Case Facts / Legal Requirement *</label>
                                    <textarea id="qcBrief" rows="3" required placeholder="Mention court/authority, notice deadline, agreement type, or advisory brief..." class="w-full px-3.5 py-2.5 text-base border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"></textarea>
                                </div>
                                <div class="flex flex-col sm:flex-row gap-3 pt-2">
                                    <button type="submit" class="flex-1 py-3 px-4 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-bold shadow-md transition-all">
                                        Dispatch Brief on WhatsApp &rarr;
                                    </button>
                                    <button type="button" id="qcEmailBtn" class="py-3 px-4 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-sm font-bold transition-all">
                                        Send Formal Email
                                    </button>
                                </div>
                                <p class="text-xs text-slate-500 text-center">Privileged Client Intake &bull; +91-9354052787 &bull; ichdiensolutionsindia@gmail.com</p>
                            </form>
                        </div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', consultModalHtml);
        }
    }

    buildGlobalModals();

    const globalSearchModal = document.getElementById('globalSearchModal');
    const globalSearchInput = document.getElementById('globalSearchInput');
    const globalSearchResults = document.getElementById('globalSearchResults');
    const closeGlobalSearchBtn = document.getElementById('closeGlobalSearchBtn');

    function renderSearchResults(queryText) {
        if (!globalSearchResults) return;
        const q = (queryText || '').toLowerCase().trim();
        const matches = GLOBAL_SEARCH_ITEMS.filter(item => {
            if (!q) return true;
            return item.title.toLowerCase().includes(q) ||
                   item.tag.toLowerCase().includes(q) ||
                   item.keywords.includes(q);
        }).slice(0, 10);

        if (!matches.length) {
            globalSearchResults.innerHTML = `
                <div class="p-8 text-center text-sm text-slate-500">
                    No exact match for "<strong>${q.replace(/</g, '&lt;')}</strong>".
                    <div class="mt-3">
                        <button type="button" data-open-consult class="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-bold">Speak With Our Chambers Directly &rarr;</button>
                    </div>
                </div>
            `;
            return;
        }

        globalSearchResults.innerHTML = matches.map(item => `
            <a href="${item.url}" class="flex items-center justify-between gap-4 px-4 py-3.5 rounded-lg hover:bg-slate-50 transition-colors group">
                <div>
                    <div class="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">${item.title}</div>
                    <span class="inline-block mt-1 px-2.5 py-0.5 rounded text-xs font-bold ${item.color}">${item.tag}</span>
                </div>
                <span class="text-slate-400 group-hover:text-blue-700 font-bold text-base">&rarr;</span>
            </a>
        `).join('');
    }

    function openGlobalSearch() {
        if (!globalSearchModal) return;
        globalSearchModal.classList.add('active');
        renderSearchResults(globalSearchInput ? globalSearchInput.value : '');
        setTimeout(() => globalSearchInput && globalSearchInput.focus(), 60);
    }

    function closeAllModals() {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }

    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-search]')) {
            e.preventDefault();
            openGlobalSearch();
            return;
        }
        if (e.target.closest('[data-open-consult]')) {
            e.preventDefault();
            closeAllModals();
            const qcm = document.getElementById('quickConsultModal');
            if (qcm) {
                const defaultPractice = e.target.closest('[data-open-consult]').getAttribute('data-practice');
                const selectEl = document.getElementById('qcPractice');
                if (defaultPractice && selectEl) selectEl.value = defaultPractice;
                qcm.classList.add('active');
            }
            return;
        }
        const chip = e.target.closest('.quick-search-chip');
        if (chip && globalSearchInput) {
            globalSearchInput.value = chip.getAttribute('data-q') || '';
            renderSearchResults(globalSearchInput.value);
            globalSearchInput.focus();
        }
    });

    if (globalSearchInput) {
        globalSearchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }
    if (closeGlobalSearchBtn && globalSearchModal) {
        closeGlobalSearchBtn.addEventListener('click', () => globalSearchModal.classList.remove('active'));
        globalSearchModal.addEventListener('click', (e) => {
            if (e.target === globalSearchModal) globalSearchModal.classList.remove('active');
        });
    }

    const quickConsultModal = document.getElementById('quickConsultModal');
    const closeQuickConsultBtn = document.getElementById('closeQuickConsultBtn');
    const quickConsultForm = document.getElementById('quickConsultForm');
    const qcEmailBtn = document.getElementById('qcEmailBtn');

    if (closeQuickConsultBtn && quickConsultModal) {
        closeQuickConsultBtn.addEventListener('click', () => quickConsultModal.classList.remove('active'));
        quickConsultModal.addEventListener('click', (e) => {
            if (e.target === quickConsultModal) quickConsultModal.classList.remove('active');
        });
    }

    if (quickConsultForm) {
        quickConsultForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('qcName')?.value.trim() || 'Client';
            const phone = document.getElementById('qcPhone')?.value.trim() || '';
            const practice = document.getElementById('qcPractice')?.value || 'Legal Advisory';
            const mode = document.getElementById('qcMode')?.value || 'Chamber Conference';
            const brief = document.getElementById('qcBrief')?.value.trim() || '';
            const msg = `Hello ICH DIEN SOLUTIONS Chambers,%0A%0AClient: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ADivision: ${encodeURIComponent(practice)}%0AMode: ${encodeURIComponent(mode)}%0A%0ACase Brief:%0A${encodeURIComponent(brief)}`;
            window.open(`https://wa.me/${COMPANY_PHONE}?text=${msg}`, '_blank');
            if (quickConsultModal) quickConsultModal.classList.remove('active');
        });
    }

    if (qcEmailBtn) {
        qcEmailBtn.addEventListener('click', () => {
            const name = document.getElementById('qcName')?.value.trim() || 'Client';
            const phone = document.getElementById('qcPhone')?.value.trim() || '';
            const practice = document.getElementById('qcPractice')?.value || 'Legal Advisory';
            const mode = document.getElementById('qcMode')?.value || 'Chamber Conference';
            const brief = document.getElementById('qcBrief')?.value.trim() || '';
            const subject = encodeURIComponent(`Legal Consultation Brief: ${practice} (${name})`);
            const body = encodeURIComponent(`Client Name: ${name}\nPhone: ${phone}\nPractice Chamber: ${practice}\nConsultation Mode: ${mode}\n\nBrief Summary:\n${brief}`);
            window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
        });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openGlobalSearch();
        } else if (e.key === 'Escape') {
            closeAllModals();
            if (mobileMenu) mobileMenu.classList.add('hidden');
        }
    });

    // -------------------------------------------------------------------------
    // 5. Index Page: Interactive 6-Slide Light Editorial Law Hero Showcase
    // -------------------------------------------------------------------------
    const HERO_SLIDES = [
        {
            badge: 'Advocates, Solicitors &amp; Legal Counsel &bull; Pan-India Chambers',
            badgeClass: 'bg-purple-100 text-purple-900 border-purple-200',
            badgeDot: 'bg-amber-600',
            headlineHtml: '&ldquo;Once we take up task <br>it becomes our <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-900 via-rose-800 to-amber-700 italic font-normal underline decoration-amber-600 decoration-4 underline-offset-8">Prestige</span>&rdquo;',
            desc: 'We are a team of highly trained advocates, solicitors, and regulatory counsel dedicated to premier courtroom litigation, airtight contracts, corporate law, RERA, IPR &amp; banking advisory across India.',
            ctaText: 'Explore Legal Services',
            ctaHref: 'legal-services.html',
            sectionBg: 'from-[#fdfbf7] via-purple-50/55 to-amber-50/75',
            image: 'assets/images/hero-chambers.jpg',
            photoTag: 'DELHI LEGAL CHAMBERS',
            photoCaption: 'Advocates &amp; Legal Counsel &bull; Azadpur HQ'
        },
        {
            badge: 'Litigation &amp; 42 Contracts Vault &bull; Courts &amp; Tribunals',
            badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
            badgeDot: 'bg-purple-700',
            headlineHtml: 'Authoritative <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-900 to-rose-800 italic font-normal">Advocacy</span> <br>&amp; Airtight Deeds',
            desc: 'Civil, Criminal, Commercial, IBC, SARFAESI, NI Act Cheque Bounce &amp; PMLA defense alongside JDA, M&amp;A, SPA, BOT, Franchise &amp; Conveyancing.',
            ctaText: 'View Legal Services',
            ctaHref: 'legal-services.html#litigation',
            sectionBg: 'from-[#fdfbf7] via-rose-50/50 to-purple-50/60',
            image: 'assets/images/courtroom-advocacy.jpg',
            photoTag: 'COURTROOM ADVOCACY',
            photoCaption: 'High Courts, NCLT, DRT &amp; Arbitration Forums'
        },
        {
            badge: 'Corporate Counsel &bull; ROC, MCA &amp; DPDPA 2023',
            badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
            badgeDot: 'bg-emerald-700',
            headlineHtml: 'Boardroom <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-purple-900 italic font-normal">Governance</span> <br>&amp; Statutory Compliance',
            desc: 'Incorporation of Companies, Firms, Societies &amp; Trusts, MCA filings, ROC liaison, Board Resolutions, DPDPA compliance, Anti-Corruption controls, CSR &amp; PPP initiatives.',
            ctaText: 'Corporate Affairs Desk',
            ctaHref: 'corporate-affairs.html',
            sectionBg: 'from-[#fdfbf7] via-emerald-50/50 to-amber-50/50',
            image: 'assets/images/corporate-governance.jpg',
            photoTag: 'CORPORATE LAW &amp; MCA',
            photoCaption: 'Board Secretarial, ROC &amp; DPDPA Compliance'
        },
        {
            badge: 'Real Estate &amp; RERA &bull; Clearances &amp; NOCs',
            badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
            badgeDot: 'bg-amber-600',
            headlineHtml: 'Turnkey <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-purple-900 italic font-normal">RERA &amp; Project</span> <br>Clearances Across India',
            desc: 'RERA registrations, 30-year title due diligence, municipal permissions &amp; NOCs for Commercial/Residential complexes, Malls, Hotels, Restaurants &amp; Hospitals.',
            ctaText: 'Real Estate &amp; RERA',
            ctaHref: 'real-estate.html',
            sectionBg: 'from-[#fdfbf7] via-amber-50/60 to-purple-50/50',
            image: 'assets/images/real-estate-rera.jpg',
            photoTag: 'RERA &amp; PROJECT APPROVALS',
            photoCaption: 'Malls, Hotels, Hospitals &amp; Townships'
        },
        {
            badge: 'Intellectual Property Rights (IPR) &bull; Trademarks, Patents &amp; Enforcement',
            badgeClass: 'bg-purple-100 text-purple-900 border-purple-200',
            badgeDot: 'bg-purple-700',
            headlineHtml: 'End-to-End <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-900 via-violet-800 to-amber-700 italic font-normal">IPR Protection</span> <br>&amp; Portfolio Prosecution',
            desc: 'IP clearance &amp; FTO searches, Trademark/Copyright/Design/Patent registrations (Madrid &amp; PCT), FER replies, registry hearings, renewals, infringement &amp; licensing.',
            ctaText: 'Explore IPR Practice',
            ctaHref: 'ipr.html',
            sectionBg: 'from-[#fdfbf7] via-purple-50/65 to-violet-50/55',
            image: 'assets/images/contract-signing.jpg',
            photoTag: 'INTELLECTUAL PROPERTY',
            photoCaption: 'Trademarks, Copyrights, Designs, Patents &amp; Enforcement'
        },
        {
            badge: 'Education Setup, Franchise &amp; Corporate Bank Finance',
            badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
            badgeDot: 'bg-sky-600',
            headlineHtml: 'Institutional <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-800 to-purple-900 italic font-normal">Approvals</span> <br>&amp; Debt Structuring',
            desc: 'Legal &amp; regulatory consultancy and franchisee agreements for Schools, Colleges &amp; Higher Studies, alongside Bank Term Loans, Govt. Schemes &amp; OTS advisory.',
            ctaText: 'Education &amp; Finance',
            ctaHref: 'education.html',
            sectionBg: 'from-[#fdfbf7] via-sky-50/55 to-indigo-50/50',
            image: 'assets/images/education-finance.jpg',
            photoTag: 'EDUCATION &amp; FINANCE',
            photoCaption: 'Schools, Colleges, Term Loans &amp; Govt. Schemes'
        }
    ];

    const heroSection = document.getElementById('heroSection');
    const heroDots = document.querySelectorAll('#heroDots .carousel-dot');
    const heroContent = document.getElementById('heroSlideContent');
    if (heroSection && heroDots.length && heroContent) {
        let heroIndex = 0;
        let heroTimer = null;

        function showHeroSlide(index) {
            heroIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
            const slide = HERO_SLIDES[heroIndex];
            heroContent.classList.add('is-switching');

            setTimeout(() => {
                const badgeWrap = document.getElementById('heroBadgeWrap');
                const badgeText = document.getElementById('heroBadgeText');
                const badgeDot = document.getElementById('heroBadgeDot');
                const headline = document.getElementById('heroHeadline');
                const desc = document.getElementById('heroDesc');
                const cta = document.getElementById('heroPrimaryCta');
                const showcaseImg = document.getElementById('heroShowcaseImg');

                if (badgeWrap) badgeWrap.className = `inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-bold ${slide.badgeClass}`;
                if (badgeText) badgeText.innerHTML = slide.badge;
                if (badgeDot) badgeDot.className = `w-2 h-2 rounded-full ${slide.badgeDot} animate-pulse`;
                if (headline) headline.innerHTML = slide.headlineHtml;
                if (desc) desc.innerHTML = slide.desc;
                if (cta) {
                    const textSpan = cta.querySelector('span:first-child');
                    if (textSpan) textSpan.textContent = slide.ctaText;
                    cta.href = slide.ctaHref;
                }
                if (showcaseImg) showcaseImg.src = slide.image;
                heroSection.className = `relative bg-gradient-to-br ${slide.sectionBg} text-slate-900 border-b border-slate-200 overflow-hidden transition-all duration-700 min-h-[520px] flex items-center`;

                heroDots.forEach((dot, i) => dot.classList.toggle('active', i === heroIndex));
                const slideCounter = document.getElementById('heroSlideCounter');
                if (slideCounter) slideCounter.textContent = `0${heroIndex + 1} / 0${HERO_SLIDES.length}`;
                heroContent.classList.remove('is-switching');
            }, 180);
        }

        function resetHeroTimer() {
            clearInterval(heroTimer);
            heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 6500);
        }

        heroDots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                showHeroSlide(i);
                resetHeroTimer();
            });
        });

        const heroPrev = document.getElementById('heroPrevBtn');
        const heroNext = document.getElementById('heroNextBtn');
        if (heroPrev) heroPrev.addEventListener('click', () => { showHeroSlide(heroIndex - 1); resetHeroTimer(); });
        if (heroNext) heroNext.addEventListener('click', () => { showHeroSlide(heroIndex + 1); resetHeroTimer(); });

        heroSection.addEventListener('mouseenter', () => clearInterval(heroTimer));
        heroSection.addEventListener('mouseleave', resetHeroTimer);
        resetHeroTimer();
    }

    // -------------------------------------------------------------------------
    // 6. Index Page: Law Firm Advisory Need Matcher
    // -------------------------------------------------------------------------
    const NEED_FINDER_DATA = {
        litigation: {
            eyebrow: 'PRACTICE 01 &bull; LITIGATION &amp; TRIBUNAL DEFENSE',
            title: 'Representing Disputes Across Courts, Tribunals &amp; Commissions',
            desc: 'Active representation in Civil, Criminal, Commercial &amp; Corporate disputes, Arbitration, Consumer cases, RERA &amp; Property, IBC, Banking &amp; NI Act Cheque Bounce, Recovery, SARFAESI, DRT, NCLT/NCLAT, NGT, IPR, Labour, PMLA, Narcotics &amp; White-Collar defense.',
            badgeClass: 'bg-blue-100 text-blue-800',
            borderClass: 'border-blue-200',
            btnClass: 'from-blue-700 to-indigo-700',
            link: 'legal-services.html#litigation',
            linkText: 'Explore 9 Litigation Forums',
            chips: ['NCLT / NCLAT (IBC)', 'DRT &amp; SARFAESI', 'NI Act Cheque Bounce', 'RERA &amp; Consumer', 'PMLA &amp; Criminal Defense']
        },
        contracts: {
            eyebrow: 'PRACTICE 01(B) &bull; CONTRACTS, DEEDS &amp; CONVEYANCING',
            title: 'Drafting, Vetting &amp; Executing National &amp; International Agreements',
            desc: 'Comprehensive contract protection across 42 instrument classes: JDA, JVA, M&amp;A, SPA, BOT, Concession, Hospital O&amp;M, PPA, Transmission Service, Master Franchise, BTS Lease Deed, Sale/Conveyance Deed, Gift, Will, Power of Attorney &amp; Tender Documents.',
            badgeClass: 'bg-rose-100 text-rose-800',
            borderClass: 'border-rose-200',
            btnClass: 'from-rose-700 to-pink-700',
            link: 'legal-services.html#contracts',
            linkText: 'Search 42 Contracts Vault',
            chips: ['JDA &amp; Sale Deeds', 'M&amp;A, JVA &amp; SPA', 'BOT &amp; PPA Contracts', 'Franchise &amp; Hotel', 'Will, Gift &amp; POA']
        },
        diligence: {
            eyebrow: 'PRACTICE DESK &bull; INTELLECTUAL PROPERTY RIGHTS (IPR)',
            title: 'IP Clearance, Registrations, Prosecution, Enforcement &amp; Licensing',
            desc: 'Comprehensive Trademark, Copyright, Design &amp; Patent searches, end-to-end applications (Madrid &amp; PCT), FER replies, registry hearings, renewals, cease &amp; desist notices, infringement suits, and IP assignment/licensing agreements.',
            badgeClass: 'bg-purple-100 text-purple-900',
            borderClass: 'border-purple-200',
            btnClass: 'from-purple-700 to-indigo-700',
            link: 'ipr.html',
            linkText: 'Explore Full IPR Practice',
            chips: ['Trademark &amp; FTO Search', 'Applications &amp; Madrid/PCT', 'FER Replies &amp; Hearings', 'Watch &amp; Renewals', 'Infringement &amp; Licensing']
        },
        corporate: {
            eyebrow: 'PRACTICE 02 &bull; CORPORATE LAW &amp; SECRETARIAL PRACTICE',
            title: 'Business Incorporation, ROC / MCA Compliance &amp; Board Governance',
            desc: 'End-to-end setup of Companies, Firms, Societies &amp; Trusts; ROC &amp; MCA statutory filings; facilitating Board Resolutions &amp; disclosures; DPDPA 2023 compliance; Anti-Corruption controls; Crisis Management; CSR &amp; PPP initiatives.',
            badgeClass: 'bg-emerald-100 text-emerald-800',
            borderClass: 'border-emerald-200',
            btnClass: 'from-emerald-700 to-teal-700',
            link: 'corporate-affairs.html',
            linkText: 'Explore Corporate Law Desk',
            chips: ['Pvt Ltd / LLP / Trust', 'ROC &amp; MCA Liaison', 'DPDPA 2023 Data Law', 'Crisis Representation', 'CSR &amp; PPP Advisory']
        },
        realestate: {
            eyebrow: 'PRACTICE 03 &bull; REAL ESTATE &amp; RERA REGULATORY PRACTICE',
            title: 'RERA Project Registration &amp; Multi-Sector Property Clearances',
            desc: 'Legal &amp; regulatory consultancy for Real Estate developments including RERA registrations and obtaining permissions, approvals, NOCs &amp; licenses for Commercial/Residential, Shopping Malls, Hotels, Restaurants, Hospitals &amp; Colleges.',
            badgeClass: 'bg-amber-100 text-amber-800',
            borderClass: 'border-amber-200',
            btnClass: 'from-amber-600 to-orange-600',
            link: 'real-estate.html',
            linkText: 'Explore Real Estate &amp; RERA',
            chips: ['RERA Registration', 'Malls &amp; Townships', 'Hotels &amp; Excise NOCs', 'Hospital &amp; Clinical Act', 'CLU &amp; Fire Clearances']
        },
        edufinance: {
            eyebrow: 'PRACTICES 04 &amp; 05 &bull; EDUCATION LAW &amp; BANKING FINANCE',
            title: 'Institutional Affiliations, Education Franchises &amp; Debt Raising',
            desc: 'Legal/regulatory guidance &amp; franchisee support for opening Schools, Colleges &amp; Higher Studies institutions, alongside corporate debt raising from Banks &amp; Financial Institutions and availing Government Schemes.',
            badgeClass: 'bg-sky-100 text-sky-800',
            borderClass: 'border-sky-200',
            btnClass: 'from-sky-700 to-cyan-600',
            link: 'finance.html',
            linkText: 'Explore Finance &amp; Education',
            chips: ['CBSE / AICTE / UGC', 'School Franchise Agreements', 'Bank Term Loans', 'CGTMSE / Govt Schemes', 'DRT / OTS Advisory']
        }
    };

    const needTabs = document.querySelectorAll('#needSelectorTabs .need-pill-btn');
    const needResultCard = document.getElementById('needResultCard');
    if (needTabs.length && needResultCard) {
        needTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const key = tab.getAttribute('data-need');
                const item = NEED_FINDER_DATA[key];
                if (!item) return;

                needTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const eyebrowEl = document.getElementById('needEyebrow');
                const titleEl = document.getElementById('needTitle');
                const descEl = document.getElementById('needDesc');
                const chipsEl = document.getElementById('needChips');
                const linkEl = document.getElementById('needActionLink');
                const waEl = document.getElementById('needWaLink');

                if (eyebrowEl) {
                    eyebrowEl.innerHTML = item.eyebrow;
                    eyebrowEl.className = `inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${item.badgeClass}`;
                }
                if (titleEl) titleEl.innerHTML = item.title;
                if (descEl) descEl.innerHTML = item.desc;
                if (chipsEl) {
                    chipsEl.innerHTML = item.chips.map(ch =>
                        `<span class="px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-sm font-semibold border border-slate-200">${ch}</span>`
                    ).join('');
                }
                if (linkEl) {
                    linkEl.href = item.link;
                    linkEl.className = `inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r ${item.btnClass} text-white text-sm font-bold shadow-md hover:opacity-95 transition-all`;
                    linkEl.innerHTML = `<span>${item.linkText}</span><span>&rarr;</span>`;
                }
                if (waEl) {
                    waEl.href = `https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(`Hello ICH DIEN SOLUTIONS Chambers, I need legal assistance regarding: ${titleEl ? titleEl.textContent : key}.`)}`;
                }
                needResultCard.className = `mt-8 bg-white rounded-2xl border-2 ${item.borderClass} p-6 sm:p-8 shadow-lg transition-all`;
            });
        });
    }

    // -------------------------------------------------------------------------
    // 7. Law-Firm Feature: Statutory Deadline & Relief Checker (#statutory-checker)
    // -------------------------------------------------------------------------
    const STATUTE_CHECKER_DATA = {
        ni138: {
            act: 'NEGOTIABLE INSTRUMENTS ACT, 1881 (SEC. 138 / 141)',
            title: 'Cheque Bounce Statutory Demand &amp; Criminal Complaint Window',
            clock: '15 Days (Drawer Payment) &rarr; 30 Days (Court Filing)',
            urgency: 'Time-Sensitive Criminal Limitation',
            urgencyBadge: 'bg-rose-100 text-rose-800 border-rose-200',
            steps: [
                'Demand Notice must be issued within 30 days from bank return memo date.',
                'Drawer receives 15 clear days after notice receipt to tender cheque payment.',
                'Criminal complaint under Sec. 138 must be filed before Magistrate within 30 days after the 15-day window expires.',
                'Parallel civil summary recovery (Order 37 CPC) can also be evaluated.'
            ],
            docs: 'Dishonoured Original Cheque, Bank Return Memo, Written Demand Notice &amp; Postal Track Receipt.'
        },
        sarfaesi: {
            act: 'SARFAESI ACT, 2002 &amp; RDB ACT (DRT / DRAT)',
            title: 'Bank Recovery Notice (Sec. 13(2)) &amp; Possession Challenge (Sec. 13(4))',
            clock: '60 Days (Sec. 13(2) Reply) &bull; 45 Days (DRT Sec. 17 Appeal)',
            urgency: 'Asset Protection Critical',
            urgencyBadge: 'bg-amber-100 text-amber-800 border-amber-200',
            steps: [
                'Submit statutory objection/representation under Sec. 13(3A) within the 60-day Sec. 13(2) notice period.',
                'Against symbolic/physical possession or auction notice under Sec. 13(4), file Sec. 17 Securitization Application before DRT within 45 days.',
                'Seek interim stay against e-auction/DM physical possession orders and negotiate One-Time Settlement (OTS).'
            ],
            docs: 'Sanction Letter, Bank Sec. 13(2)/13(4) Notices, Statement of Account &amp; OTS Proposals.'
        },
        ibc: {
            act: 'INSOLVENCY AND BANKRUPTCY CODE, 2016 (NCLT / NCLAT)',
            title: 'IBC Demand Notice (Sec. 8) &amp; Corporate Insolvency (Sec. 7 / 9)',
            clock: '10 Days Strict Reply Window (Operational Debt Dispute)',
            urgency: 'Moratorium &amp; CIRP Risk',
            urgencyBadge: 'bg-blue-100 text-blue-800 border-blue-200',
            steps: [
                'If you receive a Section 8 Form 3/4 Demand Notice, reply within 10 days demonstrating pre-existing dispute or payment.',
                'Minimum default threshold of &#8377;1 Crore applies for NCLT insolvency initiation.',
                'NCLAT statutory appeal against NCLT admission orders generally carries a 30-day limitation period (+15 days max condonation).'
            ],
            docs: 'Form 3 Demand Notice, Contracts/POs, Ledger Statements &amp; Prior Dispute Emails.'
        },
        rera: {
            act: 'RERA ACT, 2016 &amp; CONSUMER PROTECTION ACT',
            title: 'Delayed Possession, Builder-Buyer Refund &amp; RERA Adjudication',
            clock: '60 Days Statutory Appeal Window Before REAT',
            urgency: 'Allottee &amp; Promoter Compliance',
            urgencyBadge: 'bg-amber-100 text-amber-800 border-amber-200',
            steps: [
                'Verify project RERA registration status, sanctioned completion timeline, and 70:30 escrow compliance.',
                'File Section 18 RERA complaint for possession with delayed interest or full refund + compensation.',
                'Against State RERA Authority orders, prefer an appeal before Real Estate Appellate Tribunal (REAT) within 60 days.'
            ],
            docs: 'Allotment Letter, Builder-Buyer Agreement, Payment Receipts &amp; Possession Correspondence.'
        },
        arbitration: {
            act: 'ARBITRATION &amp; CONCILIATION ACT, 1996',
            title: 'Interim Injunction (Sec. 9), Arbitrator Appointment (Sec. 11) &amp; Sec. 34 Challenge',
            clock: '3 Months (+ 30 Days Max) to Set Aside Arbitral Award',
            urgency: 'Strict Condonation Cap',
            urgencyBadge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
            steps: [
                'Before or during arbitration, seek urgent interim protection under Sec. 9 (Court) or Sec. 17 (Tribunal).',
                'Challenge a domestic arbitral award under Sec. 34 strictly within 3 months from receipt (maximum 30-day further condonation only on sufficient cause).',
                'Commercial execution or enforcement petitions are pursued under Sec. 36.'
            ],
            docs: 'Signed Contract Arbitration Clause, Invocation Notice (Sec. 21), Claims &amp; Impugned Award.'
        },
        criminal: {
            act: 'CRIMINAL PROCEDURE, PMLA, NDPS &amp; WHITE-COLLAR DEFENSE',
            title: 'Anticipatory Bail, Quashing Petitions, PMLA Attachment &amp; ED Summons',
            clock: 'Immediate Urgent Filing Before Sessions / High Court / Tribunal',
            urgency: 'Personal Liberty &amp; Asset Preservation',
            urgencyBadge: 'bg-rose-100 text-rose-800 border-rose-200',
            steps: [
                'Evaluate immediate anticipatory bail or regular bail relief alongside High Court FIR/chargesheet quashing petitions.',
                'In Enforcement Directorate (ED) / PMLA matters, respond to Provisional Attachment Orders (PAO) before Adjudicating Authority &amp; PMLA Appellate Tribunal.',
                'Coordinate multi-forum white-collar, regulatory, and Narcotics (NDPS) defense strategies.'
            ],
            docs: 'FIR / Complaint Copy, Summons / Notices, PAO / Attachment Order &amp; Identity/Financial Records.'
        }
    };

    const statuteButtons = document.querySelectorAll('#statuteSelectorList .statute-pill-btn');
    if (statuteButtons.length) {
        statuteButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-statute');
                const data = STATUTE_CHECKER_DATA[key];
                if (!data) return;

                statuteButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const actEl = document.getElementById('statuteActLabel');
                const titleEl = document.getElementById('statuteTitle');
                const clockEl = document.getElementById('statuteClock');
                const badgeEl = document.getElementById('statuteUrgencyBadge');
                const stepsEl = document.getElementById('statuteSteps');
                const docsEl = document.getElementById('statuteDocs');
                const waBtn = document.getElementById('statuteWaBtn');

                if (actEl) actEl.innerHTML = data.act;
                if (titleEl) titleEl.innerHTML = data.title;
                if (clockEl) clockEl.innerHTML = data.clock;
                if (badgeEl) {
                    badgeEl.innerHTML = data.urgency;
                    badgeEl.className = `inline-block px-3 py-1 rounded-full text-xs font-bold border ${data.urgencyBadge}`;
                }
                if (stepsEl) {
                    stepsEl.innerHTML = data.steps.map((s, idx) => `
                        <li class="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                            <span class="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">${idx + 1}</span>
                            <span>${s}</span>
                        </li>
                    `).join('');
                }
                if (docsEl) docsEl.innerHTML = data.docs;
                if (waBtn) {
                    waBtn.href = `https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(`Urgent Legal Inquiry (${btn.textContent.trim()}): Please advise on filing deadlines and representation.`)}`;
                }
            });
        });
    }

    // -------------------------------------------------------------------------
    // 8. Index Page: "Jurisprudence & Legal Strategy" Whitepaper Slider
    // -------------------------------------------------------------------------
    const BIG_IDEA_SLIDES = [
        {
            tag: 'LITIGATION &amp; TRIBUNAL STRATEGY',
            tagClass: 'bg-rose-100 text-rose-800 border-rose-200',
            dotClass: 'bg-rose-600',
            title: 'Decisive advocacy across overlapping courts &amp; regulatory tribunals',
            desc: 'Complex commercial disputes frequently trigger parallel proceedings before High Courts, NCLT (IBC), DRT (SARFAESI), RERA, and Arbitration tribunals. Discover how unified multi-forum pleadings protect liberty, assets, and commercial continuity.',
            linkText: 'Explore Litigation Forums',
            linkHref: 'legal-services.html#litigation',
            img: 'assets/images/courtroom-advocacy.jpg'
        },
        {
            tag: 'CONVEYANCING &amp; CONTRACT RISK SHIELD',
            tagClass: 'bg-blue-100 text-blue-800 border-blue-200',
            dotClass: 'bg-blue-600',
            title: 'Preventing litigation before execution through airtight deeds',
            desc: 'Ambiguity in Joint Development Agreements (JDA), Share Purchase Agreements (SPA), Concession contracts, or BTS Lease Deeds fuels years of court battles. Explore our 42-category vetting protocols designed for strict Indian enforceability.',
            linkText: 'Inspect 42 Contracts Vault',
            linkHref: 'legal-services.html#contracts',
            img: 'assets/images/contract-signing.jpg'
        },
        {
            tag: 'CORPORATE GOVERNANCE &amp; DPDPA 2023',
            tagClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
            dotClass: 'bg-emerald-600',
            title: 'Board resolutions, MCA disclosures &amp; Digital Personal Data compliance',
            desc: 'From seamless incorporation of companies, firms, societies, and trusts to ROC/MCA filings, crisis management, anti-corruption controls, and DPDPA 2023 readiness — safeguard directors against statutory penalties.',
            linkText: 'View Corporate Governance',
            linkHref: 'corporate-affairs.html#governance',
            img: 'assets/images/corporate-governance.jpg'
        },
        {
            tag: 'RERA, PROPERTY DILIGENCE &amp; INFRASTRUCTURE',
            tagClass: 'bg-amber-100 text-amber-800 border-amber-200',
            dotClass: 'bg-amber-600',
            title: 'Synchronizing 30-year title due diligence with RERA &amp; municipal NOCs',
            desc: 'Verifying property chains before capital deployment and coordinating RERA registrations, fire/pollution clearances, and licenses for commercial malls, hotels, hospitals, and educational campuses across India.',
            linkText: 'Explore Real Estate Law',
            linkHref: 'real-estate.html',
            img: 'assets/images/real-estate-rera.jpg'
        }
    ];

    const bigIdeaPrev = document.getElementById('bigIdeaPrev');
    const bigIdeaNext = document.getElementById('bigIdeaNext');
    if (bigIdeaPrev && bigIdeaNext) {
        let bigIdeaIdx = 0;

        function updateBigIdea(idx) {
            bigIdeaIdx = (idx + BIG_IDEA_SLIDES.length) % BIG_IDEA_SLIDES.length;
            const s = BIG_IDEA_SLIDES[bigIdeaIdx];
            const tagEl = document.getElementById('bigIdeaTag');
            const titleEl = document.getElementById('bigIdeaTitle');
            const descEl = document.getElementById('bigIdeaDesc');
            const linkEl = document.getElementById('bigIdeaLink');
            const counterEl = document.getElementById('bigIdeaCounter');
            const bgEl = document.getElementById('bigIdeaBg');

            if (tagEl) {
                tagEl.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-extrabold uppercase tracking-widest border block mb-3 w-fit ${s.tagClass}`;
                tagEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full ${s.dotClass}"></span> ${s.tag}`;
            }
            if (titleEl) titleEl.innerHTML = s.title;
            if (descEl) descEl.innerHTML = s.desc;
            if (linkEl) {
                linkEl.href = s.linkHref;
                const span = linkEl.querySelector('span:first-child');
                if (span) span.textContent = s.linkText;
            }
            if (counterEl) counterEl.textContent = `0${bigIdeaIdx + 1} / 0${BIG_IDEA_SLIDES.length}`;
            if (bgEl) bgEl.style.backgroundImage = `url('${s.img}')`;
        }

        bigIdeaPrev.addEventListener('click', () => updateBigIdea(bigIdeaIdx - 1));
        bigIdeaNext.addEventListener('click', () => updateBigIdea(bigIdeaIdx + 1));
    }

    // -------------------------------------------------------------------------
    // 9. Index Page: Dynamic Case Precedents & Practice Briefs Tabs
    // -------------------------------------------------------------------------
    const insightsTabs = document.querySelectorAll('.insights-tab-btn');
    const insightsData = [
        {
            tag: 'COURTS &amp; TRIBUNALS',
            badge1: 'bg-blue-100 text-blue-800',
            play1: 'bg-blue-700 group-hover:bg-blue-800',
            link1: 'legal-services.html#litigation',
            linkText1: 'Explore Litigation Forums',
            linkClass1: 'text-blue-700',
            title: 'Multi-forum advocacy across High Courts, NCLT, DRT, RERA &amp; Arbitration',
            desc: 'Comprehensive representation spanning Civil, Criminal, IBC insolvency, SARFAESI recovery, NI Act cheque bounce, NGT, PMLA &amp; white-collar matters.',
            img: 'assets/images/courtroom-advocacy.jpg',

            tag2: 'CONTRACTS &amp; DUE DILIGENCE',
            badge2: 'bg-rose-100 text-rose-800',
            play2: 'bg-rose-700 group-hover:bg-rose-800',
            link2: 'legal-services.html#contracts',
            linkText2: 'Browse 42 Contracts Vault',
            linkClass2: 'text-rose-700',
            title2: 'Drafting &amp; vetting JDA, M&amp;A, SPA, BOT, Franchise &amp; Property Deeds',
            desc2: 'Transactional security backed by 30-year property due diligence, entity compliance reports, IPR enforcement, and municipal liaison.',
            img2: 'assets/images/contract-signing.jpg'
        },
        {
            tag: 'CORPORATE GOVERNANCE',
            badge1: 'bg-emerald-100 text-emerald-800',
            play1: 'bg-emerald-700 group-hover:bg-emerald-800',
            link1: 'corporate-affairs.html#incorporation',
            linkText1: 'Explore Business Incorporation',
            linkClass1: 'text-emerald-700',
            title: 'Setting up Companies, Firms, Societies &amp; Trusts under ROC / MCA norms',
            desc: 'Seamless entity incorporation, SPICe+ execution, statutory compliance calendars, and regulatory liaison with ROC &amp; MCA.',
            img: 'assets/images/corporate-governance.jpg',

            tag2: 'DPDPA, CSR &amp; BOARD DESK',
            badge2: 'bg-teal-100 text-teal-800',
            play2: 'bg-teal-700 group-hover:bg-teal-800',
            link2: 'corporate-affairs.html#governance',
            linkText2: 'View Secretarial &amp; DPDPA',
            linkClass2: 'text-teal-700',
            title2: 'Board resolutions, DPDPA compliance, crisis defense &amp; CSR/PPP',
            desc2: 'Official board disclosures aligned with statutory rules, anti-corruption frameworks, external representations &amp; compounding.',
            img2: 'assets/images/hero-chambers.jpg'
        },
        {
            tag: 'RERA REGISTRATIONS',
            badge1: 'bg-amber-100 text-amber-800',
            play1: 'bg-amber-600 group-hover:bg-amber-700',
            link1: 'real-estate.html#rera',
            linkText1: 'Explore RERA Compliance',
            linkClass1: 'text-amber-700',
            title: 'RERA project registration, 70:30 escrow audits &amp; REAT advocacy',
            desc: 'Turnkey regulatory guidance for promoters &amp; developers across RERA registrations, QPR submissions, and possession disputes.',
            img: 'assets/images/real-estate-rera.jpg',

            tag2: 'PERMISSIONS &amp; NOCs',
            badge2: 'bg-orange-100 text-orange-800',
            play2: 'bg-orange-600 group-hover:bg-orange-700',
            link2: 'real-estate.html#assets',
            linkText2: 'View Asset Clearances',
            linkClass2: 'text-orange-700',
            title2: 'Clearances for Malls, Hotels, Restaurants, Hospitals &amp; Colleges',
            desc2: 'Coordinated liaison for municipal permissions, CLU conversions, fire NOCs, pollution consents &amp; sector licenses.',
            img2: 'assets/images/contract-signing.jpg'
        },
        {
            tag: 'IP CLEARANCE &amp; FILINGS',
            badge1: 'bg-purple-100 text-purple-900',
            play1: 'bg-purple-700 group-hover:bg-purple-800',
            link1: 'ipr.html#ipr-pillars',
            linkText1: 'Explore 6 IPR Pillars',
            linkClass1: 'text-purple-800',
            title: 'IP clearance searches, Trademarks, Copyrights, Designs &amp; Patents',
            desc: 'Comprehensive trademark availability &amp; FTO searches, domestic/Madrid/PCT applications, FER replies &amp; registry hearings.',
            img: 'assets/images/contract-signing.jpg',

            tag2: 'ENFORCEMENT &amp; LICENSING',
            badge2: 'bg-violet-100 text-violet-900',
            play2: 'bg-violet-700 group-hover:bg-violet-800',
            link2: 'ipr.html#ipr-navigator',
            linkText2: 'Open IPR Service Matrix',
            linkClass2: 'text-violet-800',
            title2: 'Portfolio renewals, infringement injunctions, assignments &amp; NDAs',
            desc2: 'Statutory renewal tracking, cease &amp; desist notices, passing-off suits, marketplace takedowns &amp; IP commercialization deeds.',
            img2: 'assets/images/courtroom-advocacy.jpg'
        },
        {
            tag: 'EDUCATION INSTITUTIONS',
            badge1: 'bg-indigo-100 text-indigo-800',
            play1: 'bg-indigo-700 group-hover:bg-indigo-800',
            link1: 'education.html#school-setup',
            linkText1: 'Explore School &amp; College Setup',
            linkClass1: 'text-indigo-700',
            title: 'Legal &amp; regulatory setup for Schools, Colleges &amp; Higher Studies',
            desc: 'Trust/Society incorporation, State Essentiality Certificates, CBSE/ICSE affiliations, and AICTE, BCI, PCI &amp; UGC dossiers.',
            img: 'assets/images/education-finance.jpg',

            tag2: 'FRANCHISE STRUCTURING',
            badge2: 'bg-violet-100 text-violet-800',
            play2: 'bg-violet-700 group-hover:bg-violet-800',
            link2: 'education.html#edu-roadmap',
            linkText2: 'View Approval Roadmap',
            linkClass2: 'text-violet-700',
            title2: 'Master Franchise &amp; unit agreements for premier academic brands',
            desc2: 'Vetting territorial exclusivity, royalty structures, brand protection &amp; Built-to-Suit campus leases.',
            img2: 'assets/images/contract-signing.jpg'
        },
        {
            tag: 'BANK DEBT &amp; TERM LOANS',
            badge1: 'bg-sky-100 text-sky-800',
            play1: 'bg-sky-700 group-hover:bg-sky-800',
            link1: 'finance.html#debt',
            linkText1: 'Explore Corporate Finance',
            linkClass1: 'text-sky-700',
            title: 'Structuring term loans, working capital &amp; mortgage documentation',
            desc: 'Advising corporates &amp; firms on debt syndication from Banks &amp; Financial Institutions, CMA readiness &amp; CHG-1 filings.',
            img: 'assets/images/hero-chambers.jpg',

            tag2: 'GOVT SCHEMES &amp; OTS',
            badge2: 'bg-emerald-100 text-emerald-800',
            play2: 'bg-emerald-600 group-hover:bg-emerald-700',
            link2: 'finance.html#mandate-builder',
            linkText2: 'Open Mandate Builder',
            linkClass2: 'text-emerald-700',
            title2: 'Availing Government Schemes (CGTMSE, PLI) &amp; DRT OTS settlements',
            desc2: 'Eligibility mapping for central/state subsidy incentives alongside structured One-Time Settlement negotiations.',
            img2: 'assets/images/corporate-governance.jpg'
        }
    ];

    if (insightsTabs.length) {
        insightsTabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                insightsTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const data = insightsData[index] || insightsData[0];
                const cardsContainer = document.getElementById('insightsCardsContainer');
                if (!cardsContainer) return;
                const cards = cardsContainer.querySelectorAll('.insight-card-item');
                if (cards.length < 2) return;

                const img1 = cards[0].querySelector('img');
                const tag1 = cards[0].querySelector('.insight-tag');
                const h1 = cards[0].querySelector('h4');
                const p1 = cards[0].querySelector('p');
                const a1 = cards[0].querySelector('.insight-link');
                const imgLink1 = cards[0].querySelector('a');
                const play1 = cards[0].querySelector('.insight-play-btn');

                if (img1) img1.src = data.img;
                if (imgLink1) imgLink1.href = data.link1;
                if (tag1) {
                    tag1.innerHTML = data.tag;
                    tag1.className = `insight-tag inline-block px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${data.badge1}`;
                }
                if (h1) h1.innerHTML = data.title;
                if (p1) p1.innerHTML = data.desc;
                if (a1) {
                    a1.href = data.link1;
                    a1.innerHTML = `${data.linkText1} &rarr;`;
                    a1.className = `insight-link text-sm font-bold flex items-center gap-1 hover:underline pt-1 ${data.linkClass1}`;
                }
                if (play1) play1.className = `insight-play-btn w-12 h-12 rounded-full text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-all ${data.play1}`;

                const img2 = cards[1].querySelector('img');
                const tag2 = cards[1].querySelector('.insight-tag');
                const h2 = cards[1].querySelector('h4');
                const p2 = cards[1].querySelector('p');
                const a2 = cards[1].querySelector('.insight-link');
                const imgLink2 = cards[1].querySelector('a');
                const play2 = cards[1].querySelector('.insight-play-btn');

                if (img2) img2.src = data.img2;
                if (imgLink2) imgLink2.href = data.link2;
                if (tag2) {
                    tag2.innerHTML = data.tag2;
                    tag2.className = `insight-tag inline-block px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${data.badge2}`;
                }
                if (h2) h2.innerHTML = data.title2;
                if (p2) p2.innerHTML = data.desc2;
                if (a2) {
                    a2.href = data.link2;
                    a2.innerHTML = `${data.linkText2} &rarr;`;
                    a2.className = `insight-link text-sm font-bold flex items-center gap-1 hover:underline pt-1 ${data.linkClass2}`;
                }
                if (play2) play2.className = `insight-play-btn w-12 h-12 rounded-full text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-all ${data.play2}`;
            });
        });
    }

    // -------------------------------------------------------------------------
    // 10. Legal Services: Contracts Search, Category Filters & Scope Modal
    // -------------------------------------------------------------------------
    const contractSearchInput = document.getElementById('contractSearch');
    const contractCards = document.querySelectorAll('.contract-card');
    const filterButtons = document.querySelectorAll('.contract-filter-btn');
    const contractCountBadge = document.getElementById('contractCountBadge');
    const contractsEmptyState = document.getElementById('contractsEmptyState');
    const resetContractsBtn = document.getElementById('resetContractsBtn');

    function filterContracts() {
        if (!contractCards.length) return;

        const query = (contractSearchInput ? contractSearchInput.value : '').toLowerCase().trim();
        const activeFilterBtn = document.querySelector('.contract-filter-btn.active');
        const activeCategory = activeFilterBtn ? activeFilterBtn.getAttribute('data-category') : 'all';

        let visibleCount = 0;

        contractCards.forEach(card => {
            const title = (card.getAttribute('data-title') || '').toLowerCase();
            const category = card.getAttribute('data-category') || '';
            const tags = (card.getAttribute('data-tags') || '').toLowerCase();
            const desc = (card.getAttribute('data-desc') || '').toLowerCase();

            const matchesQuery = query === '' || title.includes(query) || tags.includes(query) || desc.includes(query);
            const matchesCategory = activeCategory === 'all' || category === activeCategory;

            if (matchesQuery && matchesCategory) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (contractCountBadge) {
            contractCountBadge.textContent = `${visibleCount} Document${visibleCount === 1 ? '' : 's'} Available`;
        }
        if (contractsEmptyState) {
            contractsEmptyState.classList.toggle('hidden', visibleCount > 0);
        }
    }

    if (contractCards.length) {
        filterContracts();
    }

    if (contractSearchInput) {
        contractSearchInput.addEventListener('input', filterContracts);
    }

    if (filterButtons.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterContracts();
            });
        });
    }

    if (resetContractsBtn) {
        resetContractsBtn.addEventListener('click', () => {
            if (contractSearchInput) contractSearchInput.value = '';
            filterButtons.forEach(b => b.classList.toggle('active', b.getAttribute('data-category') === 'all'));
            filterContracts();
        });
    }

    const contractModal = document.getElementById('contractModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDesc = document.getElementById('modalDesc');
    const modalScope = document.getElementById('modalScope');
    const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (contractModal) {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-modal-contract]');
            if (trigger) {
                const card = trigger.closest('.contract-card');
                if (card) {
                    const title = card.getAttribute('data-title') || 'Contract Review';
                    const category = card.getAttribute('data-category-label') || 'Legal Agreement';
                    const desc = card.getAttribute('data-desc') || 'Comprehensive drafting, vetting, and dispute mitigation clauses tailored for statutory enforceability.';
                    const scope = card.getAttribute('data-scope') || 'Standard scope includes risk assessment, dispute resolution, governing law, and indemnification safeguards.';

                    if (modalTitle) modalTitle.textContent = title;
                    if (modalCategory) modalCategory.textContent = category;
                    if (modalDesc) modalDesc.textContent = desc;
                    if (modalScope) modalScope.textContent = scope;

                    if (modalWhatsappBtn) {
                        const message = encodeURIComponent(`Hello ICH DIEN SOLUTIONS Chambers, I want to inquire regarding drafting/vetting of "${title}". Please advise.`);
                        modalWhatsappBtn.href = `https://wa.me/${COMPANY_PHONE}?text=${message}`;
                    }

                    contractModal.classList.add('active');
                }
            }
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => contractModal.classList.remove('active'));
        }
        contractModal.addEventListener('click', (e) => {
            if (e.target === contractModal) contractModal.classList.remove('active');
        });
    }

    // -------------------------------------------------------------------------
    // 11. Module Interactive Switchers (Corporate, Real Estate, Education, Finance)
    // -------------------------------------------------------------------------
    document.querySelectorAll('[data-tab-group]').forEach(group => {
        const groupName = group.getAttribute('data-tab-group');
        const triggers = group.querySelectorAll('[data-tab-target]');
        const panels = document.querySelectorAll(`[data-tab-panel="${groupName}"]`);

        triggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const targetId = trigger.getAttribute('data-tab-target');
                triggers.forEach(t => {
                    t.classList.remove('active', 'bg-blue-700', 'text-white', 'shadow-md');
                    t.classList.add('bg-white', 'text-slate-700');
                });
                trigger.classList.add('active', 'bg-blue-700', 'text-white', 'shadow-md');
                trigger.classList.remove('bg-white', 'text-slate-700');

                panels.forEach(panel => {
                    panel.classList.toggle('hidden', panel.getAttribute('data-panel-id') !== targetId);
                });
            });
        });
    });

    // Interactive Finance Mandate Builder (finance.html)
    const financeBuilderForm = document.getElementById('financeMandateForm');
    if (financeBuilderForm) {
        const updateFinanceSummary = () => {
            const facility = document.getElementById('finFacility')?.value || 'Project Term Loan';
            const ticket = document.getElementById('finTicket')?.value || '₹2 Cr – ₹15 Cr';
            const entity = document.getElementById('finEntity')?.value || 'Private Limited / Corporate';
            const output = document.getElementById('finChecklistOutput');
            const waBtn = document.getElementById('finWaSend');

            const checklistMap = {
                'Project Term Loan': ['Detailed Project Report (DPR) & Capex Phasing', 'CMA Data Projections & DSCR Sensitivity', '30-Yr Land Title / Collateral Valuation Dossier', 'Term Loan Facility & Mortgage Security Documentation'],
                'Working Capital (CC/OD/LC/BG)': ['Audited Financials (Past 3 Years) & Stock Statement', 'Operating Cycle & Drawing Power Calibration', 'Existing Sanction Letter Legal & Covenant Review', 'Non-Fund (LC/BG) Margin & Charge Filing (CHG-1)'],
                'Government Subsidy / Credit Scheme': ['MSME / Udyam / Industrial Policy Eligibility Check', 'CGTMSE / MUDRA / PLI / State Subsidy Application', 'Lender Portal Registration & Compliance Tracking', 'Auditor Utilization Certificate Compilation'],
                'Debt Restructuring / OTS Settlement': ['NPA Account Stress Diagnostic & Valuation', 'One-Time Settlement (OTS) Offer & Legal Structuring', 'Consortium / DRT / SARFAESI Negotiation Brief', 'CHG-4 Charge Satisfaction & Release Deeds Post-OTS']
            };

            if (output) {
                const list = checklistMap[facility] || checklistMap['Project Term Loan'];
                output.innerHTML = list.map(item => `
                    <li class="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <span class="w-5 h-5 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs mt-0.5 flex-shrink-0">&check;</span>
                        <span>${item}</span>
                    </li>
                `).join('');
            }
            if (waBtn) {
                const msg = `Hello ICH DIEN SOLUTIONS,%0A%0AI would like Banking & Finance Advisory:%0A• Entity Type: ${encodeURIComponent(entity)}%0A• Facility Needed: ${encodeURIComponent(facility)}%0A• Target Funding: ${encodeURIComponent(ticket)}%0A%0APlease advise on bank structuring, security deeds, and schemes.`;
                waBtn.href = `https://wa.me/${COMPANY_PHONE}?text=${msg}`;
            }
        };

        financeBuilderForm.addEventListener('change', updateFinanceSummary);
        updateFinanceSummary();
    }

    // -------------------------------------------------------------------------
    // 12. Interactive 4-Stage Chambers Engagement Protocol
    // -------------------------------------------------------------------------
    const PROCESS_STAGE_DATA = {
        triage: {
            badge: 'STAGE 01 &bull; INTAKE &amp; CONFLICT VERIFICATION',
            title: 'Confidential Case Review, Document Scrutiny &amp; Jurisdiction Check',
            desc: 'Every matter begins with a thorough review of primary documents — legal notices, FIRs, agreements, property chains, RERA filings, or financial sanctions — to verify limitation deadlines and statutory venue.',
            deliverables: ['Limitation &amp; Forum Mapping', 'Conflict-of-Interest Clearance', 'Urgent Interim Relief Check']
        },
        strategy: {
            badge: 'STAGE 02 &bull; NOTICE DRAFTING &amp; LEGAL STRATEGY',
            title: 'Written Legal Opinion, Statutory Notices &amp; Risk Matrix',
            desc: 'Our counsel prepares structured pleadings, Sec. 138 / IBC Sec. 8 / SARFAESI objections, due diligence reports, or contract redline markups tailored to safeguard client assets and rights.',
            deliverables: ['Statutory Notices / Replies', 'Written Title or Risk Report', 'Clause-by-Clause Contract Redlines']
        },
        execution: {
            badge: 'STAGE 03 &bull; COURT ADVOCACY &amp; REGULATORY LIAISON',
            title: 'Pleadings, Court Appearances &amp; Authority Representations',
            desc: 'Active representation before High Courts, NCLT/NCLAT, DRT/DRAT, RERA, NGT, Arbitral Tribunals, and liaison with ROC/MCA, Municipal Corporations &amp; Education/Finance regulators.',
            deliverables: ['Court Petitions &amp; Oral Advocacy', 'ROC / RERA / Municipal Liaison', 'Milestone Matter Updates']
        },
        closure: {
            badge: 'STAGE 04 &bull; EXECUTION, COMPLIANCE &amp; POST-ORDER CLOSURE',
            title: 'Decree Execution, Deed Registration &amp; Ongoing Statutory Standing',
            desc: 'We stay engaged through execution petitions, Sub-Registrar conveyance deed registration, CHG-4 charge releases, RERA QPR filings, and ongoing corporate secretarial governance.',
            deliverables: ['Order Execution &amp; Settlement Deeds', 'Registered Conveyancing &amp; NOCs', 'Annual Compliance Standing']
        }
    };

    const processBtns = document.querySelectorAll('#chambersProcessSteps .process-step-btn');
    const processRailFill = document.getElementById('processProgressFill');
    const processStepPct = { triage: '25%', strategy: '50%', execution: '75%', closure: '100%' };
    if (processBtns.length) {
        processBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-step');
                const data = PROCESS_STAGE_DATA[key];
                if (!data) return;

                processBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (processRailFill && processStepPct[key]) {
                    processRailFill.style.width = processStepPct[key];
                }

                const bEl = document.getElementById('processStageBadge');
                const tEl = document.getElementById('processStageTitle');
                const dEl = document.getElementById('processStageDesc');
                const listEl = document.getElementById('processStageDeliverables');

                if (bEl) bEl.innerHTML = data.badge;
                if (tEl) tEl.innerHTML = data.title;
                if (dEl) dEl.innerHTML = data.desc;
                if (listEl) {
                    listEl.innerHTML = data.deliverables.map(item =>
                        `<span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-sm font-semibold">&check; ${item}</span>`
                    ).join('');
                }
            });
        });
    }

    // -------------------------------------------------------------------------
    // 13. Legal FAQ Accordion (#legalFaqList)
    // -------------------------------------------------------------------------
    const faqTriggers = document.querySelectorAll('#legalFaqList .faq-trigger');
    if (faqTriggers.length) {
        faqTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const item = trigger.closest('.faq-item');
                const panel = item ? item.querySelector('.faq-body') : null;
                if (!item || !panel) return;

                const isOpen = item.classList.contains('open');
                document.querySelectorAll('#legalFaqList .faq-item.open').forEach(openItem => {
                    openItem.classList.remove('open');
                    openItem.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
                    openItem.querySelector('.faq-body')?.classList.add('hidden');
                });

                if (!isOpen) {
                    item.classList.add('open');
                    trigger.setAttribute('aria-expanded', 'true');
                    panel.classList.remove('hidden');
                }
            });
        });
    }

    // -------------------------------------------------------------------------
    // 14. Subtle Scroll Reveal Observer
    // -------------------------------------------------------------------------
    const revealEls = document.querySelectorAll('.reveal-fade');
    if (revealEls.length && 'IntersectionObserver' in window) {
        revealEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.92) {
                el.classList.add('will-reveal');
            }
        });
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        document.querySelectorAll('.reveal-fade.will-reveal').forEach(el => observer.observe(el));
    }
});
