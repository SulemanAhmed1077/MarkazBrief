// ========== DATA DEFINITIONS (Updated with Today's Rates) ==========

let tickerData = [
    { symbol: 'KSE-100', value: 118450, change: 0.42, up: true },
    { symbol: 'KSE-30', value: 36250, change: 0.38, up: true },
    { symbol: 'USD/PKR', value: 278.75, change: -0.10, up: false },
    { symbol: 'EUR/PKR', value: 301.50, change: 0.05, up: true },
    { symbol: 'Gold/oz', value: 4496, change: 0.80, up: true }, // Updated Rate
    { symbol: 'Brent Crude', value: 92.70, change: -1.20, up: false }, // Updated Rate
    { symbol: 'Silver/oz', value: 29.45, change: 0.55, up: true },
    { symbol: 'Bitcoin', value: 67500, change: 2.35, up: true },
];

let marketCardsData = [
    { title: 'GOLD', price: 4496, unit: 'per Troy oz', pkrPrice: 301500, change: 0.80, up: true, type: 'gold', sparkline: [65, 72, 68, 75, 80, 78, 85, 82, 88, 90] },
    { title: 'CRUDE OIL', price: 92.70, unit: 'per Barrel (Brent)', pkrPrice: 21875, change: -1.20, up: false, type: 'oil', sparkline: [80, 78, 75, 72, 70, 68, 72, 65, 62, 60] },
    { title: 'PSX INDEX', price: 171175.51, unit: 'KSE-100 Index', pkrPrice: 210, change: 0.42, up: true, type: 'psx', sparkline: [50, 55, 52, 58, 62, 60, 65, 70, 68, 75] },
    { title: 'USD/PKR', price: 278.75, unit: 'Interbank Rate', pkrPrice: 279.00, change: -0.10, up: false, type: 'forex', sparkline: [70, 72, 68, 65, 62, 60, 58, 55, 52, 50] }
];

let forexData = [
    { pair: 'USD/PKR', bid: 278.70, ask: 278.80, change: -0.10, up: false },
    { pair: 'EUR/PKR', bid: 301.40, ask: 301.60, change: 0.05, up: true },
    { pair: 'GBP/PKR', bid: 351.20, ask: 351.50, change: 0.15, up: true },
    { pair: 'SAR/PKR', bid: 74.30, ask: 74.35, change: -0.05, up: false },
    { pair: 'AED/PKR', bid: 75.90, ask: 75.95, change: -0.08, up: false },
    { pair: 'CNY/PKR', bid: 38.40, ask: 38.45, change: 0.02, up: true },
];

const ipoData = {
    active: [
        { name: 'National Bank Technology', sector: 'Banking/Tech', priceBand: 'Rs 34 - 38', dates: '3-10 June 2026', shares: '50M' },
        { name: 'Pak Cloud Services', sector: 'Technology', priceBand: 'Rs 22 - 26', dates: '5-12 June 2026', shares: '30M' },
        { name: 'Green Energy Pakistan', sector: 'Energy', priceBand: 'Rs 18 - 22', dates: '4-11 June 2026', shares: '75M' },
    ],
    upcoming: [
        { name: 'Digital Payments Ltd', sector: 'Fintech', priceBand: 'Rs 45 - 52', dates: '15-22 June 2026', shares: '25M' },
        { name: 'AgriTech Solutions', sector: 'Agriculture', priceBand: 'Rs 12 - 15', dates: '20-27 June 2026', shares: '100M' },
        { name: 'Metro Logistics', sector: 'Logistics', priceBand: 'Rs 28 - 32', dates: '25 June - 2 July 2026', shares: '40M' },
        { name: 'Healthcare Plus', sector: 'Healthcare', priceBand: 'Rs 55 - 62', dates: '28 June - 5 July 2026', shares: '20M' },
    ],
    closed: [
        { name: 'Silicon Valley Pak', sector: 'Technology', priceBand: 'Rs 40 - 45', listedAt: 'Rs 52', gain: '+15.5%' },
        { name: 'Solar Energy Corp', sector: 'Energy', priceBand: 'Rs 25 - 30', listedAt: 'Rs 28', gain: '-6.7%' },
    ]
};

