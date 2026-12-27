const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------------------
// Data sourced from Bui Huu Tanh (Ryan)'s CV & GitHub Repositories
// ---------------------------------------------------------------------------
const PROJECTS = [
  {
    id: 'vietvoice-ai-dubbing-',
    badge: 'AI / STUDIO',
    title: 'vietvoice-ai-dubbing-',
    subtitle: 'AI Text-to-Speech & Dubbing',
    summary:
      'Internal Vietnamese AI Text-to-Speech & Online Video Dubbing Studio with multi-model fallback, timeline editor, stickers, subtitles, and MP4/CapCut export.',
    tech: ['JavaScript', 'Python', 'Docker', 'PowerShell'],
    features: [
      'Multi-model TTS fallback for resilient Vietnamese voice generation',
      'Browser timeline editor with stickers and synchronized subtitles',
      'Automated MP4 & CapCut export workflows',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/vietvoice-ai-dubbing-',
    liveUrl: null,
  },
  {
    id: 'dms_tool_nvn',
    badge: 'ENTERPRISE OPS',
    title: 'dms_tool_nvn',
    subtitle: 'DMS Support Utility',
    summary:
      'Fast DMS search & call-detail helper built from real daily helpdesk triage to search distributor codes and highlight exact details cleanly.',
    tech: ['HTML5', 'JavaScript', 'Vercel'],
    features: [
      'Numeric Dist-code lookup with instant keyword filtering',
      'Exact-range highlighting of NPP names inside Call Details',
      'Deployed live on Vercel for zero-friction support team access',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/dms_tool_nvn',
    liveUrl: 'https://search-dms-tool.vercel.app',
  },
  {
    id: 'AI_CreatePPT',
    badge: 'AI WORKFLOW',
    title: 'AI_CreatePPT',
    subtitle: 'Automated Slide Builder',
    summary:
      'Automated PowerPoint presentation generator driven by structured AI workflow pipelines, turning outlines into ready-to-present decks.',
    tech: ['Python', 'JavaScript', 'CSS3', 'HTML5'],
    features: [
      'Workflow-driven automated PPTX generation pipeline',
      'Cuts manual slide formatting effort across recurring reports',
      'Clean web frontend paired with Python slide engine',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/AI_CreatePPT',
    liveUrl: null,
  },
  {
    id: 'cuahanghuutanh',
    badge: 'E-COMMERCE',
    title: 'cuahanghuutanh',
    subtitle: 'Production Web Store',
    summary:
      'Production e-commerce storefront for an electrical & plumbing store deployed live on Vercel with responsive catalog browsing and cart flow.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Vercel'],
    features: [
      'Responsive storefront engineered for desktop and mobile shoppers',
      'Environment configuration, custom routing & live Vercel hosting',
      'Organized product categories and fast client navigation',
    ],
    repoUrl: null,
    liveUrl: 'https://cuahanghuutanh.vercel.app',
  },
  {
    id: 'hamy_calendar',
    badge: 'WORKFORCE OPS',
    title: 'hamy_calendar',
    subtitle: 'Staff Shift Scheduler',
    summary:
      'Staff shift scheduling & workforce coordination web application built to organize weekly employee schedules cleanly on Vercel.',
    tech: ['HTML5', 'JavaScript', 'CSS3', 'Vercel'],
    features: [
      'Simple weekly shift assignment and staff schedule tracking',
      'Paired with distributor utility nhaphanphoihamy for store ops',
      'Fast static hosting with instant browser access',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/hamy_calendar',
    liveUrl: 'https://hamy-calendar.vercel.app',
  },
  {
    id: 'websitenoithat',
    badge: 'INTERIOR WEB',
    title: 'websitenoithat',
    subtitle: 'Interior Showcase',
    summary:
      'Modern apartment and interior showcase website deployed on Netlify with custom domain/DNS setup and responsive visual sections.',
    tech: ['HTML5', 'CSS3', 'Netlify'],
    features: [
      'Clean editorial layout tailored for apartment & interior showcases',
      'Live production hosting on Netlify with DNS setup',
      'Fast lightweight pages with optimized layout structure',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/websitenoithat',
    liveUrl: 'https://noithatvannghia.netlify.app',
  },
];

const CERTIFICATES = [
  {
    id: 'ctu-degree',
    issuer: 'CAN THO UNIVERSITY',
    title: 'B.E. Computer Networks & Data Communications',
    year: '2020 - 2024',
    summary: 'Bachelor of Engineering degree covering TCP/IP networking, DNS, DHCP, Linux & Windows administration, and distributed systems.',
  },
  {
    id: 'cusc-backend',
    issuer: 'CUSC — CAN THO UNIVERSITY',
    title: 'Back-End Programming Certificate',
    year: '2024',
    summary: 'Practical server-side development, MySQL/MongoDB database design, PHP & web application deployment.',
  },
  {
    id: 'cisco-cyber',
    issuer: 'CISCO NETWORKING ACADEMY',
    title: 'Introduction to Cybersecurity',
    year: '2023',
    summary: 'Security foundations, access control, incident hygiene, and safe network operations.',
  },
  {
    id: 'ctu-b1',
    issuer: 'CAN THO UNIVERSITY',
    title: 'English Certificate (B1 Level)',
    year: '2023',
    summary: 'Experienced communicating directly with international vendor teams in English and reading technical documentation.',
  },
];

const TECH_STACK = [
  { name: 'JavaScript', color: '#F7DF1E', glyph: 'JS' },
  { name: 'Python', color: '#3776AB', glyph: 'PY' },
  { name: 'PHP', color: '#777BB4', glyph: 'PHP' },
  { name: 'HTML5', color: '#E34F26', glyph: 'H5' },
  { name: 'CSS3', color: '#1572B6', glyph: 'C3' },
  { name: 'Bootstrap', color: '#7952B3', glyph: 'B' },
  { name: 'MySQL', color: '#4479A1', glyph: 'SQL' },
  { name: 'MongoDB', color: '#47A248', glyph: 'MDB' },
  { name: 'Node.js', color: '#5FA04E', glyph: 'NODE' },
  { name: 'Docker', color: '#2496ED', glyph: 'DKR' },
  { name: 'Vercel', color: '#FFFFFF', glyph: '▲' },
  { name: 'Netlify', color: '#00C7B7', glyph: 'NTL' },
  { name: 'Git', color: '#F05032', glyph: 'GIT' },
  { name: 'Linux', color: '#FCC624', glyph: 'LNX' },
  { name: 'SAP / DMS', color: '#0FAAFF', glyph: 'SAP' },
];

// ---------------------------------------------------------------------------
// 1. Intro Splash Dismiss
// ---------------------------------------------------------------------------
const intro = document.getElementById('intro-overlay');
if (intro && !reducedMotion) {
  const dismiss = () => intro.classList.add('is-done');
  setTimeout(dismiss, 2100);
  intro.addEventListener('click', dismiss, { once: true });
} else if (intro) {
  intro.classList.add('is-done');
}

// ---------------------------------------------------------------------------
// 2. Typewriter Cycling in Hero
// ---------------------------------------------------------------------------
const twNode = document.getElementById('typewriter-text');
if (twNode) {
  const phrases = [
    'IT Helpdesk Specialist',
    'DMS / WMS / TMS & SAP Ops',
    'Automation Tool Builder',
    'Web Systems Deployer',
  ];
  if (!reducedMotion) {
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    const step = () => {
      const target = phrases[pIdx];
      if (deleting) {
        cIdx -= 1;
        twNode.textContent = target.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 36);
      } else {
        cIdx += 1;
        twNode.textContent = target.slice(0, cIdx);
        if (cIdx >= target.length) {
          deleting = true;
          setTimeout(step, 1750);
          return;
        }
        setTimeout(step, 58);
      }
    };
    setTimeout(step, 2600);
  }
}

// ---------------------------------------------------------------------------
// 3. Draggable Physics 3D Lanyard ID Card (Hero Right)
// ---------------------------------------------------------------------------
const lanyardStage = document.getElementById('lanyard-stage');
const cardWrap = document.getElementById('lanyard-card-wrap');
const cardFace = document.getElementById('lanyard-card');
const strapBand = document.getElementById('strap-band');
const strapShadow = document.getElementById('strap-shadow');
const strapSeamL = document.getElementById('strap-seam-l');
const strapSeamR = document.getElementById('strap-seam-r');
const strapLabel = document.getElementById('strap-label');

if (lanyardStage && cardWrap && cardFace && !reducedMotion) {
  const isStacked = () => window.innerWidth <= 980;
  const anchorX = 180;
  const restTop = 164;

  let x = 0;
  let y = 0;
  let vx = 0;
  let vy = 0;
  let rotX = 0;
  let rotY = 0;
  let dragStart = null;
  let hover = false;
  let hoverNX = 0;
  let hoverNY = 0;

  cardWrap.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    cardWrap.setPointerCapture(e.pointerId);
    cardWrap.classList.add('is-dragging');
    dragStart = { px: e.clientX - x, py: e.clientY - y };
  });

  cardWrap.addEventListener('pointermove', (e) => {
    const rect = cardWrap.getBoundingClientRect();
    hoverNX = (e.clientX - rect.left) / rect.width - 0.5;
    hoverNY = (e.clientY - rect.top) / rect.height - 0.5;
    cardFace.style.setProperty('--sx', `${((hoverNX + 0.5) * 100).toFixed(0)}%`);
    cardFace.style.setProperty('--sy', `${((hoverNY + 0.5) * 100).toFixed(0)}%`);

    if (!dragStart) return;
    const nx = Math.max(-130, Math.min(130, e.clientX - dragStart.px));
    const ny = Math.max(-60, Math.min(115, e.clientY - dragStart.py));
    vx = (nx - x) * 0.45;
    vy = (ny - y) * 0.45;
    x = nx;
    y = ny;
  });

  const endDrag = () => {
    dragStart = null;
    cardWrap.classList.remove('is-dragging');
  };
  cardWrap.addEventListener('pointerup', endDrag);
  cardWrap.addEventListener('pointercancel', endDrag);
  cardWrap.addEventListener('pointerenter', () => { hover = true; });
  cardWrap.addEventListener('pointerleave', () => { hover = false; });

  const updateStrapLine = (el, x1, y1, x2, y2) => {
    if (!el) return;
    el.setAttribute('x1', x1.toFixed(1));
    el.setAttribute('y1', y1.toFixed(1));
    el.setAttribute('x2', x2.toFixed(1));
    el.setAttribute('y2', y2.toFixed(1));
  };

  const animateLanyard = (now) => {
    const t = now * 0.0011;
    if (!dragStart) {
      // Damped spring pendulum back to rest + subtle organic breeze
      const idleX = Math.sin(t) * 6;
      const idleY = Math.cos(t * 0.8) * 3;
      const fx = (idleX - x) * 0.075;
      const fy = (idleY - y) * 0.085;
      vx = (vx + fx) * 0.88;
      vy = (vy + fy) * 0.86;
      x += vx;
      y += vy;
    }

    const anchorY = isStacked() ? 8 : -48;
    const endX = anchorX + x;
    const endY = restTop + y - 22;
    const angleRad = Math.atan2(endX - anchorX, endY - anchorY);
    const swingDeg = -(angleRad * 180) / Math.PI * 0.85;

    const targetRotY = dragStart ? vx * 1.4 : hover ? hoverNX * 22 : Math.sin(t * 0.75) * 7;
    const targetRotX = dragStart ? -vy * 1.1 : hover ? -hoverNY * 16 : Math.cos(t * 0.65) * 4;
    rotX += (targetRotX - rotX) * 0.12;
    rotY += (targetRotY - rotY) * 0.12;

    cardWrap.style.transform =
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateZ(${swingDeg.toFixed(2)}deg)`;
    cardFace.style.transform =
      `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    updateStrapLine(strapBand, anchorX, anchorY, endX, endY);
    updateStrapLine(strapShadow, anchorX, anchorY, endX, endY);
    updateStrapLine(strapSeamL, anchorX - 11, anchorY, endX - 11, endY);
    updateStrapLine(strapSeamR, anchorX + 11, anchorY, endX + 11, endY);

    if (strapLabel) {
      const mx = (anchorX + endX) / 2;
      const my = (anchorY + endY) / 2;
      const deg = -90 + (angleRad * 180) / Math.PI;
      strapLabel.setAttribute('x', mx.toFixed(1));
      strapLabel.setAttribute('y', my.toFixed(1));
      strapLabel.setAttribute('transform', `rotate(${deg.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)})`);
    }

    requestAnimationFrame(animateLanyard);
  };
  requestAnimationFrame(animateLanyard);
}

// ---------------------------------------------------------------------------
// 4. Render Projects, Certificates, Tech Stack & Project Detail View
// ---------------------------------------------------------------------------
const projectsGrid = document.getElementById('projects-grid');
const certsGrid = document.getElementById('certs-grid');
const stackGrid = document.getElementById('stack-grid');
const showcaseMain = document.getElementById('showcase-main');
const detailView = document.getElementById('project-detail-view');
const detailContent = document.getElementById('detail-content');
const detailBackBtn = document.getElementById('detail-back-btn');

function renderProjects() {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = PROJECTS.map(
    (p) => `
    <article class="proj-card tilt-3d">
      <div class="proj-thumb">
        <div class="thumb-top">
          <span>${p.badge}</span>
          <span class="thumb-badge ${p.liveUrl ? 'live' : ''}">${p.liveUrl ? 'LIVE DEMO' : 'GITHUB'}</span>
        </div>
        <div>
          <div class="thumb-title">${p.title}</div>
          <div class="thumb-sub">${p.subtitle}</div>
        </div>
      </div>
      <h3 class="proj-name">${p.title}</h3>
      <p class="proj-desc">${p.summary}</p>
      <div class="proj-footer">
        <span class="proj-status ${p.liveUrl ? 'live' : ''}">${p.liveUrl ? '&#x25CF; Live Available' : 'Source on GitHub'}</span>
        <button type="button" class="details-btn" data-project="${p.id}">Details &rarr;</button>
      </div>
    </article>`,
  ).join('');
}

function renderCertificates() {
  if (!certsGrid) return;
  certsGrid.innerHTML = CERTIFICATES.map(
    (c) => `
    <article class="cert-card tilt-3d" data-cert="${c.id}" tabindex="0" role="button" aria-label="View certificate ${c.title}">
      <div class="cert-preview">
        <div class="cert-issuer">${c.issuer}</div>
        <div class="cert-title-mini">${c.title}</div>
        <div class="cert-year-mini">Verified &bull; ${c.year}</div>
      </div>
      <div class="cert-label">${c.title}</div>
    </article>`,
  ).join('');
}

function renderStack() {
  if (!stackGrid) return;
  stackGrid.innerHTML = TECH_STACK.map(
    (t) => `
    <article class="tech-tile tilt-3d">
      <div class="tech-icon-box">
        <span style="width:46px;height:46px;border-radius:11px;display:grid;place-items:center;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:13px;background:rgba(255,255,255,0.04);border:1px solid ${t.color}55;color:${t.color};">${t.glyph}</span>
      </div>
      <span class="tech-name">${t.name}</span>
    </article>`,
  ).join('');
}

renderProjects();
renderCertificates();
renderStack();

// 3D Card Tilt across dynamic cards
if (!reducedMotion && !window.matchMedia('(hover: none)').matches) {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.tilt-3d');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg) translateZ(6px)`;
  });
  document.addEventListener(
    'pointerleave',
    (e) => {
      const card = e.target.closest?.('.tilt-3d');
      if (card) card.style.transform = '';
    },
    true,
  );
  document.querySelectorAll('.tilt-3d').forEach((card) => {
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

// Tabs & Jump Handlers
function activateTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const on = b.dataset.tab === tabName;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    const on = p.id === `panel-${tabName}`;
    p.classList.toggle('active', on);
    p.hidden = !on;
  });
  if (detailView && showcaseMain) {
    detailView.hidden = true;
    showcaseMain.hidden = false;
  }
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.jumpTab);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Project Detail View
function openProjectDetail(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p || !showcaseMain || !detailView || !detailContent) return;

  detailContent.innerHTML = `
    <div>
      <h2 class="detail-title">${p.title}</h2>
      <p class="detail-desc">${p.summary}</p>
      <div class="detail-kpis">
        <div class="detail-kpi-box">
          <span class="stat-icon">&lt;/&gt;</span>
          <div><div class="stat-num" style="font-size:20px">${p.tech.length}</div><div class="mono-eyebrow" style="font-size:10px">Technologies Used</div></div>
        </div>
        <div class="detail-kpi-box">
          <span class="stat-icon">&#x2726;</span>
          <div><div class="stat-num" style="font-size:20px">${p.features.length}</div><div class="mono-eyebrow" style="font-size:10px">Key Features</div></div>
        </div>
      </div>
      <div class="detail-actions">
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-light">&#x2197; Live Demo</a>` : '<span class="btn-dark" style="opacity:0.55;cursor:default">Internal / Repo Only</span>'}
        ${p.repoUrl ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-dark">&lt;/&gt; Source Code</a>` : ''}
      </div>
      <div class="mono-eyebrow">&lt;/&gt; Technologies Used</div>
      <div class="detail-pills">${p.tech.map((t) => `<span>${t}</span>`).join('')}</div>
    </div>
    <div>
      <div class="detail-preview-box">
        <div class="proj-thumb" style="height:210px">
          <div class="thumb-top">
            <span>${p.badge}</span>
            <span class="thumb-badge ${p.liveUrl ? 'live' : ''}">${p.liveUrl ? 'LIVE' : 'REPO'}</span>
          </div>
          <div>
            <div class="thumb-title" style="font-size:26px">${p.title}</div>
            <div class="thumb-sub">${p.subtitle}</div>
          </div>
        </div>
      </div>
      <div class="detail-features-box">
        <div class="mono-eyebrow" style="color:var(--text)">&#x2726; Key Features</div>
        <ul>${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      </div>
    </div>`;

  showcaseMain.hidden = true;
  detailView.hidden = false;
  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
}

projectsGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest?.('.details-btn');
  if (btn) openProjectDetail(btn.dataset.project);
});

detailBackBtn?.addEventListener('click', () => {
  if (detailView && showcaseMain) {
    detailView.hidden = true;
    showcaseMain.hidden = false;
  }
});

// ---------------------------------------------------------------------------
// 5. Modal Lightbox (Certificate Preview & CV Summary)
// ---------------------------------------------------------------------------
const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openModal(html) {
  if (!modalOverlay || !modalBody) return;
  modalBody.innerHTML = html;
  modalOverlay.hidden = false;
}

function closeModal() {
  if (modalOverlay) modalOverlay.hidden = true;
}

modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

certsGrid?.addEventListener('click', (e) => {
  const card = e.target.closest?.('.cert-card');
  if (!card) return;
  const cert = CERTIFICATES.find((c) => c.id === card.dataset.cert);
  if (!cert) return;
  openModal(`
    <div style="background:linear-gradient(145deg,#f4f4f5,#e4e4e7);color:#18181b;padding:34px;border-radius:12px;text-align:center;border:4px solid #27272a">
      <div style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.14em;color:#52525b">${cert.issuer}</div>
      <h3 id="modal-title" style="font-family:'Space Grotesk',sans-serif;font-size:26px;margin:14px 0 8px">${cert.title}</h3>
      <div style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#3f3f46;margin-bottom:18px">Awarded to <strong>BUI HUU TANH (Ryan)</strong> &bull; ${cert.year}</div>
      <p style="max-width:520px;margin:0 auto;font-size:14px;color:#3f3f46">${cert.summary}</p>
    </div>`);
});

document.getElementById('open-cv-btn')?.addEventListener('click', () => {
  openModal(`
    <span class="mono-eyebrow">CURRICULUM VITAE SUMMARY</span>
    <h3 id="modal-title" style="font-family:'Space Grotesk',sans-serif;font-size:26px;margin:8px 0 6px">Bui Huu Tanh (Ryan)</h3>
    <p style="color:var(--text-muted);margin:0 0 18px;font-size:14px">IT Helpdesk &amp; Application Support Specialist &bull; Can Tho, Viet Nam &bull; huutanhbui0709@gmail.com</p>
    <div style="display:flex;flex-direction:column;gap:14px;font-size:13.5px;color:var(--text-muted)">
      <div style="padding:14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border)">
        <strong style="color:var(--text)">IT Helpdesk &mdash; 5S Enterprise Software Solutions (03/2025 &ndash; Present)</strong>
        <ul style="margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:5px">
          <li>OTRS full ticket lifecycle maintaining &gt;95% SLA across 3,000&ndash;10,000+ users on DMS, WMS &amp; TMS.</li>
          <li>SAP incident coordination, direct English vendor communication, remote support via AnyDesk / TeamViewer / UltraViewer.</li>
          <li>Coached 4&ndash;5 support team members and built custom automation tools saving up to 90% manual effort.</li>
        </ul>
      </div>
      <div style="padding:14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border)">
        <strong style="color:var(--text)">Education &amp; Certifications</strong>
        <ul style="margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:5px">
          <li>B.E. Computer Networks &amp; Data Communications &mdash; Can Tho University (2020&ndash;2024)</li>
          <li>Back-End Programming (CUSC 2024) &bull; Intro to Cybersecurity (Cisco 2023) &bull; English B1 (CTU 2023)</li>
        </ul>
      </div>
    </div>`);
});

// ---------------------------------------------------------------------------
// 6. Scroll Reveal, Active Navbar Highlight, Contact Form & Comments
// ---------------------------------------------------------------------------
const revealEls = document.querySelectorAll('.reveal');
if (reducedMotion) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const rio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          rio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  revealEls.forEach((el) => rio.observe(el));
}

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    });
  },
  { rootMargin: '-40% 0px -50% 0px' },
);
document.querySelectorAll('section[id]').forEach((sec) => navObserver.observe(sec));

const toast = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

document.getElementById('copy-email-btn')?.addEventListener('click', async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email}`);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const name = fd.get('name');
  const email = fd.get('email');
  const message = fd.get('message');
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  window.location.href = `mailto:huutanhbui0709@gmail.com?subject=${subject}&body=${body}`;
  showToast('Opening mail client...');
});

