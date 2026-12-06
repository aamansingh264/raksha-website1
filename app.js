
const MODELS_URL = 'models.json';

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('rakshaUser') || 'null');
  } catch {
    return null;
  }
}

function showTransition(url) {
  const layer = document.createElement('div');
  layer.className = 'transition-loader';
  layer.innerHTML = '<div class="loader-helmet"><img src="helmet-front.png" alt=""></div><b>RAKSHA</b><span>PREPARING YOUR RIDE</span><i></i>';
  document.body.appendChild(layer);
  setTimeout(() => location.href = url, 780);
}

function setupLinks() {
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank') return;

    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      showTransition(href);
    });
  });
}

function guardPage() {
  const protectedPage = ['new-models.html', 'product.html', 'dashboard.html'].some(p => location.pathname.endsWith(p));

  if (protectedPage && !getUser()) {
    location.replace('login.html');
    return false;
  }
  return true;
}

function openNewModels() {
  localStorage.setItem('rakshaShowNewPopup', '1');
  location.href = 'new-models.html';
}

async function renderModels() {
  const grid = document.getElementById('modelGrid');
  if (!grid) return;

  try {
    const response = await fetch(MODELS_URL);
    if (!response.ok) throw new Error('Models file not found');

    const data = await response.json();

    grid.innerHTML = data.map(m => `
      <a class="model-card" href="product.html?id=${encodeURIComponent(m.id)}">
        <div class="model-image">
          <img src="${m.img}" alt="${m.name}">
        </div>
        <div class="model-info">
          <small>${m.tag}</small>
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div class="model-meta">
            <b>${m.price}</b>
            <span>VIEW DETAILS ↗</span>
          </div>
        </div>
      </a>
    `).join('');
  } catch (error) {
    console.error('Could not load models:', error);
  }
}

async function renderProduct() {
  const root = document.getElementById('productDetail');
  if (!root) return;

  try {
    const id = new URLSearchParams(location.search).get('id');
    const response = await fetch(MODELS_URL);
    if (!response.ok) throw new Error('Models file not found');

    const data = await response.json();
    const m = data.find(x => x.id === id) || data[0];

    document.title = m.name + ' | RAKSHA';

    root.innerHTML = `
      <div class="detail-image">
        <img src="${m.img}" alt="${m.name}">
      </div>
      <div class="detail-info">
        <div class="eyebrow">${m.tag}</div>
        <h1>${m.name}</h1>
        <div class="detail-price">${m.price}</div>
        <p class="detail-desc">${m.desc}</p>
        <h3>FEATURES & HIGHLIGHTS</h3>
        <ul class="detail-features">
          ${m.features.map(x => `<li>${x}</li>`).join('')}
        </ul>
        <div class="spec-note">${m.spec}</div>
        <a class="primary-btn" href="new-models.html#models">← BACK TO ALL MODELS</a>
      </div>`;
  } catch (error) {
    console.error('Could not load product:', error);
  }
}

function showNewModelsPopup() {
  if (localStorage.getItem('rakshaShowNewPopup') !== '1') return;

  localStorage.removeItem('rakshaShowNewPopup');

  const modal = document.createElement('div');
  modal.className = 'new-popup';
  modal.innerHTML = `
    <div class="popup-card">
      <button class="popup-x" aria-label="Close">×</button>
      <div class="popup-kicker">THE RAKSHA COLLECTION JUST GOT BIGGER</div>
      <div class="popup-r">R</div>
      <h2>NEW MODELS<br><em>ADDED.</em></h2>
      <p>Meet all seven RAKSHA helmet models. Find the one made for your ride.</p>
      <button class="primary-btn popup-view">VIEW MODELS ↗</button>
    </div>`;

  document.body.appendChild(modal);

  const close = () => {
    modal.classList.add('out');
    setTimeout(() => modal.remove(), 350);
  };

  modal.querySelector('.popup-view').addEventListener('click', close);
  modal.querySelector('.popup-x').addEventListener('click', close);
}

document.addEventListener('DOMContentLoaded', async () => {
  const loader = document.getElementById('introLoader');
  if (loader) setTimeout(() => loader.classList.add('hide'), 900);

  setupLinks();

  if (!guardPage()) return;

  const login = document.getElementById('loginForm');

  if (login) login.addEventListener('submit', e => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    let users = {};
    try {
      users = JSON.parse(localStorage.getItem('rakshaUsers') || '{}');
    } catch {}

    if (!users[email] || users[email].password !== password) {
      document.getElementById('formMessage').textContent = 'Email or password is incorrect. Please try again.';
      return;
    }

    localStorage.setItem('rakshaUser', JSON.stringify({ name: users[email].name, email }));
    openNewModels();
  });

  const register = document.getElementById('registerForm');

  if (register) register.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;

    let users = {};
    try {
      users = JSON.parse(localStorage.getItem('rakshaUsers') || '{}');
    } catch {}

    if (users[email]) {
      document.getElementById('formMessage').textContent = 'This email is already registered. Please login.';
      return;
    }

    users[email] = { name, password };
    localStorage.setItem('rakshaUsers', JSON.stringify(users));
    localStorage.setItem('rakshaUser', JSON.stringify({ name, email }));
    openNewModels();
  });

  const user = getUser();
  const label = document.getElementById('userLabel');
  if (label && user) label.textContent = 'Hi, ' + user.name;

  const logout = document.getElementById('logoutBtn');

  if (logout) logout.addEventListener('click', () => {
    localStorage.removeItem('rakshaUser');
    localStorage.removeItem('rakshaShowNewPopup');
    location.href = 'index.html';
  });

  await renderModels();
  await renderProduct();
  showNewModelsPopup();
});
