// ============================================================
// CONECTOR LANDING PAGE <-> CMS / AWS EC2
// - Carga Proyectos Destacados y abre ventana flotante "Ver más" con carrusel
// - Carga Blog con las imágenes al final del texto
// - Registra visitas reales
// ============================================================
const CUSTOM_API_URL = '';

const FALLBACK_PROJECTS = [
    {
        id: 'proj-1',
        title: 'Deco-One',
        description: 'Plataforma web para decoradores de eventos. Diseño de esquemas de bases de datos, maquetación e integraciones de API para gestión de paquetes, inventario y reservas.',
        detailTitle: 'Deco-One — Plataforma de Gestión de Eventos',
        fullDescription: 'Deco-One es una plataforma web orientada a decoradores de eventos que centraliza el inventario de mobiliario, reservas de clientes, temáticas personalizables y cotización de paquetes.\n\nTecnologías empleadas: HTML5, CSS3, JavaScript, APIs en Java y base de datos relacional en MySQL.',
        images: [],
        url: 'https://github.com/carlosadrian00205-bit',
        status: 'Publicado'
    },
    {
        id: 'proj-2',
        title: 'Monitor AWS EC2',
        description: 'Script de automatización en Bash para servidores Ubuntu que monitorea recursos de hardware en tiempo real y envía alertas mediante un bot de Telegram.',
        detailTitle: 'Monitor de Servidores AWS EC2 + Bot de Telegram',
        fullDescription: 'Sistema automatizado en Linux (Ubuntu Server) ejecutado con tareas programadas (cron) que evalúa uso de CPU, memoria RAM y almacenamiento. Cuando detecta umbrales críticos, envía una alerta inmediata mediante la API de Telegram.',
        images: [],
        url: 'https://github.com/carlosadrian00205-bit',
        status: 'Publicado'
    },
    {
        id: 'proj-3',
        title: 'API RESTful en Java',
        description: 'Desarrollo backend utilizando Javalin, Maven y MySQL para gestionar registros departamentales con endpoints probados en Postman.',
        detailTitle: 'API RESTful Backend con Java, Javalin y MySQL',
        fullDescription: 'Arquitectura backend RESTful estructurada por capas (controladores, servicios y repositorios) usando Maven para dependencias, Javalin como servidor ligero y MySQL como motor de persistencia, validado con colecciones de pruebas en Postman.',
        images: [],
        url: 'https://github.com/carlosadrian00205-bit',
        status: 'Publicado'
    },
    {
        id: 'proj-4',
        title: 'App de Estadística y Gemini AI',
        description: 'Aplicación interactiva desarrollada en Python (Streamlit y Plotly) para evaluar pruebas de hipótesis estadísticas, integrando IA generativa.',
        detailTitle: 'Plataforma Interactiva de Estadística con Python y Gemini AI',
        fullDescription: 'Herramienta educativa interactiva para el cálculo y visualización de pruebas de hipótesis estadísticas con gráficas dinámicas en Plotly y asistencia explicativa impulsada por inteligencia artificial.',
        images: [],
        url: 'https://github.com/carlosadrian00205-bit',
        status: 'Publicado'
    }
];

let loadedProjects = [];
let modalImages = [];
let modalSlideIndex = 0;

function resolveApiUrl() {
    if (CUSTOM_API_URL) return CUSTOM_API_URL.replace(/\/+$/, '');
    const saved = (localStorage.getItem('carlos_cms_api_url') || '').trim();
    if (saved) return saved.replace(/\/+$/, '');
    if (window.location.protocol !== 'file:' && !window.location.hostname.endsWith('github.io') && window.location.port !== '5500') {
        return '/api';
    }
    return '';
}

function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
}

// Renderiza los artículos del Blog con sus imágenes AL FINAL DEL TEXTO
function renderBlogPosts(posts) {
    const blogContainer = document.getElementById('blog-feed');
    if (!blogContainer) return;

    if (!posts || posts.length === 0) {
        blogContainer.innerHTML = '<p style="color:#9CA3AF; text-align:center;">Próximamente nuevas publicaciones técnicas.</p>';
        return;
    }

    blogContainer.innerHTML = posts.map(post => {
        const images = Array.isArray(post.images) ? post.images : (post.image ? [{ src: post.image, caption: '' }] : []);
        const imagesHtml = images.length > 0 ? `
            <div class="blog-images-end">
                ${images.map(img => `
                    <figure class="blog-image-figure">
                        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || post.title)}">
                        ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ''}
                    </figure>
                `).join('')}
            </div>
        ` : '';

        return `
            <article class="project-card">
                <span style="font-size:0.78rem; color:#FF8C00; text-transform:uppercase; letter-spacing:0.5px;">
                    ${escapeHtml(post.category)} &bull; ${escapeHtml(post.updatedAt)}
                </span>
                <h4 style="margin-top:6px;">${escapeHtml(post.title)}</h4>
                ${post.excerpt ? `<p style="color:#9ca3af; font-style:italic; margin-bottom:8px;">${escapeHtml(post.excerpt)}</p>` : ''}
                <div class="blog-post-content">${escapeHtml(post.content || '')}</div>
                ${imagesHtml}
                <small style="color:#888;">Por ${escapeHtml(post.author)}</small>
            </article>
        `;
    }).join('');
}

