// ============================================================
// CMS v2 - Gestión de Artículos (con imágenes al final) y
// Proyectos Destacados (Tarjeta + Plantilla "Ver más" con carrusel)
// ============================================================
const IS_FILE_PROTOCOL = window.location.protocol === 'file:';
const STORAGE_KEYS = {
    POSTS: 'carlos_cms_posts',
    PROJECTS: 'carlos_cms_projects',
    VISITS: 'carlos_cms_visits',
    DAILY_VISITS: 'carlos_cms_daily_visits',
    ACTIVITY: 'carlos_cms_activity',
    API_URL: 'carlos_cms_api_url',
    AUTH_TOKEN: 'carlos_cms_token'
};

const LOCAL_PASSWORD_SHA256 = '17703aee7300da63fa7f51d9940326d03f9cad8e926c74e5cf449f5f9fe7a648';

const DEFAULT_POSTS = [
    {
        id: 'post-1',
        title: 'Monitor AWS EC2 con alertas en Telegram',
        slug: 'monitor-aws-ec2-telegram',
        category: 'Infraestructura / Linux',
        author: 'Carlos Adrian Alarcón Valencia',
        excerpt: 'Script de automatización en Bash para monitorear recursos en Ubuntu y enviar alertas en tiempo real.',
        content: 'Documentación del monitoreo de CPU y memoria en instancias AWS EC2 usando cronjobs y la API de Telegram.',
        images: [],
        status: 'Borrador',
        updatedAt: 'Hoy'
    },
    {
        id: 'post-2',
        title: 'Arquitectura Backend de Deco-One',
        slug: 'deco-one-backend',
        category: 'Desarrollo Web',
        author: 'Carlos Adrian Alarcón Valencia',
        excerpt: 'Cómo diseñé la base de datos relacional y las rutas API para gestionar inventario y reservas de eventos.',
        content: 'El sistema organiza paquetes, inventario y clientes utilizando MySQL y endpoints REST desarrollados en Java.',
        images: [],
        status: 'Publicado',
        updatedAt: 'Hoy'
    }
];

const DEFAULT_PROJECTS = [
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

// SHA-256 en JS puro
function sha256(ascii) {
    function rightRotate(v, a) { return (v >>> a) | (v << (32 - a)); }
    const mathPow = Math.pow, maxWord = mathPow(2, 32);
    let result = '', words = [], asciiBitLength = ascii.length * 8;
    let hash = sha256.h = sha256.h || [], k = sha256.k = sha256.k || [];
    let primeCounter = k.length, isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
            for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
            hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
            k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
        const j = ascii.charCodeAt(i);
        words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = (asciiBitLength);
    for (let j = 0; j < words.length;) {
        const w = words.slice(j, j += 16), oldHash = hash;
        hash = hash.slice(0, 8);
        for (let i = 0; i < 64; i++) {
            const w15 = w[i - 15], w2 = w[i - 2];
            const a = hash[0], e = hash[4];
            const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i]
                + (w[i] = (i < 16) ? w[i] : (
                    w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                    + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                ) | 0);
            const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
            hash = [(temp1 + temp2) | 0].concat(hash);
            hash[4] = (hash[4] + temp1) | 0;
        }
        for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
        for (let j = 3; j + 1; j--) {
            const b = (hash[i] >> (j * 8)) & 255;
            result += ((b < 16) ? 0 : '') + b.toString(16);
        }
    }
    return result;
}

function getApiBaseUrl() {
    const saved = (localStorage.getItem(STORAGE_KEYS.API_URL) || '').trim();
    if (saved) return saved.replace(/\/+$/, '');
    if (!IS_FILE_PROTOCOL && !window.location.hostname.endsWith('github.io') && window.location.port !== '5500') {
        return '/api';
    }
    return '';
}

let state = {
    useRemoteApi: false,
    posts: [],
    projects: [],
    stats: { totalVisits: 0, chartLabels: [], chartData: [] },
    activity: []
};