// Comments Guestbook
const commentsList = document.getElementById('comments-list');
const STORAGE_KEY = 'tanh-portfolio-comments-v1';
const defaultComments = [
  {
    id: 'pinned-ryan',
    author: 'Bui Huu Tanh (Ryan)',
    text: 'Thanks for visiting! Feel free to check out my DMS tools, AI automation repos, or drop a message.',
    pinned: true,
    likes: 3,
    liked: false,
  },
];

function loadComments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultComments;
  } catch {
    return defaultComments;
  }
}

function saveComments(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderComments() {
  if (!commentsList) return;
  const items = loadComments();
  commentsList.innerHTML = items
    .map(
      (c) => `
    <div class="comment-item ${c.pinned ? 'pinned' : ''}">
      <div class="comment-left">
        <div class="comment-avatar">${escHtml(c.author.trim()[0] || 'R').toUpperCase()}</div>
        <div>
          <div class="comment-author">
            <span>${escHtml(c.author)}</span>
            ${c.pinned ? '<span class="pin-badge">PINNED</span>' : ''}
          </div>
          <p class="comment-body">${escHtml(c.text)}</p>
        </div>
      </div>
      <button type="button" class="like-btn ${c.liked ? 'liked' : ''}" data-like-id="${c.id}">&hearts; ${c.likes}</button>
    </div>`,
    )
    .join('');
}

renderComments();

document.getElementById('comment-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('comment-name');
  const textInput = document.getElementById('comment-text');
  const author = nameInput.value.trim();
  const text = textInput.value.trim();
  if (!author || !text) return;

  const items = loadComments();
  items.push({ id: `c-${Date.now()}`, author, text, pinned: false, likes: 0, liked: false });
  saveComments(items);
  renderComments();
  nameInput.value = '';
  textInput.value = '';
  showToast('Comment posted!');
});

commentsList?.addEventListener('click', (e) => {
  const btn = e.target.closest?.('.like-btn');
  if (!btn) return;
  const items = loadComments();
  const item = items.find((c) => c.id === btn.dataset.likeId);
  if (!item) return;
  item.liked = !item.liked;
  item.likes += item.liked ? 1 : -1;
  saveComments(items);
  renderComments();
});
