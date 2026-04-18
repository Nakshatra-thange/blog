/**
 * app.js — Core site logic.
 * No dependencies. Vanilla JS only.
 */

/* ══════════════════════════════════
   STATE
══════════════════════════════════ */
let currentFilter = 'all';
let prevPage      = 'home';

/* ══════════════════════════════════
   TOPIC COUNTS
══════════════════════════════════ */
const TAGS = ['Solana', 'DeFi', 'Systems', 'Cryptography', 'Infrastructure', 'Research'];

function buildTopicsGrid() {
  const grid = document.getElementById('topics-grid');
  if (!grid) return;

  grid.innerHTML = TAGS.map((tag, i) => {
    const count = POSTS.filter(p => p.tag === tag).length;
    const num   = String(i + 1).padStart(2, '0');
    return `
      <div class="topic-card" onclick="filterTech('${tag}')">
        <div class="topic-num">${num}</div>
        <div class="topic-name">${tag}</div>
        <div class="topic-count">${count} ${count === 1 ? 'post' : 'posts'}</div>
        <div class="topic-arrow">→</div>
      </div>`;
  }).join('');
}

/* ══════════════════════════════════
   POST CARD HTML
══════════════════════════════════ */
function postCardHTML(post, index, onclickStr) {
  return `
    <div class="post-item" onclick="${onclickStr}"
         style="opacity:0; animation: fadeUp 0.45s ${(index * 0.045).toFixed(2)}s var(--ease-expo) both;">
      <div class="post-item-bg"></div>
      <div class="post-item-content">
        <div class="post-tag">${post.tag}</div>
        <div class="post-title">${post.title}</div>
        <div class="post-excerpt">${post.excerpt}</div>
      </div>
      <div class="post-meta">
        <div class="post-date">${post.date}</div>
        <div class="post-readtime">${post.readtime}</div>
      </div>
    </div>`;
}

/* ══════════════════════════════════
   RENDER HELPERS
══════════════════════════════════ */
function renderPosts(containerId, posts, limit) {
  const el   = document.getElementById(containerId);
  const list = limit ? posts.slice(0, limit) : posts;

  if (!list.length) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-heading">No posts yet</div>
        <div class="empty-body">First post incoming.</div>
      </div>`;
    return false;
  }

  el.innerHTML = list
    .map((p, i) => postCardHTML(p, i, `openPost('${p.id}')`))
    .join('');
  return true;
}

function renderTechPosts() {
  const filtered =
    currentFilter === 'all'
      ? POSTS
      : POSTS.filter(p => p.tag === currentFilter);

  const hasContent = renderPosts('tech-posts', filtered);
  document.getElementById('empty-state').style.display =
    hasContent ? 'none' : 'block';
}

/* ══════════════════════════════════
   NAVIGATION
══════════════════════════════════ */
function goTo(page) {
  /* hide all pages */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  /* deactivate all nav links */
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  /* activate target */
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');

  const navEl = document.getElementById('nl-' + page);
  if (navEl) navEl.classList.add('active');

  /* per-page init */
  if (page === 'home') {
    renderPosts('home-posts', POSTS, 4);
    buildTopicsGrid();
  }
  if (page === 'tech') renderTechPosts();

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goBack() { goTo(prevPage); }

/* ══════════════════════════════════
   OPEN SINGLE POST
══════════════════════════════════ */
function openPost(id) {
  const post = POSTS.find(p => p.id === id);
  if (!post) return;

  /* remember where we came from */
  const active = document.querySelector('.page.active');
  prevPage = active ? active.id.replace('page-', '') : 'home';

  /* populate fields */
  document.getElementById('blog-category').textContent = post.tag;
  document.getElementById('blog-title').textContent    = post.title;
  document.getElementById('blog-author').textContent   = post.author;
  document.getElementById('blog-date').textContent     = post.date;
  document.getElementById('blog-readtime').textContent = post.readtime;
  document.getElementById('blog-body').innerHTML       = post.body;

  /* next post */
  const idx  = POSTS.findIndex(p => p.id === id);
  const next = POSTS[idx + 1];
  const nextWrap = document.getElementById('blog-next');

  if (next) {
    nextWrap.style.display = 'block';
    document.getElementById('blog-next-card').innerHTML =
      postCardHTML(next, 0, `openPost('${next.id}')`);
  } else {
    nextWrap.style.display = 'none';
  }

  goTo('blog');
}

/* ══════════════════════════════════
   FILTERS
══════════════════════════════════ */
function setFilter(btn, filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = filter;
  renderTechPosts();
}

function filterTech(tag) {
  goTo('tech');
  /* wait for page to mount, then apply filter */
  setTimeout(() => {
    const btn = Array.from(document.querySelectorAll('.filter-btn'))
      .find(b => b.textContent.trim() === tag);
    if (btn) setFilter(btn, tag);
  }, 60);
}

/* ══════════════════════════════════
   DARK MODE
══════════════════════════════════ */
function toggleTheme() {
  const html    = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

/* Apply saved / system preference immediately */
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

/* ══════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════ */
(function initCursor() {
  const dot  = document.getElementById('cur');
  const ring = document.getElementById('curRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  /* lagging ring */
  (function animRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  /* ring expand on interactive elements */
  const interactiveSelector = [
    '[onclick]', '.nav-link', '.topic-card',
    '.stack-tag', '.filter-btn', '.theme-toggle',
    '.post-item', '.blog-back', '.section-action',
    '.footer-link', 'a', 'button'
  ].join(',');

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactiveSelector)) {
      ring.style.width  = '44px';
      ring.style.height = '44px';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactiveSelector)) {
      ring.style.width  = '28px';
      ring.style.height = '28px';
    }
  });
})();

/* ══════════════════════════════════
   SCROLL PROGRESS BAR
══════════════════════════════════ */
(function initScrollBar() {
  const bar = document.getElementById('scrollLine');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const pct = doc.scrollTop / (doc.scrollHeight - doc.clientHeight) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
})();

/* ══════════════════════════════════
   INIT
══════════════════════════════════ */
(function init() {
  renderPosts('home-posts', POSTS, 4);
  buildTopicsGrid();
})();