// Listas temporales de imágenes dentro de los editores
let draftPostImages = [];
let draftProjectImages = [];
let currentPostFilter = 'all';
let currentProjFilter = 'all';
let trafficChart = null;

// Comprime imágenes en cliente para que funcionen rápido en localStorage y sin saturar
function compressImageFile(file, maxWidth = 1100, quality = 0.78) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                let w = img.width;
                let h = img.height;
                if (w > maxWidth) {
                    h = Math.round((h * maxWidth) / w);
                    w = maxWidth;
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = reject;
            img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Normaliza registros antiguos
function normalizePost(p) {
    let images = Array.isArray(p.images) ? p.images : [];
    if (images.length === 0 && p.image) {
        images = [{ src: p.image, caption: '' }];
    }
    return { ...p, images };
}

function normalizeProject(pr) {
    return {
        ...pr,
        detailTitle: pr.detailTitle || pr.title || '',
        fullDescription: pr.fullDescription || pr.description || '',
        images: Array.isArray(pr.images) ? pr.images : [],
        status: pr.status || 'Publicado'
    };
}

const DataService = {
    async checkApiHealth() {
        const base = getApiBaseUrl();
        if (!base) return false;
        try {
            const res = await fetch(`${base}/health`);
            return res.ok;
        } catch {
            return false;
        }
    },

    authHeaders() {
        const token = sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) || '';
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        };
    },

    async uploadImage(file) {
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            const formData = new FormData();
            formData.append('file', file);
            const token = sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) || '';
            const res = await fetch(`${base}/admin/upload`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            if (res.ok) {
                const data = await res.json();
                return data.url;
            }
        }
        return await compressImageFile(file);
    },

    async login(password) {
        state.useRemoteApi = await this.checkApiHealth();
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            const res = await fetch(`${base}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
            });
            if (!res.ok) return false;
            const data = await res.json();
            sessionStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
            return true;
        }
        if (sha256(password) === LOCAL_PASSWORD_SHA256) {
            sessionStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'local-session');
            return true;
        }
        return false;
    },

    initLocalDefaults() {
        if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
            localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(DEFAULT_POSTS));
        }
        if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
            localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
        }
        if (!localStorage.getItem(STORAGE_KEYS.ACTIVITY)) {
            this.logLocalActivity('CMS inicializado en modo local');
        }
    },

    logLocalActivity(message) {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY) || '[]');
        const now = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
        list.unshift({ message, time: now });
        localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(list.slice(0, 6)));
    },

    getLast7DaysLocal() {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.DAILY_VISITS) || '{}');
        const labels = [];
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const iso = d.toISOString().slice(0, 10);
            labels.push(d.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric' }));
            data.push(raw[iso] || 0);
        }
        return { labels, data };
    },

    async loadAll() {
        state.useRemoteApi = await this.checkApiHealth();
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            const headers = this.authHeaders();
            const [postsRes, projRes, statsRes] = await Promise.all([
                fetch(`${base}/admin/posts`, { headers }),
                fetch(`${base}/admin/projects`, { headers }),
                fetch(`${base}/stats`, { headers })
            ]);
            if (postsRes.status === 401 || statsRes.status === 401) {
                logout();
                return;
            }
            state.posts = (await postsRes.json()).map(normalizePost);
            state.projects = (await projRes.json()).map(normalizeProject);
            const stats = await statsRes.json();
            state.stats = stats;
            state.activity = stats.activity || [];
        } else {
            this.initLocalDefaults();
            state.posts = JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || '[]').map(normalizePost);
            state.projects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]').map(normalizeProject);
            const totalVisits = parseInt(localStorage.getItem(STORAGE_KEYS.VISITS) || '0', 10);
            const chart = this.getLast7DaysLocal();
            state.stats = { totalVisits, chartLabels: chart.labels, chartData: chart.data };
            state.activity = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY) || '[]');
        }
    },

    async savePost(postObj) {
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            const method = postObj.id ? 'PUT' : 'POST';
            const url = postObj.id ? `${base}/admin/posts/${postObj.id}` : `${base}/admin/posts`;
            const res = await fetch(url, {
                method,
                headers: this.authHeaders(),
                body: JSON.stringify(postObj)
            });
            if (!res.ok) throw new Error('Error al guardar artículo');
        } else {
            const posts = JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || '[]');
            const today = new Date().toLocaleDateString('es-MX');
            if (postObj.id) {
                const idx = posts.findIndex(p => String(p.id) === String(postObj.id));
                if (idx !== -1) posts[idx] = { ...posts[idx], ...postObj, updatedAt: today };
                this.logLocalActivity(`Artículo actualizado: "${postObj.title}" (${postObj.status})`);
            } else {
                posts.unshift({ ...postObj, id: 'post-' + Date.now(), updatedAt: today });
                this.logLocalActivity(`Nuevo artículo: "${postObj.title}" (${postObj.status})`);
            }
            try {
                localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
            } catch (e) {
                alert('Las imágenes superan el límite de almacenamiento local del navegador. Usa menos imágenes o despliega el backend en AWS EC2.');
                throw e;
            }
        }
    },

    async deletePost(id) {
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            await fetch(`${base}/admin/posts/${id}`, {
                method: 'DELETE',
                headers: this.authHeaders()
            });
        } else {
            const posts = JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || '[]')
                .filter(p => String(p.id) !== String(id));
            localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
            this.logLocalActivity('Artículo eliminado');
        }
    },

    async saveProject(projObj) {
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            const method = projObj.id ? 'PUT' : 'POST';
            const url = projObj.id ? `${base}/admin/projects/${projObj.id}` : `${base}/admin/projects`;
            const res = await fetch(url, {
                method,
                headers: this.authHeaders(),
                body: JSON.stringify(projObj)
            });
            if (!res.ok) throw new Error('Error al guardar proyecto');
        } else {
            const projects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
            if (projObj.id) {
                const idx = projects.findIndex(p => String(p.id) === String(projObj.id));
                if (idx !== -1) projects[idx] = { ...projects[idx], ...projObj };
                this.logLocalActivity(`Proyecto actualizado: "${projObj.title}"`);
            } else {
                projects.unshift({ ...projObj, id: 'proj-' + Date.now() });
                this.logLocalActivity(`Nuevo proyecto: "${projObj.title}"`);
            }
            try {
                localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
            } catch (e) {
                alert('Las imágenes superan el límite de almacenamiento local del navegador. Usa menos imágenes o despliega el backend en AWS EC2.');
                throw e;
            }
        }
    },

    async deleteProject(id) {
        if (state.useRemoteApi) {
            const base = getApiBaseUrl();
            await fetch(`${base}/admin/projects/${id}`, {
                method: 'DELETE',
                headers: this.authHeaders()
            });
        } else {
            const projects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]')
                .filter(p => String(p.id) !== String(id));
            localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
            this.logLocalActivity('Proyecto eliminado');
        }
    }
};

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text || '';
    return div.innerHTML;
}

function generateSlug(text) {
    return text.toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
}

// Navegación entre vistas (los editores resaltan su sección padre en el menú)
function switchView(viewName) {
    document.querySelectorAll('.cms-view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) targetView.classList.add('active');

    const parentNavMap = {
        dashboard: 'dashboard',
        posts: 'posts',
        editor: 'posts',
        projects: 'projects',
        'project-editor': 'projects',
        api: 'api'
    };
    const navKey = parentNavMap[viewName] || viewName;
    const targetBtn = document.querySelector(`.nav-item[data-view="${navKey}"]`);
    if (targetBtn) targetBtn.classList.add('active');

    const titles = {
        dashboard: 'CENTRO DE CONTROL',
        posts: 'BORRADORES Y PUBLICACIONES',
        editor: 'EDITOR DE ARTÍCULO',
        projects: 'PROYECTOS DESTACADOS',
        'project-editor': 'EDITOR DE PROYECTO',
        api: 'API REST Y AWS EC2'
    };
    document.getElementById('view-title').textContent = titles[viewName] || 'CMS';
}

function switchProjectTab(tabName) {
    document.querySelectorAll('.mode-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.proj-tab-panel').forEach(p => p.classList.remove('active'));
    const btn = document.querySelector(`.mode-tab[data-proj-tab="${tabName}"]`);
    const panel = document.getElementById(`proj-tab-${tabName}`);
    if (btn) btn.classList.add('active');
    if (panel) panel.classList.add('active');
}

async function refreshDashboard() {
    await DataService.loadAll();
    renderAll();
}

function renderAll() {
    const publishedPosts = state.posts.filter(p => p.status === 'Publicado').length;
    const draftPosts = state.posts.filter(p => p.status === 'Borrador').length;
    const publishedProjects = state.projects.filter(p => p.status === 'Publicado').length;
    const draftProjects = state.projects.filter(p => p.status === 'Borrador').length;

    document.getElementById('kpi-visits').textContent = (state.stats.totalVisits || 0).toLocaleString('es-MX');
    document.getElementById('kpi-published').textContent = publishedPosts;
    document.getElementById('kpi-drafts').textContent = draftPosts + draftProjects;
    document.getElementById('kpi-projects').textContent = publishedProjects;

    const pill = document.getElementById('api-status-pill');
    pill.innerHTML = state.useRemoteApi
        ? `<span>AWS EC2 Conectado</span><span class="dot-green"></span>`
        : `<span>Modo Local (Prototipo)</span><span class="dot-green"></span>`;

    document.getElementById('api-url-input').value = localStorage.getItem(STORAGE_KEYS.API_URL) || '';

    renderDashboardTable();
    renderPostsTable();
    renderProjectsList();
    renderActivity();
    renderChart();
}

function renderDashboardTable() {
    const tbody = document.getElementById('dashboard-posts-tbody');
    const combined = [
        ...state.posts.slice(0, 3).map(p => ({ id: p.id, title: p.title, type: 'Artículo', status: p.status })),
        ...state.projects.slice(0, 3).map(pr => ({ id: pr.id, title: pr.title, type: 'Proyecto', status: pr.status }))
    ];

    tbody.innerHTML = combined.map(item => `
        <tr>
            <td><strong>${escapeHtml(item.title)}</strong></td>
            <td><span class="badge-muted">${item.type}</span></td>
            <td><span class="status-badge ${item.status === 'Publicado' ? 'published' : 'draft'}">${escapeHtml(item.status)}</span></td>
            <td>
                ${item.type === 'Artículo'
                    ? `<button class="icon-btn" onclick="editPost('${item.id}')" title="Editar artículo"><i class="fa-solid fa-pen"></i></button>`
                    : `<button class="icon-btn" onclick="editProject('${item.id}', 'card')" title="Editar proyecto"><i class="fa-solid fa-pen"></i></button>
                       <button class="icon-btn" onclick="editProject('${item.id}', 'vermas')" title="Editar Ver más"><i class="fa-solid fa-window-maximize"></i></button>`
                }
            </td>
        </tr>
    `).join('');
}

function renderPostsTable() {
    const tbody = document.getElementById('all-posts-tbody');
    const filtered = state.posts.filter(p => currentPostFilter === 'all' || p.status === currentPostFilter);
    if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#6B7280; padding:24px;">No hay artículos en esta categoría.</td></tr>`;
        return;
    }
    tbody.innerHTML = filtered.map(post => `
        <tr>
            <td>
                <strong>${escapeHtml(post.title)}</strong>
                <span class="slug-sub">/blog/${escapeHtml(post.slug)}</span>
            </td>
            <td>${escapeHtml(post.category)}</td>
            <td><span class="badge-muted"><i class="fa-regular fa-image"></i> ${(post.images || []).length}</span></td>
            <td><span class="status-badge ${post.status === 'Publicado' ? 'published' : 'draft'}">${escapeHtml(post.status)}</span></td>
            <td>
                <button class="icon-btn" onclick="editPost('${post.id}')" title="Editar"><i class="fa-solid fa-pen"></i></button>
                <button class="icon-btn" onclick="togglePostStatus('${post.id}')" title="Cambiar estado"><i class="fa-solid fa-repeat"></i></button>
                <button class="icon-btn delete" onclick="deletePost('${post.id}')" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderProjectsList() {
    const container = document.getElementById('projects-list-container');
    const filtered = state.projects.filter(p => currentProjFilter === 'all' || p.status === currentProjFilter);
    if (!filtered.length) {
        container.innerHTML = `<p class="media-empty-hint">No hay proyectos en esta categoría.</p>`;
        return;
    }
    container.innerHTML = filtered.map(proj => `
        <div class="mini-project-card">
            <div>
                <h4>${escapeHtml(proj.title)}</h4>
                <p>${escapeHtml(proj.description)}</p>
                <div class="mini-project-meta">
                    <span class="status-badge ${proj.status === 'Publicado' ? 'published' : 'draft'}">${escapeHtml(proj.status)}</span>
                    <span class="badge-muted">
                        <i class="fa-solid fa-images"></i> ${(proj.images || []).length} img en "Ver más"
                        ${(proj.images || []).length > 1 ? ' (Carrusel)' : ''}
                    </span>
                </div>
            </div>
            <div class="project-row-actions">
                <button type="button" class="btn-outline-sm" onclick="editProject('${proj.id}', 'card')">
                    <i class="fa-solid fa-pen"></i> Editar tarjeta
                </button>
                <button type="button" class="btn-outline-sm" onclick="editProject('${proj.id}', 'vermas')">
                    <i class="fa-solid fa-window-maximize"></i> Editar "Ver más"
                </button>
                <button type="button" class="icon-btn" onclick="toggleProjectStatus('${proj.id}')" title="Cambiar estado">
                    <i class="fa-solid fa-repeat"></i>
                </button>
                <button type="button" class="icon-btn delete" onclick="deleteProject('${proj.id}')" title="Eliminar">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderActivity() {
    const ul = document.getElementById('activity-log');
    ul.innerHTML = state.activity.map(item => `
        <li>${escapeHtml(item.message)}<small>${escapeHtml(item.time)}</small></li>
    `).join('');
}

function renderChart() {
    const ctx = document.getElementById('trafficChart');
    if (!ctx) return;

    const labels = state.stats.chartLabels || ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const values = state.stats.chartData || [0, 0, 0, 0, 0, 0, 0];

    if (trafficChart) {
        trafficChart.data.labels = labels;
        trafficChart.data.datasets[0].data = values;
        trafficChart.update();
        return;
    }

    const gradientOrange = ctx.getContext('2d').createLinearGradient(0, 0, 0, 260);
    gradientOrange.addColorStop(0, 'rgba(255, 87, 34, 0.38)');
    gradientOrange.addColorStop(1, 'rgba(255, 87, 34, 0.0)');

    trafficChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Visitas Reales (Landing)',
                data: values,
                borderColor: '#FF5722',
                backgroundColor: gradientOrange,
                borderWidth: 3,
                tension: 0.35,
                fill: true,
                pointBackgroundColor: '#FF8C00',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#9CA3AF' } } },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9CA3AF' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9CA3AF', stepSize: 1 }, beginAtZero: true }
            }
        }
    });
}