const impactNews = [
    { title: 'SBP maintains policy rate at 12.5% amid easing inflation concerns', source: 'State Bank of Pakistan', time: '2 hours ago', impact: 'high', affectedSectors: ['Banking', 'Auto', 'Real Estate'], sentiment: 'bullish', description: 'Central bank holds rates steady, signaling confidence in economic stability. Banking stocks expected to see increased activity.' },
    { title: 'Government announces Rs 500bn infrastructure development package', source: 'Ministry of Planning', time: '4 hours ago', impact: 'high', affectedSectors: ['Cement', 'Steel', 'Construction'], sentiment: 'bullish', description: 'Major infrastructure push expected to boost cement and steel sector demand significantly over next 18 months.' },
    { title: 'IMF mission arrives for 3rd review of bailout program', source: 'Finance Ministry', time: '5 hours ago', impact: 'medium', affectedSectors: ['Energy', 'Banking', 'Fertilizer'], sentiment: 'neutral', description: 'Successful review critical for release of $700M tranche. Positive outcome expected based on preliminary discussions.' },
    { title: 'Engro Fertilizers announces record dividend of Rs 35/share', source: 'PSX Notification', time: '6 hours ago', impact: 'medium', affectedSectors: ['Fertilizer'], sentiment: 'bullish', description: 'Board approves highest ever dividend payout. Stock expected to remain in focus during upcoming session.' },
    { title: 'Oil prices fall 2% on OPEC+ production increase decision', source: 'International Markets', time: '8 hours ago', impact: 'medium', affectedSectors: ['Oil & Gas', 'Power', 'Aviation'], sentiment: 'mixed', description: 'Crude oil decline positive for oil-importing nations. Pakistan aviation and power sectors may benefit from lower costs.' },
    { title: 'FBR extends tax filing deadline, waives late fees for SMEs', source: 'Federal Board of Revenue', time: '10 hours ago', impact: 'low', affectedSectors: ['SME Sector'], sentiment: 'bullish', description: 'Relief measure expected to improve compliance rates. Positive sentiment for small-cap stocks in manufacturing sector.' }
];

let topGainers = [
    { symbol: 'ENGRO', name: 'Engro Corporation', price: 285.50, change: 7.45 },
    { symbol: 'HBL', name: 'Habib Bank Ltd', price: 142.80, change: 4.20 },
    { symbol: 'LUCK', name: 'Lucky Cement', price: 892.00, change: 3.85 },
    { symbol: 'MCB', name: 'MCB Bank', price: 198.25, change: 2.90 },
];

let topLosers = [
    { symbol: 'OGDC', name: 'Oil & Gas Dev', price: 125.40, change: -4.15 },
    { symbol: 'PPL', name: 'Pakistan Petroleum', price: 98.75, change: -3.25 },
    { symbol: 'POL', name: 'Pakistan Oilfields', price: 425.00, change: -2.80 },
    { symbol: 'NBP', name: 'National Bank', price: 68.50, change: -2.15 },
];

// ========== HELPER FUNCTIONS ==========

function formatNumber(num) {
    return num.toLocaleString('en-US');
}

function simulateDataChange() {
    // Logic: User requested $2-$3 fluctuation for commodities
    const getDollarFluctuation = () => (Math.random() * 6 - 3); // Random value between -3 and +3
    
    // Standard percentage fluctuation for others
    const getPercentFluctuation = (val) => val + (Math.random() - 0.5) * (val * 0.002);

    tickerData.forEach(item => {
        // Check if it's a dollar commodity (Gold, Oil, Bitcoin)
        if (item.symbol.includes('Gold') || item.symbol.includes('Brent') || item.symbol.includes('Silver') || item.symbol.includes('Bit')) {
             item.value += getDollarFluctuation();
        } else {
             item.value = getPercentFluctuation(item.value);
        }
        item.change = parseFloat((Math.random() * 2 - 1).toFixed(2));
        item.up = item.change >= 0;
    });

    marketCardsData.forEach(item => {
        // Check card type for specific fluctuation
        if (item.type === 'gold' || item.type === 'oil') {
            item.price += getDollarFluctuation();
            item.pkrPrice = Math.round(item.price * 129); // Rough PKR conversion
        } else {
            item.price = getPercentFluctuation(item.price);
            item.pkrPrice = Math.round(getPercentFluctuation(item.pkrPrice));
        }

        item.change = parseFloat((Math.random() * 2 - 1).toFixed(2));
        item.up = item.change >= 0;
        item.sparkline.shift();
        item.sparkline.push(Math.floor(Math.random() * 100));
    });

    forexData.forEach(item => {
        item.bid = parseFloat(getPercentFluctuation(item.bid).toFixed(2));
        item.ask = parseFloat(getPercentFluctuation(item.ask).toFixed(2));
        item.change = parseFloat((Math.random() * 1 - 0.5).toFixed(2));
        item.up = item.change >= 0;
    });

    topGainers.forEach(item => {
        item.price = parseFloat(getPercentFluctuation(item.price).toFixed(2));
        item.change = parseFloat((item.change + (Math.random() - 0.5)).toFixed(2));
    });
    topLosers.forEach(item => {
        item.price = parseFloat(getPercentFluctuation(item.price).toFixed(2));
        item.change = parseFloat((item.change + (Math.random() - 0.5)).toFixed(2));
    });
}

