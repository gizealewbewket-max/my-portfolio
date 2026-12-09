/* ============================================================
   PORTFOLIO SCRIPT — Full Implementation
   ============================================================ */

// ========== 1. LOADER ==========
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 600);
  }
});

// ========== 2. LANGUAGE TOGGLE ==========
let currentLang = 'am';

function toggleLanguage(forceLang = null) {
  if (forceLang === 'am' || forceLang === 'en') {
    currentLang = forceLang;
  } else {
    currentLang = currentLang === 'am' ? 'en' : 'am';
  }

  const label = document.getElementById('langLabel');
  if (label) {
    label.textContent = currentLang === 'am' ? 'English' : 'አማርኛ';
  }
  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-am][data-en]').forEach(el => {
    el.textContent = currentLang === 'am' ? el.dataset.am : el.dataset.en;
  });

  document.querySelectorAll('[data-am-placeholder][data-en-placeholder]').forEach(el => {
    el.placeholder = currentLang === 'am'
      ? el.dataset.amPlaceholder
      : el.dataset.enPlaceholder;
  });

  // Reset typing animation cleanly when language switches
  typeIndex = 0;
  charIndex = 0;
  isDeleting = false;

  localStorage.setItem('lang', currentLang);
}

// ========== 3. THEME TOGGLE ==========
function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Restore saved language and theme on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('lang');
  if (savedLang === 'en' || savedLang === 'am') {
    toggleLanguage(savedLang);
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = '☀️';
  }
});

// ========== 4. MOBILE MENU ==========
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// ========== 5. TYPING EFFECT ==========
const typedElement = document.getElementById('typed');
const phrasesAM = [
  'የፍሮንትኤንድ ገንቢ',
  'የEthioCoder ተማሪ',
  'ዌብ ማሳደግ እወዳለሁ',
  'ሁልጊዜ እየተማርኩ'
];
const phrasesEN = [
  'Frontend Developer',
  'EthioCoder Trainee',
  'Web Enthusiast',
  'Always Learning'
];

let typeIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typedElement) return;

  const phrases = currentLang === 'am' ? phrasesAM : phrasesEN;
  const current = phrases[typeIndex % phrases.length];

  if (isDeleting) {
    typedElement.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedElement.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typeIndex++;
    speed = 400;
  }

  setTimeout(typeLoop, speed);
}

if (typedElement) typeLoop();

// ========== 6. SKILL BAR ANIMATION ==========
function animateSkills() {
  document.querySelectorAll('.skill-fill').forEach(fill => {
    const width = fill.dataset.width || 0;
    fill.style.width = width + '%';
  });
}

// ========== 7. PROJECT FILTER ==========
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ========== 8. LIGHTBOX ==========
function openLightbox(imageSrc, captionText = '') {
  const lightbox = document.getElementById('lightbox');
  const imgElement = document.getElementById('lightboxImg');
  const captionElement = document.getElementById('lightboxCaption');

  if (!lightbox || !imgElement) return;

  imgElement.src = imageSrc;
  imgElement.alt = captionText || 'Certificate';
  if (captionElement) {
    captionElement.textContent = captionText;
  }

  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
  }
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeLightbox();
  }
});

// ========== 9. SCROLL REVEAL ==========
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      if (entry.target.id === 'skills') {
        animateSkills();
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section, .about-card, .project-card, .cert-card, .timeline-item').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ========== 10. BACK TO TOP ==========
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.style.opacity = window.scrollY > 400 ? '1' : '0.4';
  });
}

// ========== 11. ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--primary)';
    }
  });
});

// ========== 12. CONSOLE MESSAGE ==========
console.log('%c👋 ሰላም! Portfolio በራስህ ኮድ ተሠርቷል።', 'color:#e94560;font-size:16px;font-weight:bold;');
console.log('%cInterested in hiring me? → gizealewbewket@email.com', 'color:#1a1a2e;font-size:12px;');
// ========== 13. DYNAMIC PORTFOLIO UPLOAD & ADDITION ==========
const CUSTOM_DATA_KEY = 'portfolio_custom_data_v1';