// Renderizado de listas de imágenes en editores (Artículos y Proyectos)
function renderMediaList(containerId, list, type) {
    const container = document.getElementById(containerId);
    if (!list.length) {
        container.innerHTML = `<p class="media-empty-hint">Aún no has agregado imágenes.</p>`;
        return;
    }
    container.innerHTML = list.map((img, idx) => `
        <div class="media-item-row">
            <img src="${escapeHtml(img.src)}" alt="Vista previa ${idx + 1}">
            <div class="media-item-fields">
                <input type="text" value="${escapeHtml(img.caption || '')}"
                    placeholder="Descripción de la imagen ${idx + 1}..."
                    oninput="updateMediaCaption('${type}', ${idx}, this.value)">
            </div>
            <div class="media-item-controls">
                <button type="button" class="icon-btn" onclick="moveMediaItem('${type}', ${idx}, -1)" title="Subir orden" ${idx === 0 ? 'disabled' : ''}>
                    <i class="fa-solid fa-arrow-up"></i>
                </button>
                <button type="button" class="icon-btn" onclick="moveMediaItem('${type}', ${idx}, 1)" title="Bajar orden" ${idx === list.length - 1 ? 'disabled' : ''}>
                    <i class="fa-solid fa-arrow-down"></i>
                </button>
                <button type="button" class="icon-btn delete" onclick="removeMediaItem('${type}', ${idx})" title="Quitar imagen">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

window.updateMediaCaption = function(type, idx, value) {
    const list = type === 'post' ? draftPostImages : draftProjectImages;
    if (list[idx]) list[idx].caption = value;
};

window.moveMediaItem = function(type, idx, delta) {
    const list = type === 'post' ? draftPostImages : draftProjectImages;
    const newIdx = idx + delta;
    if (newIdx < 0 || newIdx >= list.length) return;
    [list[idx], list[newIdx]] = [list[newIdx], list[idx]];
    renderMediaList(type === 'post' ? 'post-images-preview' : 'proj-images-preview', list, type);
};

window.removeMediaItem = function(type, idx) {
    const list = type === 'post' ? draftPostImages : draftProjectImages;
    list.splice(idx, 1);
    renderMediaList(type === 'post' ? 'post-images-preview' : 'proj-images-preview', list, type);
};

// Abrir Editor de Artículos (Solo desde Añadir o Editar)
function openNewPostEditor() {
    document.getElementById('post-form').reset();
    document.getElementById('post-id').value = '';
    document.getElementById('post-author').value = 'Carlos Adrian Alarcón Valencia';
    document.getElementById('editor-mode-label').textContent = 'Nuevo Borrador';
    draftPostImages = [];
    renderMediaList('post-images-preview', draftPostImages, 'post');
    switchView('editor');
}

window.editPost = function(id) {
    const post = state.posts.find(p => String(p.id) === String(id));
    if (!post) return;
    document.getElementById('post-id').value = post.id;
    document.getElementById('post-title').value = post.title;
    document.getElementById('post-slug').value = post.slug;
    document.getElementById('post-category').value = post.category;
    document.getElementById('post-author').value = post.author;
    document.getElementById('post-excerpt').value = post.excerpt || '';
    document.getElementById('post-content').value = post.content || '';
    document.getElementById('post-status').value = post.status;
    document.getElementById('editor-mode-label').textContent = `Editando: ${post.title}`;
    draftPostImages = (post.images || []).map(img => ({ ...img }));
    renderMediaList('post-images-preview', draftPostImages, 'post');
    switchView('editor');
};

window.togglePostStatus = async function(id) {
    const post = state.posts.find(p => String(p.id) === String(id));
    if (!post) return;
    const nextStatus = post.status === 'Publicado' ? 'Borrador' : 'Publicado';
    await DataService.savePost({ ...post, status: nextStatus });
    await refreshDashboard();
    showToast(`Artículo marcado como ${nextStatus}`);
};

window.deletePost = async function(id) {
    if (!confirm('¿Eliminar este artículo permanentemente?')) return;
    await DataService.deletePost(id);
    await refreshDashboard();
    showToast('Artículo eliminado');
};

// Abrir Editor de Proyectos (Pestaña Tarjeta o Pestaña "Ver más")
function openNewProjectEditor() {
    document.getElementById('project-editor-form').reset();
    document.getElementById('proj-id').value = '';
    document.getElementById('proj-status').value = 'Publicado';
    document.getElementById('proj-editor-mode-label').textContent = 'Nuevo Proyecto';
    draftProjectImages = [];
    renderMediaList('proj-images-preview', draftProjectImages, 'project');
    switchProjectTab('card');
    switchView('project-editor');
}

window.editProject = function(id, initialTab = 'card') {
    const proj = state.projects.find(p => String(p.id) === String(id));
    if (!proj) return;
    document.getElementById('proj-id').value = proj.id;
    document.getElementById('proj-title').value = proj.title;
    document.getElementById('proj-desc').value = proj.description || '';
    document.getElementById('proj-url').value = proj.url || '';
    document.getElementById('proj-status').value = proj.status || 'Publicado';
    document.getElementById('proj-detail-title').value = proj.detailTitle || proj.title;
    document.getElementById('proj-full-desc').value = proj.fullDescription || proj.description || '';
    document.getElementById('proj-editor-mode-label').textContent = `Editando: ${proj.title}`;
    draftProjectImages = (proj.images || []).map(img => ({ ...img }));
    renderMediaList('proj-images-preview', draftProjectImages, 'project');
    switchProjectTab(initialTab);
    switchView('project-editor');
};

window.toggleProjectStatus = async function(id) {
    const proj = state.projects.find(p => String(p.id) === String(id));
    if (!proj) return;
    const nextStatus = proj.status === 'Publicado' ? 'Borrador' : 'Publicado';
    await DataService.saveProject({ ...proj, status: nextStatus });
    await refreshDashboard();
    showToast(`Proyecto marcado como ${nextStatus}`);
};

window.deleteProject = async function(id) {
    if (!confirm('¿Eliminar este proyecto permanentemente?')) return;
    await DataService.deleteProject(id);
    await refreshDashboard();
    showToast('Proyecto eliminado');
};

function unlockCMS() {
    document.getElementById('login-overlay').hidden = true;
    document.getElementById('cms-app').hidden = false;
    refreshDashboard();
}

function logout() {
    sessionStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    document.getElementById('cms-app').hidden = true;
    document.getElementById('login-overlay').hidden = false;
    document.getElementById('login-password').value = '';
}

document.addEventListener('DOMContentLoaded', () => {
    if (sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)) {
        unlockCMS();
    }

    document.getElementById('toggle-password').addEventListener('click', () => {
        const input = document.getElementById('login-password');
        const icon = document.querySelector('#toggle-password i');
        const isPwd = input.type === 'password';
        input.type = isPwd ? 'text' : 'password';
        icon.className = isPwd ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errEl = document.getElementById('login-error');
        errEl.hidden = true;
        const password = document.getElementById('login-password').value;
        const ok = await DataService.login(password);
        if (ok) unlockCMS();
        else {
            errEl.textContent = 'Contraseña incorrecta. Intenta de nuevo.';
            errEl.hidden = false;
        }
    });

    document.getElementById('btn-logout').addEventListener('click', logout);

    // Navegación
    document.querySelectorAll('.nav-item').forEach(btn =>
        btn.addEventListener('click', () => switchView(btn.dataset.view))
    );
    document.querySelectorAll('[data-goto]').forEach(btn =>
        btn.addEventListener('click', () => switchView(btn.dataset.goto))
    );
    document.querySelectorAll('.mode-tab').forEach(btn =>
        btn.addEventListener('click', () => switchProjectTab(btn.dataset.projTab))
    );

    // Botones de apertura de editores
    document.getElementById('btn-quick-new').addEventListener('click', openNewPostEditor);
    document.getElementById('btn-posts-new').addEventListener('click', openNewPostEditor);
    document.getElementById('btn-cancel-edit').addEventListener('click', () => switchView('posts'));
    document.getElementById('btn-back-to-posts').addEventListener('click', () => switchView('posts'));

    document.getElementById('btn-new-project').addEventListener('click', openNewProjectEditor);
    document.getElementById('btn-cancel-project').addEventListener('click', () => switchView('projects'));
    document.getElementById('btn-back-to-projects').addEventListener('click', () => switchView('projects'));

    document.getElementById('post-title').addEventListener('input', (e) => {
        if (!document.getElementById('post-id').value) {
            document.getElementById('post-slug').value = generateSlug(e.target.value);
        }
    });

    document.querySelectorAll('.editor-toolbar button').forEach(btn => {
        btn.addEventListener('click', () => {
            const textarea = document.getElementById('post-content');
            textarea.value += (textarea.value ? '\n' : '') + btn.dataset.md;
            textarea.focus();
        });
    });

    // Filtros artículos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPostFilter = btn.dataset.filter;
            renderPostsTable();
        });
    });

    // Filtros proyectos
    document.querySelectorAll('.proj-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.proj-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentProjFilter = btn.dataset.projFilter;
            renderProjectsList();
        });
    });

    // Subir imágenes en Editor de Artículos
    document.getElementById('post-images-file').addEventListener('change', async (e) => {
        for (const file of e.target.files) {
            const src = await DataService.uploadImage(file);
            draftPostImages.push({ src, caption: '' });
        }
        e.target.value = '';
        renderMediaList('post-images-preview', draftPostImages, 'post');
        showToast('Imagen(es) agregada(s) al final del artículo');
    });

    document.getElementById('btn-add-post-image-url').addEventListener('click', () => {
        const urlIn = document.getElementById('post-image-url-input');
        const capIn = document.getElementById('post-image-caption-input');
        const src = urlIn.value.trim();
        if (!src) return;
        draftPostImages.push({ src, caption: capIn.value.trim() });
        urlIn.value = '';
        capIn.value = '';
        renderMediaList('post-images-preview', draftPostImages, 'post');
    });

    // Subir imágenes en Plantilla "Ver más" de Proyectos
    document.getElementById('proj-images-file').addEventListener('change', async (e) => {
        for (const file of e.target.files) {
            const src = await DataService.uploadImage(file);
            draftProjectImages.push({ src, caption: '' });
        }
        e.target.value = '';
        renderMediaList('proj-images-preview', draftProjectImages, 'project');
        showToast('Imagen(es) agregada(s) a la plantilla "Ver más"');
    });

    document.getElementById('btn-add-proj-image-url').addEventListener('click', () => {
        const urlIn = document.getElementById('proj-image-url-input');
        const capIn = document.getElementById('proj-image-caption-input');
        const src = urlIn.value.trim();
        if (!src) return;
        draftProjectImages.push({ src, caption: capIn.value.trim() });
        urlIn.value = '';
        capIn.value = '';
        renderMediaList('proj-images-preview', draftProjectImages, 'project');
    });

    // Guardar Artículo
    document.getElementById('post-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            id: document.getElementById('post-id').value || null,
            title: document.getElementById('post-title').value.trim(),
            slug: document.getElementById('post-slug').value.trim() || generateSlug(document.getElementById('post-title').value),
            category: document.getElementById('post-category').value,
            author: document.getElementById('post-author').value.trim(),
            excerpt: document.getElementById('post-excerpt').value.trim(),
            content: document.getElementById('post-content').value.trim(),
            images: draftPostImages,
            status: document.getElementById('post-status').value
        };
        await DataService.savePost(payload);
        showToast('Artículo guardado');
        await refreshDashboard();
        switchView('posts');
    });

    // Guardar Proyecto + Plantilla "Ver más"
    document.getElementById('project-editor-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('proj-title').value.trim();
        const description = document.getElementById('proj-desc').value.trim();
        const payload = {
            id: document.getElementById('proj-id').value || null,
            title,
            description,
            url: document.getElementById('proj-url').value.trim(),
            status: document.getElementById('proj-status').value,
            detailTitle: document.getElementById('proj-detail-title').value.trim() || title,
            fullDescription: document.getElementById('proj-full-desc').value.trim() || description,
            images: draftProjectImages
        };
        await DataService.saveProject(payload);
        showToast('Proyecto y vista "Ver más" guardados');
        await refreshDashboard();
        switchView('projects');
    });

    document.getElementById('btn-save-api').addEventListener('click', () => {
        const url = document.getElementById('api-url-input').value.trim();
        localStorage.setItem(STORAGE_KEYS.API_URL, url);
        showToast('URL guardada. Reconectando...');
        logout();
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
        const payload = {
            exportedAt: new Date().toISOString(),
            posts: state.posts,
            projects: state.projects
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'cms-carlos-respaldo.json';
        link.click();
        showToast('Respaldo JSON descargado');
    });
});