// ========== RENDER FUNCTIONS ==========

function renderTicker() {
    const container = document.getElementById('tickerContent');
    if (!container) return;
    const items = tickerData.map(item => {
        const valStr = item.symbol.includes('KSE') ? formatNumber(Math.floor(item.value)) : item.value.toFixed(2);
        return `
            <div class="flex items-center gap-2 text-sm">
                <span class="text-[var(--muted)]">${item.symbol}</span>
                <span class="font-semibold price-value">${item.symbol.includes('Gold') || item.symbol.includes('Bit') || item.symbol.includes('Silver') || item.symbol.includes('Brent') ? '$' : ''}${valStr}</span>
                <span class="${item.up ? 'text-[var(--success)]' : 'text-[var(--danger)]'}">${item.up ? '+' : ''}${item.change.toFixed(2)}%</span>
            </div>
        `;
    }).join('');
    container.innerHTML = items + items;
}

function renderMarketCards() {
    const container = document.getElementById('marketCards');
    if (!container) return;
    container.innerHTML = marketCardsData.map(card => {
        const cardClass = card.type === 'gold' ? 'gold-card' : card.type === 'oil' ? 'oil-card' : card.type === 'psx' ? 'psx-card' : '';
        const sparkline = card.sparkline.map((h, i) => `<div class="spark-bar" style="height: ${h}%; opacity: ${0.4 + (i * 0.06)}"></div>`).join('');
        let priceDisplay = card.title === 'GOLD' || card.title === 'CRUDE OIL' ? `$${card.price.toFixed(2)}` : formatNumber(Math.floor(card.price));
        let pkrDisplay = card.title === 'PSX INDEX' ? `Volume: ${card.pkrPrice}M shares` : `Rs ${formatNumber(card.pkrPrice)} / unit`;
        return `
            <div class="market-card ${cardClass} p-5">
                <div class="flex justify-between items-start mb-3">
                    <span class="text-[10px] text-[var(--muted)] tracking-widest font-semibold">${card.title}</span>
                    <span class="text-xs font-medium ${card.up ? 'text-[var(--success)]' : 'text-[var(--danger)]'}">${card.up ? '+' : ''}${card.change.toFixed(2)}%</span>
                </div>
                <div class="text-2xl font-bold mb-1 price-value">${priceDisplay}</div>
                <div class="text-xs text-[var(--muted)] mb-2">${card.unit}</div>
                <div class="text-xs text-[var(--muted)] mb-4">${pkrDisplay}</div>
                <div class="sparkline">${sparkline}</div>
            </div>
        `;
    }).join('');
}

function renderForexTable() {
    const tbody = document.getElementById('forexBody');
    if (!tbody) return;
    tbody.innerHTML = forexData.map(row => `
        <tr>
            <td class="font-semibold">${row.pair}</td>
            <td class="price-value">${row.bid.toFixed(2)}</td>
            <td class="price-value">${row.ask.toFixed(2)}</td>
            <td class="${row.up ? 'text-[var(--success)]' : 'text-[var(--danger)]'}">${row.up ? '+' : ''}${row.change.toFixed(2)}%</td>
            <td>
                <svg class="w-4 h-4 ${row.up ? 'text-[var(--success)]' : 'text-[var(--danger)] rotate-180'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
            </td>
        </tr>
    `).join('');
}