function getCustomData() {
  try {
    const raw = localStorage.getItem(CUSTOM_DATA_KEY);
    return raw
      ? JSON.parse(raw)
      : { profileImg: '', skills: [], projects: [], certs: [], education: [] };
  } catch {
    return { profileImg: '', skills: [], projects: [], certs: [], education: [] };
  }
}

function saveCustomData(data) {
  localStorage.setItem(CUSTOM_DATA_KEY, JSON.stringify(data));
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function openManagerModal() {
  const modal = document.getElementById('managerModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeManagerModal() {
  const modal = document.getElementById('managerModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Tabs inside modal
document.querySelectorAll('.modal-tab').forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    document.querySelectorAll('.modal-tab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    tabBtn.classList.add('active');
    const panel = document.getElementById(tabBtn.dataset.tab);
    if (panel) panel.classList.add('active');
  });
});

// Close modal when clicking outside box
const managerModalEl = document.getElementById('managerModal');
if (managerModalEl) {
  managerModalEl.addEventListener('click', closeManagerModal);
}

// Render functions for custom items
function applyCustomProfilePhoto(dataUrl) {
  if (!dataUrl) return;
  const profileImg = document.querySelector('.profile-img');
  if (profileImg) profileImg.src = dataUrl;
}

function appendCustomSkill(skill) {
  const grid = document.querySelector('.skills-grid');
  if (!grid) return;

  const div = document.createElement('div');
  div.className = 'skill custom-item';
  div.innerHTML = `
    <div class="skill-header"><span>${skill.name}</span><span>${skill.percent}%</span></div>
    <div class="skill-bar"><div class="skill-fill" style="width: ${skill.percent}%" data-width="${skill.percent}"></div></div>
  `;
  grid.appendChild(div);
}

function appendCustomProject(proj) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const tagsHtml = (proj.tags || [])
    .filter(Boolean)
    .map((t) => `<span>${t.trim()}</span>`)
    .join('');

  const linkHtml = proj.link
    ? `<div class="project-overlay"><a href="${proj.link}" target="_blank" class="overlay-btn">Live Demo</a></div>`
    : '';

  const imgSrc = proj.img || 'assets/projects/weather-app.png';

  const article = document.createElement('article');
  article.className = 'project-card custom-item';
  article.dataset.category = proj.category || 'web';
  article.innerHTML = `
    <div class="project-image">
      <img src="${imgSrc}" alt="${proj.title}" onerror="this.style.display='none'">
      ${linkHtml}
    </div>
    <div class="project-info">
      <h3>${proj.title}</h3>
      <p>${proj.desc}</p>
      <div class="tech-tags">${tagsHtml}</div>
    </div>
  `;
  grid.appendChild(article);
}

function appendCustomCertificate(cert) {
  const grids = document.querySelectorAll('#certificates .cert-grid');
  const targetGrid = cert.group === 'grade' ? grids[1] : grids[0];
  if (!targetGrid) return;

  const card = document.createElement('div');
  card.className = 'cert-card custom-item';
  card.onclick = () => openLightbox(cert.img, cert.title);
  card.innerHTML = `
    <img src="${cert.img}" alt="${cert.title}">
    <div class="cert-info">
      <h4>${cert.title}</h4>
      <p>${cert.desc}</p>
    </div>
  `;
  targetGrid.appendChild(card);
}

function appendCustomEducation(edu) {
  const timeline = document.querySelector('#education .timeline');
  if (!timeline) return;

  const item = document.createElement('div');
  item.className = 'timeline-item custom-item';
  item.innerHTML = `
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <span class="timeline-date">${edu.date}</span>
      <h3>${edu.title}</h3>
      <p>${edu.desc}</p>
    </div>
  `;
  timeline.appendChild(item);
}

// Load saved custom items on page load
document.addEventListener('DOMContentLoaded', () => {
  const data = getCustomData();
  if (data.profileImg) applyCustomProfilePhoto(data.profileImg);
  (data.skills || []).forEach(appendCustomSkill);
  (data.projects || []).forEach(appendCustomProject);
  (data.certs || []).forEach(appendCustomCertificate);
  (data.education || []).forEach(appendCustomEducation);
});

