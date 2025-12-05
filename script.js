// --- Slideshow Logic ---
const heroImages = [
    'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Kitchen (Chef)
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Business (Handshake)
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'  // IT (Team)
];
let currentImgIndex = 0;

function startSlideshow() {
    const heroEl = document.getElementById('hero-slider');
    if(!heroEl) return;
    
    // Set initial image
    heroEl.style.backgroundImage = `url('${heroImages[0]}')`;
    
    setInterval(() => {
        currentImgIndex = (currentImgIndex + 1) % heroImages.length;
        heroEl.style.backgroundImage = `url('${heroImages[currentImgIndex]}')`;
    }, 5000); // Change every 5 seconds
}

window.onload = function() {
    // Show welcome modal with a slight delay
    setTimeout(() => {
        const welcomeModal = document.getElementById('welcomeModal');
        if (welcomeModal) welcomeModal.classList.remove('hidden');
    }, 500);
    
    startSlideshow(); // Start sliding
}

// --- Navigation ---
function showPublicPage(pageId) {
    document.querySelectorAll('.public-view').forEach(view => view.classList.remove('active'));
    const target = document.getElementById('view-' + pageId);
    if(target) {
        target.classList.add('active');
        window.scrollTo(0, 0);
        // Trigger filters if jobs page (Function defined in Firebase module, accessed via window)
        if(pageId === 'jobs' && window.filterJobs) window.filterJobs(); 
    }
    document.getElementById('mobile-menu').classList.add('hidden');
}

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
});

// --- Filters ---
window.currentRegion = 'all';
function setRegionFilter(region) {
    window.currentRegion = region;
    ['all', 'india', 'gulf', 'europe'].forEach(r => {
        const btn = document.getElementById(`btn-${r}`);
        if(btn) {
            btn.className = r === region ? 
            "flex-1 py-1.5 px-2 text-sm rounded bg-white shadow text-blue-900 font-medium whitespace-nowrap" : 
            "flex-1 py-1.5 px-2 text-sm rounded text-gray-600 hover:text-blue-900 whitespace-nowrap";
        }
    });
    // Call global filter function if available
    if(window.filterJobs) window.filterJobs();
}

// --- Contact Tabs ---
function switchContactTab(tabName) {
    // Update buttons
    document.querySelectorAll('.contact-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + tabName).classList.add('active');
    
    // Update sections
    document.querySelectorAll('.contact-section').forEach(s => s.classList.add('hidden'));
    document.getElementById('contact-' + tabName).classList.remove('hidden');
}

// --- Modals ---
const authModal = document.getElementById('authModal');
const detailsModal = document.getElementById('detailsModal');
const applyModal = document.getElementById('applyModal');
const welcomeModal = document.getElementById('welcomeModal');
const serviceModal = document.getElementById('serviceModal');

function openAuthModal() { authModal.classList.remove('hidden'); }
function closeAuthModal() { authModal.classList.add('hidden'); }
function closeWelcomeModal() { welcomeModal.classList.add('hidden'); }

function switchAuthTab(tab) {
    document.getElementById('form-login').className = tab === 'login' ? 'p-8' : 'hidden';
    document.getElementById('form-signup').className = tab === 'signup' ? 'p-8' : 'hidden';
    document.getElementById('tab-login').className = tab === 'login' ? 'flex-1 py-4 font-bold text-center text-blue-900 border-b-2 border-blue-900 bg-gray-50' : 'flex-1 py-4 font-bold text-center text-gray-500 hover:text-blue-900 hover:bg-gray-50';
    document.getElementById('tab-signup').className = tab === 'signup' ? 'flex-1 py-4 font-bold text-center text-blue-900 border-b-2 border-blue-900 bg-gray-50' : 'flex-1 py-4 font-bold text-center text-gray-500 hover:text-blue-900 hover:bg-gray-50';
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    closeAuthModal();
    if(email === 'admin@globalmanpower.com') {
        document.getElementById('public-website').classList.add('hidden-page');
        document.getElementById('dashboard-page').classList.remove('hidden-page');
    } else {
        document.getElementById('public-website').classList.add('hidden-page');
        document.getElementById('user-dashboard-page').classList.remove('hidden-page');
    }
}

function handleSignup() { 
    alert("Registration Successful!"); 
    switchAuthTab('login'); 
}

function logout() { 
    if(confirm('Logout?')) { 
        document.getElementById('dashboard-page').classList.add('hidden-page'); 
        document.getElementById('user-dashboard-page').classList.add('hidden-page'); 
        document.getElementById('public-website').classList.remove('hidden-page'); 
        showPublicPage('home'); 
    } 
}

function openDetailsModal(job) {
    document.getElementById('detailsTitle').innerText = job.title;
    document.getElementById('detailsLoc').innerText = job.location;
    document.getElementById('detailsSal').innerText = job.salary;
    document.getElementById('detailsDesc').innerText = job.description || "No description.";
    
    const reqList = document.getElementById('detailsReq'); 
    reqList.innerHTML = '';
    
    if(job.requirements) {
        job.requirements.forEach(r => { 
            const li = document.createElement('li'); 
            li.innerText = r; 
            reqList.appendChild(li); 
        });
    }
    
    document.getElementById('detailsApplyBtn').onclick = () => openApplyModal(job);
    detailsModal.classList.remove('hidden');
}

function closeDetailsModal() { detailsModal.classList.add('hidden'); }

const serviceData = {
    'sourcing': {
        title: "Sourcing", 
        desc: "We utilize our vast database...", 
        list: ["Database Search", "Trade Testing"]
    },
    'salary': {
        title: "Negotiation", 
        desc: "Transparent salary negotiation...", 
        list: ["Benchmarking", "Contract Drafting"]
    },
    'visa': {
        title: "Visa Processing", 
        desc: "End-to-end visa endorsement...", 
        list: ["Medicals", "Attestation"]
    },
    'travel': {
        title: "Travel", 
        desc: "Ticketing and deployment...", 
        list: ["Ticketing", "PDOS"]
    }
};

function openServiceModal(type) {
    const data = serviceData[type]; 
    if(!data) return;
    
    document.getElementById('serviceTitle').innerText = data.title; 
    document.getElementById('serviceDesc').innerText = data.desc;
    
    const listEl = document.getElementById('serviceList'); 
    listEl.innerHTML = ''; 
    data.list.forEach(i => { 
        const li = document.createElement('li'); 
        li.innerText = i; 
        listEl.appendChild(li); 
    });
    
    serviceModal.classList.remove('hidden');
}

function closeServiceModal() { serviceModal.classList.add('hidden'); }

function openApplyModal(job) { 
    document.getElementById('appJobTitle').value = job.title; 
    document.getElementById('appJobId').value = job.id; 
    applyModal.classList.remove('hidden'); 
}

function closeApplyModal() { applyModal.classList.add('hidden'); }

window.onclick = function(e) {
    if(e.target == applyModal) closeApplyModal();
    if(e.target == detailsModal) closeDetailsModal();
    if(e.target == authModal) closeAuthModal();
    if(e.target == welcomeModal) closeWelcomeModal();
    if(e.target == serviceModal) closeServiceModal();
}