function renderIPOs(category) {
    const container = document.getElementById('ipoGrid');
    if (!container) return;
    const data = ipoData[category];
    container.innerHTML = data.map(ipo => {
        const statusClass = category === 'active' ? 'status-open' : category === 'upcoming' ? 'status-upcoming' : 'status-closed';
        return `
            <div class="market-card p-5">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h4 class="font-semibold">${ipo.name}</h4>
                        <p class="text-xs text-[var(--muted)]">${ipo.sector}</p>
                    </div>
                    <span class="${statusClass}">${category}</span>
                </div>
                <div class="space-y-2 text-sm">
                    <div class="flex justify-between">
                        <span class="text-[var(--muted)]">Price Band</span>
                        <span class="font-medium">${ipo.priceBand}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-[var(--muted)]">${category === 'closed' ? 'Listing Price' : 'Subscription'}</span>
                        <span class="font-medium">${category === 'closed' ? ipo.listedAt : ipo.dates}</span>
                    </div>
                    ${ipo.shares ? `<div class="flex justify-between"><span class="text-[var(--muted)]">Total Shares</span><span class="font-medium">${ipo.shares}</span></div>` : ''}
                    ${ipo.gain ? `<div class="flex justify-between"><span class="text-[var(--muted)]">Listing Gain</span><span class="font-medium ${ipo.gain.startsWith('+') ? 'text-[var(--success)]' : 'text-[var(--danger)]'}">${ipo.gain}</span></div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function renderNews() {
    const container = document.getElementById('newsContainer');
    if (!container) return;
    container.innerHTML = impactNews.map(news => {
        const impactClass = `impact-${news.impact}`;
        const sentimentIcon = news.sentiment === 'bullish' 
            ? '<svg class="w-4 h-4 text-[var(--success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>'
            : news.sentiment === 'bearish'
            ? '<svg class="w-4 h-4 text-[var(--danger)] rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>'
            : '<svg class="w-4 h-4 text-[var(--warning)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>';
        
        return `
            <article class="news-item">
                <div class="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div class="flex-1">
                        <div class="flex items-center gap-3 mb-2">
                            <span class="text-xs px-2 py-1 rounded-full ${impactClass} font-medium">${news.impact.toUpperCase()} IMPACT</span>
                            <span class="flex items-center gap-1">${sentimentIcon}<span class="text-xs capitalize">${news.sentiment}</span></span>
                        </div>
                        <h3 class="font-semibold mb-2 leading-snug">${news.title}</h3>
                        <p class="text-sm text-[var(--muted)] mb-3">${news.description}</p>
                        <div class="flex flex-wrap gap-2">
                            ${news.affectedSectors.map(sector => `<span class="text-xs bg-[var(--bg)] px-2 py-1 rounded">${sector}</span>`).join('')}
                        </div>
                    </div>
                    <div class="text-right lg:text-left lg:min-w-[140px]">
                        <p class="text-xs text-[var(--muted)]">${news.source}</p>
                        <p class="text-xs text-[var(--muted)]">${news.time}</p>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function renderMovers() {
    const gainersContainer = document.getElementById('gainersContainer');
    const losersContainer = document.getElementById('losersContainer');
    if (gainersContainer) {
        gainersContainer.innerHTML = topGainers.map(stock => `
            <div class="flex items-center justify-between p-3 rounded-lg bg-[var(--bg)] hover:bg-[var(--bg-elevated)] transition-colors">
                <div>
                    <span class="font-semibold">${stock.symbol}</span>
                    <p class="text-xs text-[var(--muted)]">${stock.name}</p>
                </div>
                <div class="text-right">
                    <div class="font-medium price-value">Rs ${stock.price.toFixed(2)}</div>
                    <div class="text-sm text-[var(--success)]">+${stock.change.toFixed(2)}%</div>
                </div>
            </div>
        `).join('');
    }
    if (losersContainer) {
        losersContainer.innerHTML = topLosers.map(stock => `
            <div class="flex items-center justify-between p-3 rounded-lg bg-[var(--bg)] hover:bg-[var(--bg-elevated)] transition-colors">
                <div>
                    <span class="font-semibold">${stock.symbol}</span>
                    <p class="text-xs text-[var(--muted)]">${stock.name}</p>
                </div>
                <div class="text-right">
                    <div class="font-medium price-value">Rs ${stock.price.toFixed(2)}</div>
                    <div class="text-sm text-[var(--danger)]">${stock.change.toFixed(2)}%</div>
                </div>
            </div>
        `).join('');
    }
}

function updateDateTime() {
    const dateEl = document.getElementById('currentDate');
    const timeEl = document.getElementById('currentTime');
    if (dateEl && timeEl) {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString('en-PK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        timeEl.textContent = now.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
}

// ========== AUTO UPDATE LOGIC ==========

function startAutoUpdate() {
    // Market Data Update (Every 4 seconds)
    setInterval(() => {
        simulateDataChange();
        renderTicker();
        renderMarketCards();
        renderForexTable();
        renderMovers();
    }, 4000);

    // News Update (Every 5 Minutes as requested)
    setInterval(() => {
        console.log("Refreshing News...");
        // You could add logic here to fetch new news, for now we re-render
        // Or shuffle the array to simulate update
        renderNews(); 
    }, 300000); // 300,000ms = 5 minutes
}

// ========== EVENT LISTENERS ==========

function setupTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderIPOs(tab.dataset.tab);
        });
    });
}

// ========== MODAL & AUTH LOGIC ==========

// Generic Modal Open/Close Helpers
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        // Reset forms inside modal if any
        const form = modal.querySelector('form');
        if (form) form.reset();
        // Hide specific error messages
        const errorEl = document.getElementById('loginError');
        if (errorEl) errorEl.classList.add('hidden');
    }
}

function setupModals() {
    // 1. Subscribe Modal
    const openSubBtn = document.getElementById('openSubscribeBtn');
    if (openSubBtn) openSubBtn.addEventListener('click', () => openModal('subscribeModal'));

    const closeSubBtn = document.getElementById('closeModalBtn');
    if (closeSubBtn) closeSubBtn.addEventListener('click', () => closeModal('subscribeModal'));

    // 2. Login Modal
    const openLoginBtn = document.getElementById('openLoginBtn');
    if (openLoginBtn) openLoginBtn.addEventListener('click', () => openModal('loginModal'));

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target.id === 'subscribeModal') closeModal('subscribeModal');
        if (e.target.id === 'loginModal') closeModal('loginModal');
    });

    // 3. Login Form Submit
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('loginId').value;
            const pass = document.getElementById('loginPass').value;

            // Hardcoded credentials
            if (id === 'admin' && pass === '1234') {
                localStorage.setItem('mb_admin_logged_in', 'true');
                window.location.href = 'admin.html';
            } else {
                document.getElementById('loginError').classList.remove('hidden');
            }
        });
    }

    // 4. Subscribe Form Submit
    const subForm = document.getElementById('subscribeForm');
    if (subForm) {
        subForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('subName').value;
            const email = document.getElementById('subEmail').value;
            const phone = document.getElementById('subPhone') ? document.getElementById('subPhone').value : '';
            const plan = document.querySelector('input[name="plan"]:checked').value;

            const userData = { name, email, phone, plan, date: new Date().toISOString() };

            // Save to LocalStorage
            let subscribers = JSON.parse(localStorage.getItem('markazbrief_subs')) || [];
            subscribers.push(userData);
            localStorage.setItem('markazbrief_subs', JSON.stringify(subscribers));

            console.log("Subscriber Saved:", userData);

            // Show Success Step
            document.getElementById('modalStep1').classList.add('hidden');
            document.getElementById('modalStep2').classList.remove('hidden');
        });
    }
    
    // 5. Close Success Button in Subscribe Modal
    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            closeModal('subscribeModal');
            // Reset steps
            document.getElementById('modalStep1').classList.remove('hidden');
            document.getElementById('modalStep2').classList.add('hidden');
        });
    }
}

// ========== INTERSECTION OBSERVER ==========

function setupScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.news-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
}

// ========== INITIALIZE ==========

document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderTicker();
    renderMarketCards();
    renderForexTable();
    renderIPOs('active');
    renderNews();
    renderMovers();
    updateDateTime();
    
    // Setup Components
    setupTabs();
    setupModals(); // Handles all modals and forms
    setupScrollReveal();
    
    // Intervals
    setInterval(updateDateTime, 1000);
    startAutoUpdate();
});