// Renderiza los Proyectos Destacados con botón "Ver más >" que abre ventana flotante
function renderProjects(projects) {
    const projContainer = document.getElementById('projects-feed');
    if (!projContainer) return;

    const visible = (projects || []).filter(p => (p.status || 'Publicado') === 'Publicado');
    loadedProjects = visible;

    if (visible.length === 0) {
        projContainer.innerHTML = '<p style="color:#9CA3AF; text-align:center;">Próximamente proyectos destacados.</p>';
        return;
    }

    projContainer.innerHTML = visible.map((proj, index) => `
        <article class="project-card">
            <h4>${escapeHtml(proj.title)}</h4>
            <p>${escapeHtml(proj.description)}</p>
            <button type="button" class="btn-orange" onclick="openProjectModal(${index})">Ver más &gt;</button>
        </article>
    `).join('');
}

// Control de Ventana Flotante (Modal) + Carrusel
function updateCarouselSlide() {
    const imgEl = document.getElementById('modal-current-img');
    const captionEl = document.getElementById('modal-img-caption');
    const counterEl = document.getElementById('carousel-counter');
    const dotsEl = document.getElementById('carousel-dots');

    const current = modalImages[modalSlideIndex];
    if (!current) return;

    imgEl.src = current.src;
    imgEl.alt = current.caption || 'Imagen de referencia del proyecto';

    if (current.caption && current.caption.trim()) {
        captionEl.textContent = current.caption;
        captionEl.hidden = false;
    } else {
        captionEl.hidden = true;
    }

    if (modalImages.length > 1) {
        counterEl.textContent = `${modalSlideIndex + 1} / ${modalImages.length}`;
        dotsEl.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === modalSlideIndex);
        });
    }
}

window.openProjectModal = function(index) {
    const proj = loadedProjects[index];
    if (!proj) return;

    const modal = document.getElementById('project-modal');
    document.getElementById('modal-project-title').textContent = proj.detailTitle || proj.title;
    document.getElementById('modal-project-desc').textContent = proj.fullDescription || proj.description || '';

    const mediaWrapper = document.getElementById('modal-media-wrapper');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const counterEl = document.getElementById('carousel-counter');
    const dotsEl = document.getElementById('carousel-dots');

    modalImages = Array.isArray(proj.images) ? proj.images.filter(i => i && i.src) : [];
    modalSlideIndex = 0;

    if (modalImages.length > 0) {
        mediaWrapper.hidden = false;
        const isCarousel = modalImages.length > 1;
        prevBtn.hidden = !isCarousel;
        nextBtn.hidden = !isCarousel;
        counterEl.hidden = !isCarousel;
        dotsEl.hidden = !isCarousel;

        if (isCarousel) {
            dotsEl.innerHTML = modalImages.map((_, i) => `
                <button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" aria-label="Ir a imagen ${i + 1}" onclick="goToModalSlide(${i})"></button>
            `).join('');
        } else {
            dotsEl.innerHTML = '';
        }
        updateCarouselSlide();
    } else {
        mediaWrapper.hidden = true;
    }

    const actionsEl = document.getElementById('modal-project-actions');
    const linkEl = document.getElementById('modal-project-link');
    if (proj.url && proj.url !== '#') {
        linkEl.href = proj.url;
        actionsEl.hidden = false;
    } else {
        actionsEl.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    document.querySelector('.project-modal-scroll').scrollTop = 0;
};

window.goToModalSlide = function(idx) {
    if (!modalImages.length) return;
    modalSlideIndex = (idx + modalImages.length) % modalImages.length;
    updateCarouselSlide();
};

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) modal.hidden = true;
    document.body.classList.remove('modal-open');
}

function recordLocalVisit() {
    const visits = parseInt(localStorage.getItem('carlos_cms_visits') || '0', 10) + 1;
    localStorage.setItem('carlos_cms_visits', String(visits));
    const today = new Date().toISOString().slice(0, 10);
    const daily = JSON.parse(localStorage.getItem('carlos_cms_daily_visits') || '{}');
    daily[today] = (daily[today] || 0) + 1;
    localStorage.setItem('carlos_cms_daily_visits', JSON.stringify(daily));
}

document.addEventListener('DOMContentLoaded', async () => {
    // Eventos de la ventana flotante "Ver más"
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeProjectModal();
        });
    }
    if (prevBtn) prevBtn.addEventListener('click', () => window.goToModalSlide(modalSlideIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => window.goToModalSlide(modalSlideIndex + 1));

    document.addEventListener('keydown', (e) => {
        if (!modal || modal.hidden) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft' && modalImages.length > 1) window.goToModalSlide(modalSlideIndex - 1);
        if (e.key === 'ArrowRight' && modalImages.length > 1) window.goToModalSlide(modalSlideIndex + 1);
    });

    // Carga de datos (AWS EC2 API o respaldo local)
    const apiBase = resolveApiUrl();
    if (apiBase) {
        try {
            fetch(`${apiBase}/visits`, { method: 'POST' }).catch(() => {});
            const [postsRes, projRes] = await Promise.all([
                fetch(`${apiBase}/posts`),
                fetch(`${apiBase}/projects`)
            ]);
            if (postsRes.ok) renderBlogPosts(await postsRes.json());
            if (projRes.ok) renderProjects(await projRes.json());
            return;
        } catch (err) {
            console.warn('API no disponible, usando modo local:', err);
        }
    }

    recordLocalVisit();
    const localPosts = JSON.parse(localStorage.getItem('carlos_cms_posts') || '[]')
        .filter(p => p.status === 'Publicado');
    renderBlogPosts(localPosts);

    const storedProjects = JSON.parse(localStorage.getItem('carlos_cms_projects') || 'null');
    renderProjects(storedProjects && storedProjects.length ? storedProjects : FALLBACK_PROJECTS);
});
