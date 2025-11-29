// Load saved data from localStorage
function loadData() {
    const data = JSON.parse(localStorage.getItem('forsaData')) || {};
    document.getElementById('hero-title').value = data.heroTitle || 'Forsa — شريكك في نمو التجارة الإلكترونية';
    document.getElementById('hero-subtitle').value = data.heroSubtitle || 'نساعدك على بدء عملك، إدارة إعلاناتك، وزيادة مبيعاتك باستراتيجيات مثبتة.';
    document.getElementById('hero-image').value = data.heroImage || 'https://via.placeholder.com/600x400?text=E-commerce+Growth';
    document.getElementById('problem-title').value = data.problemTitle || 'المشاكل التي نواجهها في التجارة الإلكترونية';
    document.getElementById('solutions-title').value = data.solutionsTitle || 'حلول شاملة لعملك';
    document.getElementById('social-proof-title').value = data.socialProofTitle || 'إثباتات نجاحنا';
    document.getElementById('cta-text').value = data.ctaText || 'جاهز لنمو عملك في التجارة الإلكترونية؟ نحن هنا لإنشاء نتائج حقيقية لك.';
    document.getElementById('primary-color').value = data.primaryColor || '#007bff';
    document.getElementById('secondary-color').value = data.secondaryColor || '#000000';
    document.getElementById('background-color').value = data.backgroundColor || '#ffffff';

    // Load service cards
    loadServiceCards(data.services || []);
}

// Save data to localStorage
function saveData() {
    const data = {
        heroTitle: document.getElementById('hero-title').value,
        heroSubtitle: document.getElementById('hero-subtitle').value,
        heroImage: document.getElementById('hero-image').value,
        problemTitle: document.getElementById('problem-title').value,
        solutionsTitle: document.getElementById('solutions-title').value,
        socialProofTitle: document.getElementById('social-proof-title').value,
        ctaText: document.getElementById('cta-text').value,
        primaryColor: document.getElementById('primary-color').value,
        secondaryColor: document.getElementById('secondary-color').value,
        backgroundColor: document.getElementById('background-color').value
    };
    localStorage.setItem('forsaData', JSON.stringify(data));
    alert('تم حفظ التغييرات!');
}

// Update live preview
function updatePreview() {
    const preview = document.getElementById('live-preview');
    preview.src = preview.src; // Reload iframe
}

// Navigation between sections
document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.sidebar nav a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
        document.querySelectorAll('.edit-section').forEach(section => section.classList.remove('active'));
        const target = document.getElementById(this.getAttribute('href').substring(1));
        target.classList.add('active');
    });
});

// Event listeners
document.getElementById('save-changes').addEventListener('click', saveData);
document.getElementById('preview').addEventListener('click', updatePreview);

// Load data on page load
window.addEventListener('load', loadData);

// Auto-save on input change (optional)
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
        // Optional: auto-save
    });
});