// Save / Reset profile photo
const saveProfileBtn = document.getElementById('saveProfileBtn');
if (saveProfileBtn) {
  saveProfileBtn.addEventListener('click', async () => {
    const fileInput = document.getElementById('profileUploadInput');
    if (!fileInput || !fileInput.files.length) return;
    const dataUrl = await readFileAsDataURL(fileInput.files[0]);
    const data = getCustomData();
    data.profileImg = dataUrl;
    saveCustomData(data);
    applyCustomProfilePhoto(dataUrl);
    alert('Profile photo updated!');
  });
}

const resetProfileBtn = document.getElementById('resetProfileBtn');
if (resetProfileBtn) {
  resetProfileBtn.addEventListener('click', () => {
    const data = getCustomData();
    data.profileImg = '';
    saveCustomData(data);
    const profileImg = document.querySelector('.profile-img');
    if (profileImg) profileImg.src = 'assets/profile.jpg';
    alert('Profile photo reset to default.');
  });
}

// Add Skill
const skillForm = document.getElementById('tab-skill');
if (skillForm) {
  skillForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('skillNameInput').value.trim();
    const percent = Math.max(0, Math.min(100, Number(document.getElementById('skillPercentInput').value)));
    if (!name) return;

    const skill = { name, percent };
    const data = getCustomData();
    data.skills.push(skill);
    saveCustomData(data);
    appendCustomSkill(skill);
    skillForm.reset();
    alert('Skill added!');
  });
}

// Add Project
const projForm = document.getElementById('tab-project');
if (projForm) {
  projForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('projTitleInput').value.trim();
    const category = document.getElementById('projCategoryInput').value;
    const desc = document.getElementById('projDescInput').value.trim();
    const tags = document.getElementById('projTagsInput').value.split(',');
    const link = document.getElementById('projLinkInput').value.trim();
    const fileInput = document.getElementById('projImgInput');

    let img = '';
    if (fileInput && fileInput.files.length) {
      img = await readFileAsDataURL(fileInput.files[0]);
    }

    const proj = { title, category, desc, tags, link, img };
    const data = getCustomData();
    data.projects.push(proj);
    saveCustomData(data);
    appendCustomProject(proj);
    projForm.reset();
    alert('Project added!');
  });
}

// Add Certificate
const certForm = document.getElementById('tab-cert');
if (certForm) {
  certForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('certTitleInput').value.trim();
    const group = document.getElementById('certGroupInput').value;
    const desc = document.getElementById('certDescInput').value.trim();
    const fileInput = document.getElementById('certImgInput');

    if (!fileInput || !fileInput.files.length) return;
    const img = await readFileAsDataURL(fileInput.files[0]);

    const cert = { title, group, desc, img };
    const data = getCustomData();
    data.certs.push(cert);
    saveCustomData(data);
    appendCustomCertificate(cert);
    certForm.reset();
    alert('Certificate added!');
  });
}

// Add Education
const eduForm = document.getElementById('tab-edu');
if (eduForm) {
  eduForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('eduDateInput').value.trim();
    const title = document.getElementById('eduTitleInput').value.trim();
    const desc = document.getElementById('eduDescInput').value.trim();
    if (!date || !title || !desc) return;

    const edu = { date, title, desc };
    const data = getCustomData();
    data.education.push(edu);
    saveCustomData(data);
    appendCustomEducation(edu);
    eduForm.reset();
    alert('Education added!');
  });
}

// Export JSON & Reset Custom Items
const exportBtn = document.getElementById('exportDataBtn');
if (exportBtn) {
  exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(getCustomData(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });
}

const resetAllBtn = document.getElementById('resetAllDataBtn');
if (resetAllBtn) {
  resetAllBtn.addEventListener('click', () => {
    localStorage.removeItem(CUSTOM_DATA_KEY);
    location.reload();
  });
}