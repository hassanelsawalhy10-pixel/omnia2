// Load saved data
function loadData() {
    const data = JSON.parse(localStorage.getItem('forsaData')) || {};

    // Load colors
    document.getElementById('primary-color').value = data.primaryColor || '#007bff';
    document.getElementById('secondary-color').value = data.secondaryColor || '#6c757d';
    document.getElementById('accent-color').value = data.accentColor || '#28a745';
    document.getElementById('background-color').value = data.backgroundColor || '#ffffff';
    document.getElementById('text-color').value = data.textColor || '#333333';

    updateColorValues();

    // Load text
    document.getElementById('hero-title').value = data.heroTitle || 'Forsa — شريكك في نمو التجارة الإلكترونية';
    document.getElementById('hero-subtitle').value = data.heroSubtitle || 'نساعدك على بدء عملك، إدارة إعلاناتك، وزيادة مبيعاتك باستراتيجيات مثبتة.';
    document.getElementById('problem-title').value = data.problemTitle || 'المشاكل التي نواجهها في التجارة الإلكترونية';
    document.getElementById('solutions-title').value = data.solutionsTitle || 'حلول شاملة لعملك';
    document.getElementById('social-proof-title').value = data.socialProofTitle || 'إثباتات نجاحنا';
    document.getElementById('cta-text').value = data.ctaText || 'جاهز لنمو عملك في التجارة الإلكترونية؟ نحن هنا لإنشاء نتائج حقيقية لك.';

    // Load images
    document.getElementById('hero-image').value = data.heroImage || 'https://via.placeholder.com/600x400?text=E-commerce+Growth';
    document.getElementById('logo-image').value = data.logoImage || 'https://via.placeholder.com/150x50?text=Forsa+Logo';

    updateImagePreviews();

    // Load services
    loadServices(data.services || getDefaultServices());
}

// Update color value displays
function updateColorValues() {
    document.querySelectorAll('.color-group').forEach(group => {
        const input = group.querySelector('input[type="color"]');
        const value = group.querySelector('.color-value');
        value.textContent = input.value;
    });
}

// Update image previews
function updateImagePreviews() {
    const heroImage = document.getElementById('hero-image').value;
    const logoImage = document.getElementById('logo-image').value;

    document.getElementById('hero-image-preview').src = heroImage;
    document.getElementById('logo-image-preview').src = logoImage;
}

// Get default services
function getDefaultServices() {
    return [
        { title: 'إنشاء متاجر إلكترونية', description: 'بناء متاجر جذابة وفعالة لعرض منتجاتك.', icon: '🏪' },
        { title: 'شراء الإعلانات وإدارتها', description: 'حملات إعلانية مستهدفة لزيادة الوصول.', icon: '📢' },
        { title: 'تحسين معدل التحويل', description: 'استراتيجيات لزيادة المبيعات من الزوار.', icon: '📈' },
        { title: 'إدارة المنتجات والمخزون', description: 'أدوات لإدارة المخزون بكفاءة.', icon: '📦' },
        { title: 'تصميم العلامة التجارية', description: 'هوية بصرية مميزة لعلامتك التجارية.', icon: '🎨' },
        { title: 'استشارات المبيعات', description: 'نصائح احترافية لتعزيز أداء مبيعاتك.', icon: '💼' }
    ];
}

// Load services into the UI
function loadServices(services) {
    const servicesList = document.getElementById('services-list');
    servicesList.innerHTML = '';

    services.forEach((service, index) => {
        const serviceItem = document.createElement('div');
        serviceItem.className = 'service-item';
        serviceItem.innerHTML = `
            <input type="text" placeholder="عنوان الخدمة" value="${service.title}" data-index="${index}" data-field="title">
            <textarea placeholder="وصف الخدمة" data-index="${index}" data-field="description">${service.description}</textarea>
            <input type="text" placeholder="أيقونة (emoji)" value="${service.icon}" data-index="${index}" data-field="icon">
            <button class="remove-service" data-index="${index}">حذف الخدمة</button>
        `;
        servicesList.appendChild(serviceItem);
    });
}

// Save data
function saveData() {
    // Collect colors
    const colors = {
        primaryColor: document.getElementById('primary-color').value,
        secondaryColor: document.getElementById('secondary-color').value,
        accentColor: document.getElementById('accent-color').value,
        backgroundColor: document.getElementById('background-color').value,
        textColor: document.getElementById('text-color').value
    };

    // Collect text
    const text = {
        heroTitle: document.getElementById('hero-title').value,
        heroSubtitle: document.getElementById('hero-subtitle').value,
        problemTitle: document.getElementById('problem-title').value,
        solutionsTitle: document.getElementById('solutions-title').value,
        socialProofTitle: document.getElementById('social-proof-title').value,
        ctaText: document.getElementById('cta-text').value
    };

    // Collect images
    const images = {
        heroImage: document.getElementById('hero-image').value,
        logoImage: document.getElementById('logo-image').value
    };

    // Collect services
    const services = [];
    document.querySelectorAll('.service-item').forEach(item => {
        const title = item.querySelector('input[data-field="title"]').value;
        const description = item.querySelector('textarea[data-field="description"]').value;
        const icon = item.querySelector('input[data-field="icon"]').value;

        services.push({ title, description, icon });
    });

    // Save to localStorage
    const data = { ...colors, ...text, ...images, services };
    localStorage.setItem('forsaData', JSON.stringify(data));

    alert('تم حفظ التغييرات بنجاح!');
    updatePreview();
}

// Reset to defaults
function resetData() {
    if (confirm('هل أنت متأكد من إعادة تعيين جميع البيانات إلى الافتراضية؟')) {
        localStorage.removeItem('forsaData');
        loadData();
        alert('تم إعادة تعيين البيانات!');
        updatePreview();
    }
}

// Update live preview
function updatePreview() {
    const preview = document.getElementById('live-preview');
    preview.src = preview.src; // Reload iframe
}

// Add new service
function addService() {
    const services = JSON.parse(localStorage.getItem('forsaData'))?.services || getDefaultServices();
    services.push({ title: 'خدمة جديدة', description: 'وصف الخدمة الجديدة', icon: '✨' });

    const data = JSON.parse(localStorage.getItem('forsaData')) || {};
    data.services = services;
    localStorage.setItem('forsaData', JSON.stringify(data));

    loadServices(services);
}

// Remove service
function removeService(index) {
    const services = JSON.parse(localStorage.getItem('forsaData'))?.services || getDefaultServices();
    services.splice(index, 1);

    const data = JSON.parse(localStorage.getItem('forsaData')) || {};
    data.services = services;
    localStorage.setItem('forsaData', JSON.stringify(data));

    loadServices(services);
}

// Event listeners
document.addEventListener('DOMContentLoaded', loadData);

// Color change events
document.querySelectorAll('input[type="color"]').forEach(input => {
    input.addEventListener('input', updateColorValues);
});

// Image change events
document.getElementById('hero-image').addEventListener('input', updateImagePreviews);
document.getElementById('logo-image').addEventListener('input', updateImagePreviews);

// Button events
document.getElementById('save-btn').addEventListener('click', saveData);
document.getElementById('reset-btn').addEventListener('click', resetData);
document.getElementById('preview-btn').addEventListener('click', updatePreview);
document.getElementById('add-service-btn').addEventListener('click', addService);

// Dynamic service removal
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('remove-service')) {
        const index = e.target.dataset.index;
        removeService(index);
    }
});
