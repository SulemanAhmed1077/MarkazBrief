// ========== ADMIN SECURITY CHECK ==========

// Agar user login nahi hai toh wapas bhejo
if (localStorage.getItem('mb_admin_logged_in') !== 'true') {
    window.location.href = 'index.html'; 
}

// ========== LOGOUT FUNCTION ==========
function logout() {
    localStorage.removeItem('mb_admin_logged_in');
    window.location.href = 'index.html';
}

// ========== DUMMY DATA GENERATOR ==========
function generateDummyUsers() {
    // Agar data pehle se hai toh mat dalo
    if (localStorage.getItem('markazbrief_subs')) return;

    const dummyNames = [
        "Ahmed Khan", "Sara Ali", "Usman Malik", "Fatima Bibi", "Ali Raza", 
        "Hassan Abbas", "Ayesha Siddiqui", "Bilal Ahmad", "Hira Noor", "Kamran Akmal",
        "Nadia Jamil", "Omar Farooq", "Zainab Hussain", "Imran Ashraf", "Sana Mir",
        "Fahad Mustafa", "Mahira Ali", "Hamza Tariq", "Areeba Fatima", "Danish Kaneria",
        "Noman Ali", "Ayesha Omar", "Kashif Mehmood", "Rabia Butt", "Shahid Afridi",
        "Mariam Nawaz", "Babar Azam", "Sajal Ali", "Farhan Saeed", "Hania Amir",
        "Sheheryar Munir", "Maya Ali", "Adnan Sami", "Sonya Hussyn", "Fawad Khan",
        "Mahnoor Baloch", "Hamza Ali Abbasi", "Ayeza Khan", "Imran Abbas", "Meera Ji"
    ];

    const users = [];

    for (let i = 0; i < 40; i++) {
        const name = dummyNames[i];
        const firstName = name.split(' ')[0].toLowerCase();
        const email = `${firstName}${i+1}@example.com`;
        
        users.push({
            name: name,
            email: email,
            phone: `+92 300 ${Math.floor(1000000 + Math.random() * 9000000)}`,
            plan: Math.random() > 0.5 ? 'pro' : 'free', // Random plan
            date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString()
        });
    }

    localStorage.setItem('markazbrief_subs', JSON.stringify(users));
    console.log("40 Dummy Users Added Successfully");
}

// ========== DISPLAY LOGIC ==========

document.addEventListener('DOMContentLoaded', () => {
    // 1. Generate Users if needed
    generateDummyUsers();

    // 2. Load Stats
    const subscribers = JSON.parse(localStorage.getItem('markazbrief_subs')) || [];
    
    document.getElementById('statTotal').textContent = subscribers.length;
    document.getElementById('statPro').textContent = subscribers.filter(s => s.plan === 'pro').length;
    document.getElementById('statFree').textContent = subscribers.filter(s => s.plan === 'free').length;

    // 3. Render Table
    const tbody = document.getElementById('subscribersTableBody');
    const emptyState = document.getElementById('emptyState');

    if (subscribers.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tbody.innerHTML = subscribers.map((sub) => `
            <tr>
                <td class="font-medium">${sub.name}</td>
                <td>${sub.email}</td>
                <td>
                    <span class="badge ${sub.plan === 'pro' ? 'badge-pro' : 'badge-free'}">
                        ${sub.plan.toUpperCase()}
                    </span>
                </td>
                <td class="text-[var(--muted)]">${sub.phone || 'N/A'}</td>
                <td class="text-[var(--muted)] text-sm">${new Date(sub.date).toLocaleDateString()}</td>
            </tr>
        `).join('');
    }
});

function clearData() {
    if (confirm('Delete ALL subscribers?')) {
        localStorage.removeItem('markazbrief_subs');
        // Clear stats visually
        document.getElementById('statTotal').textContent = '0';
        document.getElementById('statPro').textContent = '0';
        document.getElementById('statFree').textContent = '0';
        document.getElementById('subscribersTableBody').innerHTML = '';
        document.getElementById('emptyState').classList.remove('hidden');
        alert('Data Cleared.');
    }
}

function exportData() {
    const subscribers = JSON.parse(localStorage.getItem('markazbrief_subs')) || [];
    if (subscribers.length === 0) { alert('No data!'); return; }

    const headers = ["Name", "Email", "Phone", "Plan", "Date"];
    const rows = subscribers.map(s => [s.name, s.email, s.phone || '', s.plan, s.date]);
    
    let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "markazbrief_data.csv");
    document.body.appendChild(link);
    link.click();
}