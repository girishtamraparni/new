/* ── HX content file → type mapping (standard weekly release structure) ── */
const HX_FILE_TYPES = {
  /* IOC */
  'Beta_Linux.zip':                    'IOC',
  'Beta_OSX.zip':                      'IOC',
  'Beta_Windows.zip':                  'IOC',
  'General_Linux.zip':                 'IOC',
  'General_OSX.zip':                   'IOC',
  'General_Windows.zip':               'IOC',
  'General_Linux_unrestricted.zip':    'IOC',
  'General_OSX_unrestricted.zip':      'IOC',
  'General_Windows_unrestricted.zip':  'IOC',
  /* ExD */
  'ReadMe.txt':                        'ExD',
  'exd_advanced_config.json':          'ExD',
  'exd_intel_regexes.json':            'ExD',
  'exd_rules.conf':                    'ExD',
  'exd_whitelist.conf':                'ExD',
  /* AMSI */
  'yararules.zip':                     'AMSI',
  /* AV MG */
  'av_intel_regexes.json':             'AV MG',
  'fp_exclusions.json':                'AV MG',
  'dti_config.json':                   'AV MG',
  '32bit smartdbv2.dat':               'AV MG',
  '64bit smartdbv2.dat':               'AV MG',
  /* FEListener */
  'domain_whitelist.txt':              'FEListener',
  'md5_whitelist.txt':                 'FEListener',
  'translate_alert':                   'FEListener',
  'translate_alert3':                  'FEListener',
  /* IOC-Streaming */
  'IOC-Streaming.zip':                 'IOC-Streaming',
  'manifest.json':                     'IOC-Streaming',
  /* MG */
  'mg_content.dat':                    'MG',
  /* XAGT */
  'crl.pem':                           'XAGT',
  /* Enricher */
  'enricher_config.json':              'Enricher',
  'generic_whitelist.json':            'Enricher',
  'whitelist.json':                    'Enricher'
};


function getHxFileType(filename) {
  if (HX_FILE_TYPES[filename]) return HX_FILE_TYPES[filename];
  if (filename.startsWith('exd_'))          return 'ExD';
  if (filename.startsWith('enricher_') || filename.endsWith('whitelist.json')) return 'Enricher';
  if (filename.includes('smartdb'))         return 'AV MG';
  if (filename.startsWith('General_') || filename.startsWith('Beta_')) return 'IOC';
  return 'Other';
}

/* ── HX Content Catalog — 31 standard weekly release files ── */
const HX_CONTENT_CATALOG = [
  { sl: 1,  type: 'IOC',           file: 'Beta_Linux.zip' },
  { sl: 2,  type: 'IOC',           file: 'Beta_OSX.zip' },
  { sl: 3,  type: 'IOC',           file: 'Beta_Windows.zip' },
  { sl: 4,  type: 'IOC',           file: 'General_Linux.zip' },
  { sl: 5,  type: 'IOC',           file: 'General_OSX.zip' },
  { sl: 6,  type: 'IOC',           file: 'General_Windows.zip' },
  { sl: 7,  type: 'IOC',           file: 'General_Linux_unrestricted.zip' },
  { sl: 8,  type: 'IOC',           file: 'General_OSX_unrestricted.zip' },
  { sl: 9,  type: 'IOC',           file: 'General_Windows_unrestricted.zip' },
  { sl: 10, type: 'ExD',           file: 'ReadMe.txt' },
  { sl: 11, type: 'ExD',           file: 'exd_advanced_config.json' },
  { sl: 12, type: 'ExD',           file: 'exd_intel_regexes.json' },
  { sl: 13, type: 'ExD',           file: 'exd_rules.conf' },
  { sl: 14, type: 'ExD',           file: 'exd_whitelist.conf' },
  { sl: 15, type: 'AMSI',          file: 'yararules.zip' },
  { sl: 16, type: 'AV MG',         file: 'av_intel_regexes.json' },
  { sl: 17, type: 'AV MG',         file: 'fp_exclusions.json' },
  { sl: 18, type: 'AV MG',         file: 'dti_config.json' },
  { sl: 19, type: 'AV MG',         file: '32bit smartdbv2.dat' },
  { sl: 20, type: 'AV MG',         file: '64bit smartdbv2.dat' },
  { sl: 21, type: 'FEListener',    file: 'domain_whitelist.txt' },
  { sl: 22, type: 'FEListener',    file: 'md5_whitelist.txt' },
  { sl: 23, type: 'FEListener',    file: 'translate_alert' },
  { sl: 24, type: 'FEListener',    file: 'translate_alert3' },
  { sl: 25, type: 'IOC-Streaming', file: 'IOC-Streaming.zip' },
  { sl: 26, type: 'IOC-Streaming', file: 'manifest.json' },
  { sl: 27, type: 'MG',            file: 'mg_content.dat' },
  { sl: 28, type: 'XAGT',          file: 'crl.pem' },
  { sl: 29, type: 'Enricher',      file: 'enricher_config.json' },
  { sl: 30, type: 'Enricher',      file: 'generic_whitelist.json' },
  { sl: 31, type: 'Enricher',      file: 'whitelist.json' }
];

/* ── HX Release Process Schedule ── */
const HX_SCHEDULE = {
  overview: 'HX SC content follows a twice-weekly release schedule. Development check-ins occur on Monday and Wednesday, followed by QA validation and same-day production release on Tuesday and Thursday.',
  days: [
    { sl: 1, day: 'Monday',    type: 'dev',
      activity: 'Initial check-in of completed development work to the dev branch.' },
    { sl: 2, day: 'Tuesday',   type: 'release',
      activity: 'QA team validates the release candidate, followed by the production release (if approved).' },
    { sl: 3, day: 'Wednesday', type: 'dev',
      activity: 'Initial check-in of completed development work to the dev branch.' },
    { sl: 4, day: 'Thursday',  type: 'release',
      activity: 'QA team validates the release candidate, followed by the production release (if approved).' }
  ]
};

/* ── NX / EX Release Process Schedule ── */
const NX_SCHEDULE = {
  overview: 'NX/EX SC content follows two release cadences: a twice-weekly Major Release (Monday and Wednesday) that bundles planned features and enhancements, and a continuous Hourly Release for smaller, low-risk changes that need rapid deployment.',
  weekly: {
    releases: [
      { sl: 1, day: 'Monday',    cutoff: 'Monday',    tag: 'Weekly Release', activity: 'Planned features, enhancements, and bug fixes merged before Monday cut-off are bundled and deployed.' },
      { sl: 2, day: 'Wednesday', cutoff: 'Wednesday', tag: 'Weekly Release', activity: 'Planned features, enhancements, and bug fixes merged before Wednesday cut-off are bundled and deployed.' }
    ],
    flow: [
      'Developers complete and validate their changes.',
      'Changes must be merged before the applicable cut-off time.',
      'After cut-off, no additional changes are accepted unless explicitly approved.',
      'The release package is prepared.',
      'Validation and smoke testing are performed.',
      'The release is deployed in the scheduled release window.',
      'Post-release verification is completed.'
    ]
  },
  hourly: {
    flow: [
      'Changes are completed and validated.',
      'Required approvals are obtained.',
      'The change is included in the next available hourly release.',
      'Automated validation and deployment are executed.',
      'Post-deployment verification is performed.'
    ]
  }
};

/* ── NDR Content Catalog ── */
const NDR_CONTENT_CATALOG = [
  { sl: 1,  name: 'exfil',                    kind: 'Module', files: ['exfil', 'config.json'] },
  { sl: 2,  name: 'beaconing',                 kind: 'Module', files: ['beaconing', 'conf.json'] },
  { sl: 3,  name: 'dga',                       kind: 'Module', files: ['dgadetect', 'conf.json'] },
  { sl: 4,  name: 'geoip',                     kind: 'Module', files: ['GeoLite2-City.mmdb'] },
  { sl: 5,  name: 'dns_tunneling',             kind: 'Module', files: ['config.json'] },
  { sl: 6,  name: 'ai_controller',             kind: 'Module', files: ['config.json'] },
  { sl: 7,  name: 'nrd-detection',             kind: 'Plugin', files: ['config.json', 'new14.rbl', 'new2.rbl', 'new28.rbl', 'new7.rbl', 'nrd_clear.py', 'nrd_elastic_ingest.py', 'nrd_mapping.json'] },
  { sl: 8,  name: 'tor-detection',             kind: 'Plugin',
    files: ['coinminer_db.list', 'ip_whitelist_db.list', 'susp_dual_use_db.list', 'tor_clear.py', 'tor_elastic_ingest.py', 'coinminer_db_silent.list', 'malicious_db.list', 'susp_dual_use_db_silent.list', 'tor_db.list', 'config.json', 'malicious_db_silent.list', 'tor-mapping.json', 'tor_db_silent.list'] },
  { sl: 9,  name: 'neurl-detection',           kind: 'Plugin', files: ['config.json'] },
  { sl: 10, name: 'ssl-anamolies-detection',   kind: 'Plugin', files: ['Self_Signed_Certs.txt', 'config.json', 'first-50k.txt', 'ssl_clear.py', 'ssl_elastic_ingest.py', 'weak_cipher.csv'] },
  { sl: 11, name: 'phishing-exfill-detection', kind: 'Plugin', files: ['config.json', 'faude.blacklist.txt', 'phishing_clear.py', 'phishing_elastic_ingest.py'] },
  { sl: 12, name: 'icmp-tunnel-detection',     kind: 'Plugin', files: ['config.json'] }
];

/* ── NX / EX Content Catalog ── */
const NX_CONTENT_CATALOG = [
  'WEBSOCKET', 'Blat', 'FE_CLAM', 'FE_CLAM_HASH', 'FE_CLAM_ICON',
  'JA3_Blacklist', 'FE_FumeSuricata', 'FE_IPS', 'FE_MPS', 'FE_MPS_Preproc',
  'EMPS_Faude', 'WICAD_Suricata', 'WICAD_Webshell', 'WICAD_Correlation',
  'WICAD_Base_Event_Anomaly', 'Domain_NXBlacklist', 'URL_NXBlacklist',
  'Riskware', 'FE_BALE', 'FE_BALE_OSX', 'FE_BALE_LINUX', 'FE_BALE_CORR',
  'FE_BALE_CORR_OSX', 'FE_BALE_CORR_LINUX', 'FE_BALE_FAMILY',
  'FE_BALE_FAMILY_OSX', 'FE_BALE_FAMILY_LINUX', 'FE_BALE_SUSPICIOUS',
  'FE_BALE_SUSPICIOUS_OSX', 'FE_BALE_SUSPICIOUS_LINUX', 'FE_BALE_PRODUCT_RULE',
  'FE_BALE_COMPONENT', 'FE_BALE_COMPONENT_LINUX', 'FE_BALE_COMPONENT_OSX',
  'FE_BALE_MITRE_MAP', 'Sender_Domain_BlackList', 'Sender_IP_BlackList',
  'Sender_Email_BlackList', 'Sender_Email_Regex_BlackList',
  'Sender_Domain_Regex_BlackList', 'URL_Full_Blacklist', 'URL_Domain_Blacklist',
  'URL_Trimmed_Blacklist', 'URL_Host_Blacklist', 'URL_Domain_Graylist',
  'URL_Full_Whitelist', 'URL_Domain_Whitelist', 'URL_Trimmed_Whitelist',
  'URL_Host_Whitelist', 'Hash_Whitelist', 'Hash_Blacklist', 'FE_YARA',
  'FE_EXM_Global', 'NX_URL_Callback_Blacklist_IOC',
  'NX_URL_Infection_Blacklist_IOC', 'FE_EHDR', 'URL_Shortener'
];

/* ── NDR Release Process Schedule ── */
const NDR_SCHEDULE = {
  overview: 'NDR SC content follows a mixed release schedule. Lightweight daily releases ship on Monday, Thursday, and Friday with updated detection lists. The full weekly release package is cut on Tuesday (Dev → QA merge) and ships every Wednesday.',
  calendar: [
    { sl: 1, day: 'Monday',    kind: 'daily',  tag: 'Daily Release',  activity: 'Daily NDR Release' },
    { sl: 2, day: 'Tuesday',   kind: 'cutoff', tag: 'Weekly Cut-off', activity: 'Create Weekly Release Package by merging Dev → QA' },
    { sl: 3, day: 'Wednesday', kind: 'weekly', tag: 'Weekly Release', activity: 'Weekly NDR Release' },
    { sl: 4, day: 'Thursday',  kind: 'daily',  tag: 'Daily Release',  activity: 'Daily NDR Release' },
    { sl: 5, day: 'Friday',    kind: 'daily',  tag: 'Daily Release',  activity: 'Daily NDR Release' }
  ],
  dailyFiles: [
    { sl: 1, component: 'nrd-detection',             file: 'new28.rbl' },
    { sl: 2, component: 'nrd-detection',             file: 'new14.rbl' },
    { sl: 3, component: 'nrd-detection',             file: 'new7.rbl' },
    { sl: 4, component: 'nrd-detection',             file: 'new2.rbl' },
    { sl: 5, component: 'phishing-exfill-detection', file: 'faude.blacklist.txt' }
  ]
};

/* ── Product config ── */
const PRODUCT_CONFIG = {
  HX: {
    label:       'HX',
    name:        'HX Dashboard',
    description: 'Security Content Versions',
    accent:      '#6366f1',
    badge:       'product-badge-hx',
    timeline: [
      { status: 'CREATED',             label: 'SC Created\nin Baryon' },
      { status: 'QA_INITIAL_TESTING',  label: 'QA Initial\nTesting' },
      { status: 'DEV_COMMITTED',       label: 'Committed\nto Dev' },
      { status: 'QA_BRANCH',           label: 'Packages in\nQA Branch' },
      { status: 'PRODUCTION_RELEASED', label: 'Released to\nProduction' }
    ]
  },
  NX: {
    label:       'NX / EX',
    name:        'NX / EX Dashboard',
    description: 'Network Security Content Versions',
    accent:      '#0ea5e9',
    badge:       'product-badge-nx',
    timeline: [
      { status: 'CREATED',             label: 'SC Created' },
      { status: 'QA_INITIAL_TESTING',  label: 'QA Initial\nTesting' },
      { status: 'DEV_COMMITTED',       label: 'Committed\nto Dev' },
      { status: 'QA_BRANCH',           label: 'Packages in\nQA Branch' },
      { status: 'PRODUCTION_RELEASED', label: 'Released to\nProduction' }
    ]
  },
  NDR: {
    label:       'NDR',
    name:        'NDR Dashboard',
    description: 'Network Detection & Response Versions',
    accent:      '#10b981',
    badge:       'product-badge-ndr',
    timeline: [
      { status: 'CREATED',             label: 'SC Created' },
      { status: 'QA_INITIAL_TESTING',  label: 'QA Initial\nTesting' },
      { status: 'DEV_COMMITTED',       label: 'Committed\nto Dev' },
      { status: 'QA_BRANCH',           label: 'Packages in\nQA Branch' },
      { status: 'PRODUCTION_RELEASED', label: 'Released to\nProduction' }
    ]
  }
};

/* ── Status constants ── */
const STATUS_LABELS = {
  CREATED:             'Created',
  QA_INITIAL_TESTING:  'QA Initial Testing',
  DEV_COMMITTED:       'Committed to Dev',
  QA_BRANCH:           'In QA Branch',
  PRODUCTION_RELEASED: 'Released to Production'
};
const STATUS_COLORS = {
  CREATED:             '#6366f1',
  QA_INITIAL_TESTING:  '#f59e0b',
  DEV_COMMITTED:       '#3b82f6',
  QA_BRANCH:           '#8b5cf6',
  PRODUCTION_RELEASED: '#10b981'
};
const STATUS_ORDER    = ['CREATED','QA_INITIAL_TESTING','DEV_COMMITTED','QA_BRANCH','PRODUCTION_RELEASED'];
const ACTIVE_STATUSES = ['CREATED','QA_INITIAL_TESTING','DEV_COMMITTED','QA_BRANCH'];

/* ── State ── */
let allVersions      = [];
let currentProduct   = 'HX';
let activeFilter     = 'ALL';
let currentView      = 'card';
let sortKey          = 'created_at';
let sortAsc          = false;
let sidebarOpen      = true;
let darkMode           = false;
let selectedVersions   = new Set();
let statusPending      = null;
let currentProductView = null;   // null = home, 'HX'/'NX'/'NDR' = product dashboard
let currentProductTab  = 'content'; // 'content' | 'status' | 'schedule'

/* ════════════════════════════════════════════════════════
   NAVIGATION
════════════════════════════════════════════════════════ */

function showHome() {
  document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-home').classList.add('active');
  document.getElementById('breadcrumb').innerHTML = '';
  document.getElementById('refresh-btn').style.display = 'none';
  document.getElementById('add-btn').style.display    = 'none';
  document.getElementById('last-refresh').textContent  = '';
  clearSelection();
  currentProductView = null;
}

function openProduct(product) {
  const p   = product.toUpperCase();
  const cfg = PRODUCT_CONFIG[p] || PRODUCT_CONFIG.HX;
  currentProduct     = p;
  currentProductView = p;
  clearSelection();

  /* switch view */
  document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-product').classList.add('active');

  /* breadcrumb */
  document.getElementById('breadcrumb').innerHTML = `
    <button class="bc-home" onclick="showHome()">&#8592; All Products</button>
    <span class="bc-sep">/</span>
    <span class="bc-current">${cfg.name}</span>`;

  /* header buttons */
  document.getElementById('refresh-btn').style.display = '';
  document.getElementById('add-btn').style.display    = '';

  /* toolbar labels inside status tab */
  document.getElementById('product-label').textContent    = cfg.name;
  document.getElementById('product-subtitle').textContent = cfg.description;

  /* subnav labels */
  document.getElementById('tab-label-content').textContent  = cfg.label + ' Content';
  document.getElementById('tab-label-status').textContent   = cfg.label + ' Release Status';
  document.getElementById('tab-label-schedule').textContent = cfg.label + ' Release Process Schedule';

  /* always start on Content tab */
  showProductTab('content');
}

function showProductTab(tab) {
  currentProductTab = tab;

  document.querySelectorAll('.subnav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll('.product-tab').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');

  if (tab === 'content') {
    renderContentCatalog();
  } else if (tab === 'status') {
    activeFilter = 'ALL';
    document.querySelectorAll('.sidebar-filter').forEach(b => b.classList.remove('active'));
    document.querySelector('.sidebar-filter[data-filter="ALL"]').classList.add('active');
    updateStats();
    updateFilterCounts();
    renderDistBar();
    renderCards();
    if (currentView === 'table') renderTable();
  } else if (tab === 'schedule') {
    renderSchedule();
  }
}

/* ════════════════════════════════════════════════════════
   CONTENT CATALOG
════════════════════════════════════════════════════════ */

function renderContentCatalog() {
  const container = document.getElementById('content-catalog-container');
  if (currentProduct === 'HX') {
    container.innerHTML = buildHxContentCatalog();
  } else if (currentProduct === 'NDR') {
    container.innerHTML = buildNdrContentCatalog();
  } else if (currentProduct === 'NX') {
    container.innerHTML = buildNxContentCatalog();
  } else {
    const cfg = PRODUCT_CONFIG[currentProduct] || PRODUCT_CONFIG.HX;
    container.innerHTML = `
    <div class="coming-soon-box">
      <div class="coming-soon-icon">&#128230;</div>
      <div class="coming-soon-title">${cfg.label} Content Catalog</div>
      <div class="coming-soon-text">Content catalog for ${cfg.label} will be added soon.</div>
    </div>`;
  }
}

function buildHxContentCatalog() {
  const groups = {};
  const typeOrder = [];
  HX_CONTENT_CATALOG.forEach(item => {
    if (!groups[item.type]) { groups[item.type] = []; typeOrder.push(item.type); }
    groups[item.type].push(item);
  });

  const sectionsHtml = typeOrder.map(type => {
    const items = groups[type];
    const rows  = items.map(item => `
      <tr>
        <td class="cat-sl">${item.sl}</td>
        <td><span class="cat-badge">${type}</span></td>
        <td class="cat-filename">${item.file}</td>
      </tr>`).join('');
    return `
    <div class="cat-section">
      <div class="cat-section-header">
        <span class="cat-type-name">${type}</span>
        <span class="cat-count">${items.length} file${items.length !== 1 ? 's' : ''}</span>
      </div>
      <table class="cat-table"><tbody>${rows}</tbody></table>
    </div>`;
  }).join('');

  return `
  <div class="catalog-page">
    <div class="catalog-page-header">
      <div>
        <h2 class="catalog-page-title">HX Content Catalog</h2>
        <p class="catalog-page-sub">Standard files included in each HX weekly SC release</p>
      </div>
      <div class="catalog-page-meta">
        <div class="cp-stat"><span class="cp-stat-val">${HX_CONTENT_CATALOG.length}</span><span class="cp-stat-lbl">Total Files</span></div>
        <div class="cp-stat"><span class="cp-stat-val">${typeOrder.length}</span><span class="cp-stat-lbl">Categories</span></div>
      </div>
    </div>
    <div class="catalog-grid">${sectionsHtml}</div>
  </div>`;
}

function buildNxContentCatalog() {
  const rows = NX_CONTENT_CATALOG.map((rt, i) => `
    <tr>
      <td class="sched-sl">${i + 1}</td>
      <td class="cat-filename">${rt}</td>
    </tr>`).join('');

  return `
  <div class="catalog-page">
    <div class="catalog-page-header">
      <div>
        <h2 class="catalog-page-title">NX / EX Content Catalog</h2>
        <p class="catalog-page-sub">Rule types included in each NX / EX SC release</p>
      </div>
      <div class="catalog-page-meta">
        <div class="cp-stat"><span class="cp-stat-val">${NX_CONTENT_CATALOG.length}</span><span class="cp-stat-lbl">Rule Types</span></div>
      </div>
    </div>
    <table class="sched-table nx-catalog-table">
      <thead><tr><th>Sl No</th><th>Rule Type</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}

function buildNdrContentCatalog() {
  const totalFiles = NDR_CONTENT_CATALOG.reduce(function(sum, c) { return sum + c.files.length; }, 0);
  const modules    = NDR_CONTENT_CATALOG.filter(function(c) { return c.kind === 'Module'; }).length;
  const plugins    = NDR_CONTENT_CATALOG.filter(function(c) { return c.kind === 'Plugin'; }).length;

  var sectionsHtml = NDR_CONTENT_CATALOG.map(function(comp) {
    var badgeClass = comp.kind === 'Module' ? 'cat-badge cat-badge-module' : 'cat-badge cat-badge-plugin';
    var rows = comp.files.map(function(f, idx) {
      return '<tr>' +
        '<td class="cat-sl">' + (idx + 1) + '</td>' +
        '<td><span class="' + badgeClass + '">' + comp.kind + '</span></td>' +
        '<td class="cat-filename">' + f + '</td>' +
        '</tr>';
    }).join('');
    return '<div class="cat-section">' +
      '<div class="cat-section-header">' +
        '<span class="cat-type-name">' + comp.name + '</span>' +
        '<span class="cat-count">' + comp.files.length + ' file' + (comp.files.length !== 1 ? 's' : '') + '</span>' +
      '</div>' +
      '<table class="cat-table"><tbody>' + rows + '</tbody></table>' +
      '</div>';
  }).join('');

  return '<div class="catalog-page">' +
    '<div class="catalog-page-header">' +
      '<div>' +
        '<h2 class="catalog-page-title">NDR Content Catalog</h2>' +
        '<p class="catalog-page-sub">Modules and plugins included in each NDR SC release</p>' +
      '</div>' +
      '<div class="catalog-page-meta">' +
        '<div class="cp-stat"><span class="cp-stat-val">' + totalFiles + '</span><span class="cp-stat-lbl">Total Files</span></div>' +
        '<div class="cp-stat"><span class="cp-stat-val">' + modules + '</span><span class="cp-stat-lbl">Modules</span></div>' +
        '<div class="cp-stat"><span class="cp-stat-val">' + plugins + '</span><span class="cp-stat-lbl">Plugins</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="catalog-grid">' + sectionsHtml + '</div>' +
    '</div>';
}

/* ════════════════════════════════════════════════════════
   RELEASE PROCESS SCHEDULE
════════════════════════════════════════════════════════ */

function renderSchedule() {
  const wrap = document.getElementById('tab-schedule').querySelector('.tab-scroll-area');
  if (currentProduct === 'HX') {
    wrap.innerHTML = buildHxSchedule();
  } else if (currentProduct === 'NX') {
    wrap.innerHTML = buildNxSchedule();
  } else if (currentProduct === 'NDR') {
    wrap.innerHTML = buildNdrSchedule();
  } else {
    const cfg = PRODUCT_CONFIG[currentProduct] || PRODUCT_CONFIG.HX;
    wrap.innerHTML = `
    <div class="coming-soon-box">
      <div class="coming-soon-icon">&#128197;</div>
      <div class="coming-soon-title">${cfg.label} Release Process Schedule</div>
      <div class="coming-soon-text">Schedule details for ${cfg.label} will be added soon.</div>
    </div>`;
  }
}

function buildHxSchedule() {
  const dayCards = HX_SCHEDULE.days.map(d => {
    const icon = d.type === 'dev' ? '&#128229;' : '&#128640;';
    const tag  = d.type === 'dev' ? 'Dev Check-in' : 'QA + Production Release';
    return `
    <div class="sched-day">
      <div class="sched-day-icon">${icon}</div>
      <div class="sched-day-name">${d.day}</div>
      <div class="sched-day-tag">${tag}</div>
      <div class="sched-day-desc">${d.activity}</div>
    </div>`;
  }).join('');

  const tableRows = HX_SCHEDULE.days.map(d => {
    const tag = d.type === 'dev' ? 'Dev Check-in' : 'QA + Release';
    return `<tr>
      <td class="sched-sl">${d.sl}</td>
      <td class="sched-day-cell">${d.day}</td>
      <td><span class="sched-tag">${tag}</span></td>
      <td class="sched-activity">${d.activity}</td>
    </tr>`;
  }).join('');

  return `
  <div class="schedule-page">
    <div class="sched-header">
      <h2 class="sched-title">HX Release Process Schedule</h2>
      <p class="sched-overview">${HX_SCHEDULE.overview}</p>
    </div>

    <div class="sched-stats">
      <div class="sched-stat-card">
        <div class="sched-stat-val">2x</div>
        <div class="sched-stat-lbl">Releases per week</div>
      </div>
      <div class="sched-stat-card">
        <div class="sched-stat-val">Mon &ndash; Thu</div>
        <div class="sched-stat-lbl">Active window</div>
      </div>
      <div class="sched-stat-card">
        <div class="sched-stat-val">Tue + Thu</div>
        <div class="sched-stat-lbl">Release days</div>
      </div>
    </div>

    <div class="sched-days-grid">${dayCards}</div>

    <div class="sched-table-wrap">
      <div class="sched-table-title">Release Calendar</div>
      <table class="sched-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Day</th>
            <th>Activity Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
  </div>`;
}

function buildNxSchedule() {
  const weeklyCards = NX_SCHEDULE.weekly.releases.map(r => `
    <div class="sched-day">
      <div class="sched-day-icon">&#128640;</div>
      <div class="sched-day-name">${r.day}</div>
      <div class="sched-day-tag sched-tag-weekly">${r.tag}</div>
      <div class="sched-day-desc">Cut-off: <strong>${r.cutoff}</strong></div>
      <div class="sched-day-desc" style="margin-top:6px">${r.activity}</div>
    </div>`).join('');

  const weeklyTableRows = NX_SCHEDULE.weekly.releases.map(r => `
    <tr>
      <td class="sched-sl">${r.sl}</td>
      <td class="sched-day-cell">${r.day}</td>
      <td><span class="sched-tag sched-tag-weekly">${r.tag}</span></td>
      <td class="sched-activity">${r.activity}</td>
    </tr>`).join('');

  const weeklyFlowSteps = NX_SCHEDULE.weekly.flow.map((s, i) => `
    <div class="sched-flow-step">
      <div class="sched-flow-num">${i + 1}</div>
      <div class="sched-flow-text">${s}</div>
    </div>`).join('');

  const hourlyFlowSteps = NX_SCHEDULE.hourly.flow.map((s, i) => `
    <div class="sched-flow-step">
      <div class="sched-flow-num">${i + 1}</div>
      <div class="sched-flow-text">${s}</div>
    </div>`).join('');

  return `
  <div class="schedule-page">
    <div class="sched-header">
      <h2 class="sched-title">NX / EX Release Process Schedule</h2>
      <p class="sched-overview">${NX_SCHEDULE.overview}</p>
    </div>

    <div class="sched-stats">
      <div class="sched-stat-card">
        <div class="sched-stat-val">2</div>
        <div class="sched-stat-lbl">Release types</div>
      </div>
      <div class="sched-stat-card">
        <div class="sched-stat-val">Mon &amp; Wed</div>
        <div class="sched-stat-lbl">Weekly release days</div>
      </div>
      <div class="sched-stat-card">
        <div class="sched-stat-val">Hourly</div>
        <div class="sched-stat-lbl">Rapid release cadence</div>
      </div>
    </div>

    <!-- Weekly Major Release -->
    <div class="sched-section-title">&#128640; Weekly (Major) Release</div>
    <div class="sched-type-card">
      <div class="sched-type-meta">
        <span class="sched-type-badge sched-tag-weekly">Twice a week</span>
        <span class="sched-type-desc">Features &middot; Enhancements &middot; Bug Fixes &middot; Planned Changes</span>
      </div>
    </div>

    <div class="sched-days-grid sched-days-grid-2">${weeklyCards}</div>

    <div class="sched-table-wrap">
      <div class="sched-table-title">Weekly Release Calendar</div>
      <table class="sched-table">
        <thead><tr><th>Sl No</th><th>Release Day</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>${weeklyTableRows}</tbody>
      </table>
    </div>

    <div class="sched-table-wrap" style="margin-top:20px">
      <div class="sched-table-title">Weekly Release Flow</div>
      <div class="sched-flow">${weeklyFlowSteps}</div>
    </div>

    <!-- Hourly Release -->
    <div class="sched-section-title" style="margin-top:36px">&#9889; Hourly Release</div>
    <div class="sched-type-card">
      <div class="sched-type-meta">
        <span class="sched-type-badge sched-tag-hourly">Every hour</span>
        <span class="sched-type-desc">Bug Fixes &middot; Config Updates &middot; Minor Enhancements &middot; Low-risk Changes</span>
      </div>
      <p class="sched-type-note">No fixed cut-off &mdash; approved changes are included in the next available hourly window.</p>
    </div>

    <div class="sched-table-wrap" style="margin-top:16px">
      <div class="sched-table-title">Hourly Release Flow</div>
      <div class="sched-flow">${hourlyFlowSteps}</div>
    </div>

    <div class="sched-table-wrap" style="margin-top:24px">
      <div class="sched-table-title">Release Types Comparison</div>
      <table class="sched-table">
        <thead>
          <tr><th>Feature</th><th>Weekly (Major)</th><th>Hourly</th></tr>
        </thead>
        <tbody>
          <tr><td>Frequency</td><td>Monday &amp; Wednesday</td><td>Every hour</td></tr>
          <tr><td>Purpose</td><td>Major features, planned releases</td><td>Small fixes, low-risk changes</td></tr>
          <tr><td>Cut-off</td><td>Same day (Mon / Wed)</td><td>Next available hourly window</td></tr>
          <tr><td>Deployment Size</td><td>Large</td><td>Small</td></tr>
          <tr><td>Typical Changes</td><td>Features, multiple bug fixes, enhancements</td><td>Individual bug fixes, config updates, minor enhancements</td></tr>
        </tbody>
      </table>
    </div>
  </div>`;
}

function buildNdrSchedule() {
  const kindIcon = { daily: '&#9889;', cutoff: '&#128229;', weekly: '&#128640;' };

  const dayCards = NDR_SCHEDULE.calendar.map(d => `
    <div class="sched-day">
      <div class="sched-day-icon">${kindIcon[d.kind]}</div>
      <div class="sched-day-name">${d.day}</div>
      <div class="sched-day-tag">${d.tag}</div>
      <div class="sched-day-desc">${d.activity}</div>
    </div>`).join('');

  const calRows = NDR_SCHEDULE.calendar.map(d => `
    <tr>
      <td class="sched-sl">${d.sl}</td>
      <td class="sched-day-cell">${d.day}</td>
      <td><span class="sched-tag sched-tag-${d.kind}">${d.tag}</span></td>
      <td class="sched-activity">${d.activity}</td>
    </tr>`).join('');

  const dailyRows = NDR_SCHEDULE.dailyFiles.map(f => `
    <tr>
      <td class="sched-sl">${f.sl}</td>
      <td><span class="cat-badge cat-badge-plugin">${f.component}</span></td>
      <td class="cat-filename">${f.file}</td>
    </tr>`).join('');

  const totalWeeklyFiles = NDR_CONTENT_CATALOG.reduce(function(s, c) { return s + c.files.length; }, 0);

  var weeklySlNo = 1;
  const weeklyRows = NDR_CONTENT_CATALOG.map(comp => {
    const badgeCls = comp.kind === 'Module' ? 'cat-badge cat-badge-module' : 'cat-badge cat-badge-plugin';
    return comp.files.map(f => `
      <tr>
        <td class="sched-sl">${weeklySlNo++}</td>
        <td class="sched-day-cell">${comp.name}</td>
        <td><span class="${badgeCls}">${comp.kind}</span></td>
        <td class="cat-filename">${f}</td>
      </tr>`).join('');
  }).join('');

  return `
  <div class="schedule-page">
    <div class="sched-header">
      <h2 class="sched-title">NDR Release Process Schedule</h2>
      <p class="sched-overview">${NDR_SCHEDULE.overview}</p>
    </div>

    <div class="sched-stats">
      <div class="sched-stat-card">
        <div class="sched-stat-val">2</div>
        <div class="sched-stat-lbl">Release types</div>
      </div>
      <div class="sched-stat-card">
        <div class="sched-stat-val">Mon &middot; Thu &middot; Fri</div>
        <div class="sched-stat-lbl">Daily release days</div>
      </div>
      <div class="sched-stat-card">
        <div class="sched-stat-val">Tue &rarr; Wed</div>
        <div class="sched-stat-lbl">Weekly cut-off &rarr; ship</div>
      </div>
    </div>

    <div class="sched-days-grid sched-days-grid-5">${dayCards}</div>

    <div class="sched-table-wrap">
      <div class="sched-table-title">Release Calendar</div>
      <table class="sched-table">
        <thead><tr><th>Sl No</th><th>Day</th><th>Activity Type</th><th>Description</th></tr></thead>
        <tbody>${calRows}</tbody>
      </table>
    </div>

    <div class="sched-section">
      <div class="sched-table-title">Daily Release Contents</div>
      <p class="sched-section-note">Files shipped on Monday, Thursday, and Friday</p>
      <table class="sched-table">
        <thead><tr><th>Sl No</th><th>Component</th><th>File</th></tr></thead>
        <tbody>${dailyRows}</tbody>
      </table>
    </div>

    <div class="sched-section">
      <div class="sched-table-title">Weekly Release Contents</div>
      <p class="sched-section-note">Full NDR SC RPM Package &mdash; all ${totalWeeklyFiles} files across ${NDR_CONTENT_CATALOG.length} components, shipped every Wednesday</p>
      <table class="sched-table">
        <thead><tr><th>Sl No</th><th>Name</th><th>Type</th><th>File</th></tr></thead>
        <tbody>${weeklyRows}</tbody>
      </table>
    </div>
  </div>`;
}

/* ════════════════════════════════════════════════════════
   UTILITY
════════════════════════════════════════════════════════ */

function timeAgo(isoStr) {
  if (!isoStr) return '';
  const diff = (Date.now() - new Date(isoStr).getTime()) / 1000;
  if (diff < 60)    return 'just now';
  if (diff < 3600)  return Math.floor(diff / 60) + 'm ago';
  if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
  return Math.floor(diff / 86400) + 'd ago';
}

function showToast(message, type) {
  type = type || 'info';
  const icons     = { success: '✅', error: '❌', info: 'ℹ️' };
  const container = document.getElementById('toast-container');
  const toast     = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">×</button>`;
  container.appendChild(toast);
  setTimeout(function() { toast.classList.add('hiding'); setTimeout(function() { toast.remove(); }, 300); }, 3500);
}

function toggleDarkMode() {
  darkMode = !darkMode;
  document.body.classList.toggle('dark', darkMode);
  document.getElementById('theme-btn').innerHTML = darkMode ? '&#9790;' : '&#9788;';
  const src = darkMode
    ? '/static/img/trellix-logo-white.svg'
    : '/static/img/trellix-logo-dark.svg';
  ['header-logo', 'welcome-logo'].forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.src = src;
  });
}

function toggleSidebar() {
  sidebarOpen = !sidebarOpen;
  document.getElementById('sidebar').classList.toggle('collapsed', !sidebarOpen);
}

function setView(view) {
  currentView = view;
  document.getElementById('card-view').classList.toggle('hidden', view !== 'card');
  document.getElementById('table-view').classList.toggle('active', view === 'table');
  document.getElementById('card-view-btn').classList.toggle('active', view === 'card');
  document.getElementById('table-view-btn').classList.toggle('active', view === 'table');
  if (view === 'table') renderTable();
}

function setFilter(btn) {
  document.querySelectorAll('.sidebar-filter').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderCards();
  if (currentView === 'table') renderTable();
}

document.getElementById('search-input').addEventListener('input', function() {
  renderCards();
  if (currentView === 'table') renderTable();
});

function getFiltered() {
  const q = document.getElementById('search-input').value.toLowerCase();
  return allVersions.filter(function(v) {
    const matchProduct = (v.product || 'HX') === currentProduct;
    const matchFilter  = activeFilter === 'ALL' || v.status === activeFilter;
    const matchSearch  = !q ||
      v.version.toLowerCase().includes(q) ||
      (v.jira_ticket || '').toLowerCase().includes(q) ||
      (v.created_by  || '').toLowerCase().includes(q);
    return matchProduct && matchFilter && matchSearch;
  });
}

function getProductVersions() {
  return allVersions.filter(function(v) { return (v.product || 'HX') === currentProduct; });
}

/* ════════════════════════════════════════════════════════
   DATA FETCH
════════════════════════════════════════════════════════ */

async function fetchVersions() {
  try {
    const res  = await fetch('/api/sc-versions');
    const json = await res.json();
    allVersions = json.data || [];

    /* only update DOM if currently on the status tab */
    if (currentProductView && currentProductTab === 'status') {
      updateStats();
      updateFilterCounts();
      renderDistBar();
      renderCards();
      if (currentView === 'table') renderTable();
    }

    const ts = new Date().toLocaleTimeString();
    document.getElementById('last-refresh').textContent = 'Updated ' + ts;
  } catch (err) {
    if (currentProductTab === 'status') {
      document.getElementById('cards-container').innerHTML =
        '<div class="error-box">Unable to connect to backend. Is the server running on port 8080?</div>';
    }
  }
}

/* ════════════════════════════════════════════════════════
   STATS  (all scoped to currentProduct)
════════════════════════════════════════════════════════ */

function updateStats() {
  const pv = getProductVersions();
  document.getElementById('stat-total').textContent      = pv.length;
  document.getElementById('stat-inprogress').textContent = pv.filter(function(v) { return ACTIVE_STATUSES.includes(v.status); }).length;
  document.getElementById('stat-released').textContent   = pv.filter(function(v) { return v.status === 'PRODUCTION_RELEASED'; }).length;
}

function updateFilterCounts() {
  const pv = getProductVersions();
  document.getElementById('count-ALL').textContent = pv.length;
  Object.keys(STATUS_LABELS).forEach(function(s) {
    const el = document.getElementById('count-' + s);
    if (el) el.textContent = pv.filter(function(v) { return v.status === s; }).length;
  });
}

function renderDistBar() {
  const pv = getProductVersions();
  const bar = document.getElementById('dist-bar');
  if (!pv.length) { bar.innerHTML = ''; return; }

  const counts = {};
  STATUS_ORDER.forEach(function(s) { counts[s] = 0; });
  pv.forEach(function(v) { if (counts[v.status] !== undefined) counts[v.status]++; });
  const total = pv.length;

  const segments = STATUS_ORDER.map(function(s) {
    return counts[s] > 0
      ? `<div class="dist-segment" style="width:${(counts[s]/total*100).toFixed(1)}%;background:${STATUS_COLORS[s]}" title="${STATUS_LABELS[s]}: ${counts[s]}"></div>`
      : '';
  }).join('');

  const legend = STATUS_ORDER.filter(function(s) { return counts[s] > 0; }).map(function(s) {
    return `<div class="dist-legend-item">
      <div class="dist-legend-dot" style="background:${STATUS_COLORS[s]}"></div>
      ${STATUS_LABELS[s]}: <strong>${counts[s]}</strong>
    </div>`;
  }).join('');

  bar.innerHTML = `
    <div class="dist-label">PIPELINE DISTRIBUTION &mdash; ${currentProduct}</div>
    <div class="dist-track">${segments}</div>
    <div class="dist-legend">${legend}</div>`;
}

/* ════════════════════════════════════════════════════════
   CARD RENDERING
════════════════════════════════════════════════════════ */

function renderCards() {
  const container = document.getElementById('cards-container');
  const filtered  = getFiltered();
  const pv        = getProductVersions();

  if (!filtered.length) {
    container.innerHTML = `<div class="state-box">${
      pv.length === 0
        ? 'No ' + currentProduct + ' SC versions yet. Click &ldquo;+ Add SC Version&rdquo; to create one.'
        : 'No SC versions match your current filter.'
    }</div>`;
    return;
  }

  container.innerHTML = filtered.map(buildCard).join('');

  container.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const card = btn.closest('.card');
      card.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
      card.querySelectorAll('.content-panel').forEach(function(p) { p.classList.remove('active'); });
      btn.classList.add('active');
      card.querySelector('.content-panel[data-tab="' + btn.dataset.tab + '"]').classList.add('active');
    });
  });

  container.querySelectorAll('.toggle-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const details = btn.closest('.card').querySelector('.card-details');
      const open    = details.classList.toggle('open');
      btn.textContent = open ? '▲ Hide' : '▼ Details';
    });
  });

  container.querySelectorAll('.update-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { openStatusModal(btn.dataset.version, btn.dataset.status); });
  });
}

function buildCard(v) {
  const product    = v.product || 'HX';
  const last       = v.status_history && v.status_history[v.status_history.length - 1];
  const isActive   = ACTIVE_STATUSES.includes(v.status);
  const pulseClass = isActive ? 'pulsing' : '';

  return `
  <div class="card border-${v.status}">
    <div class="card-header">
      <input type="checkbox" class="version-cb version-select-cb" data-version="${v.version}"
             ${selectedVersions.has(v.version) ? 'checked' : ''}
             onchange="toggleVersionSelect('${v.version}', this.checked)" />
      <div>
        <div class="card-title">
          <span class="sc-label">SC ${v.version}</span>
          <span class="product-badge product-badge-${product.toLowerCase()}">${product}</span>
          <span class="status-badge status-${v.status} ${pulseClass}">${STATUS_LABELS[v.status]}</span>
        </div>
        <div class="card-meta">
          Created by <span>${v.created_by || 'unknown'}</span>
          &nbsp;&middot;&nbsp; ${new Date(v.created_at).toLocaleString()}
          &nbsp;&middot;&nbsp; <span class="time-ago">${timeAgo(v.created_at)}</span>
          ${v.jira_ticket ? `<a class="jira-link" href="#">${v.jira_ticket}</a>` : ''}
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-ghost btn-sm update-btn" data-version="${v.version}" data-status="${v.status}">&#9998; Status</button>
        <button class="btn btn-ghost btn-sm toggle-btn">&#9660; Details</button>
      </div>
    </div>

    ${last ? `<div class="status-message">${last.message}</div>` : ''}

    <div class="card-details">
      ${buildTimeline(v)}
      <hr class="divider">
      <div class="section-title">Package Contents</div>
      ${buildContentTabs(v)}
    </div>
  </div>`;
}

function buildTimeline(v) {
  const product    = v.product || 'HX';
  const steps      = (PRODUCT_CONFIG[product] || PRODUCT_CONFIG.HX).timeline;
  const currentIdx = STATUS_ORDER.indexOf(v.status);

  const html = steps.map(function(step, idx) {
    const stepIdx = STATUS_ORDER.indexOf(step.status);
    const state   = stepIdx < currentIdx ? 'done' : stepIdx === currentIdx ? 'active' : '';
    const hist    = v.status_history && v.status_history.find(function(h) { return h.status === step.status; });
    const isLast  = idx === steps.length - 1;
    const label   = step.label.split('\n').join('<br>');
    return `
    <div class="timeline-step">
      <div class="step-body">
        <div class="step-circle ${state}">${state === 'done' ? '✓' : idx + 1}</div>
        <div class="step-label ${state}">${label}</div>
        ${hist ? `<div class="step-time">${timeAgo(hist.timestamp)}</div>` : ''}
      </div>
      ${!isLast ? `<div class="step-connector ${state === 'done' ? 'done' : ''}"></div>` : ''}
    </div>`;
  }).join('');

  return `
  <div class="section-title" style="margin-bottom:6px">Release Pipeline</div>
  <div class="timeline-wrapper"><div class="timeline">${html}</div></div>`;
}

function buildContentTabs(v) {
  const product = v.product || 'HX';
  const tabs = [
    { key: 'dev',  label: 'Dev Branch' },
    { key: 'qa',   label: 'QA Branch' },
    { key: 'prod', label: 'Production' }
  ];
  const tabBtns = tabs.map(function(t, i) {
    const count = v.contents && v.contents[t.key] ? v.contents[t.key].length : 0;
    return `<button class="tab-btn ${i===0?'active':''}" data-tab="${t.key}">
      ${t.label}${count > 0 ? `<span class="tab-count">${count}</span>` : ''}
    </button>`;
  }).join('');
  const panels = tabs.map(function(t, i) {
    const items = v.contents && v.contents[t.key] ? v.contents[t.key] : [];
    const inner = items.length
      ? (product === 'HX' ? buildHxGroupedContent(items) : buildGenericContent(items))
      : '<span class="empty-msg">No packages yet for this branch.</span>';
    return `<div class="content-panel ${i===0?'active':''}" data-tab="${t.key}">${inner}</div>`;
  }).join('');
  return '<div class="tabs">' + tabBtns + '</div>' + panels;
}

function buildGenericContent(items) {
  return '<div class="pkg-list">' + items.map(function(p) { return `<span class="pkg-tag">${p}</span>`; }).join('') + '</div>';
}

function buildHxGroupedContent(items) {
  const groups = {};
  items.forEach(function(filename) {
    const type = getHxFileType(filename);
    if (!groups[type]) groups[type] = [];
    groups[type].push(filename);
  });

  return Object.entries(groups).map(function(entry) {
    const type  = entry[0];
    const files = entry[1];
    const tags  = files.map(function(f) {
      return `<span class="pkg-tag hx-pkg">${f}</span>`;
    }).join('');
    return `
    <div class="hx-type-group">
      <div class="hx-type-label">${type} <span style="opacity:0.6;font-weight:400;font-size:10px">(${files.length})</span></div>
      <div class="pkg-list">${tags}</div>
    </div>`;
  }).join('');
}

/* ════════════════════════════════════════════════════════
   TABLE VIEW
════════════════════════════════════════════════════════ */

function sortTable(key) {
  if (sortKey === key) sortAsc = !sortAsc;
  else { sortKey = key; sortAsc = true; }
  renderTable();
}

function renderTable() {
  const filtered = getFiltered().slice().sort(function(a, b) {
    const va = a[sortKey] || '', vb = b[sortKey] || '';
    return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
  });

  const tbody = document.getElementById('table-body');
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-muted)">No ${currentProduct} SC versions match your filter.</td></tr>`;
    updateSelectAllState();
    return;
  }

  tbody.innerHTML = filtered.map(function(v) {
    const last = v.status_history && v.status_history[v.status_history.length - 1];
    return `<tr>
      <td style="width:40px"><input type="checkbox" class="version-select-cb" data-version="${v.version}" ${selectedVersions.has(v.version) ? 'checked' : ''} onchange="toggleVersionSelect('${v.version}', this.checked)" /></td>
      <td><strong>SC ${v.version}</strong></td>
      <td><span class="status-badge status-${v.status}">${STATUS_LABELS[v.status]}</span></td>
      <td>${v.created_by || '&mdash;'}</td>
      <td>${v.jira_ticket ? `<span style="color:#818cf8">${v.jira_ticket}</span>` : '&mdash;'}</td>
      <td>${new Date(v.created_at).toLocaleDateString()}<br><small style="color:var(--text-muted)">${timeAgo(v.created_at)}</small></td>
      <td>${last ? `<small style="color:var(--text-muted)">${timeAgo(last.timestamp)}</small>` : '&mdash;'}</td>
      <td><button class="btn btn-ghost btn-sm" onclick="openStatusModal('${v.version}','${v.status}')">&#9998; Status</button></td>
    </tr>`;
  }).join('');
  updateSelectAllState();
}

/* ════════════════════════════════════════════════════════
   MODALS
════════════════════════════════════════════════════════ */

function openModal(type) {
  if (type === 'add') {
    document.getElementById('form-product').value           = currentProduct;
    document.getElementById('form-product-display').textContent = currentProduct;
    document.getElementById('form-bayon-group').style.display = currentProduct === 'HX' ? '' : 'none';
    document.getElementById('modal-add-title').textContent  = 'Add ' + currentProduct + ' SC Version';
  }
  document.getElementById('modal-' + type).classList.add('open');
}

function closeModal(type) {
  document.getElementById('modal-' + type).classList.remove('open');
  document.getElementById(type === 'add' ? 'add-form' : 'status-form').reset();
  const errId = type === 'add' ? 'add-error' : 'status-error';
  document.getElementById(errId).classList.remove('show');
  if (type === 'status') {
    document.getElementById('status-form').style.display         = '';
    document.getElementById('status-confirm-view').style.display = 'none';
    statusPending = null;
  }
}

function openStatusModal(version, currentStatus) {
  document.getElementById('status-modal-sc').textContent    = version;
  document.getElementById('status-version').value           = version;
  document.getElementById('status-original').value          = currentStatus;
  document.getElementById('status-select').value            = currentStatus;
  document.getElementById('status-error').classList.remove('show');
  document.getElementById('status-form').style.display      = '';
  document.getElementById('status-confirm-view').style.display = 'none';
  statusPending = null;
  document.getElementById('modal-status').classList.add('open');
}

document.querySelectorAll('.modal-overlay').forEach(function(overlay) {
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeModal(overlay.id.replace('modal-', ''));
  });
});

/* ── Add form ── */
document.getElementById('add-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const errEl = document.getElementById('add-error');
  errEl.classList.remove('show');
  const body = {
    version:       document.getElementById('form-version').value.trim(),
    created_by:    document.getElementById('form-created-by').value.trim(),
    jira_ticket:   document.getElementById('form-jira').value.trim(),
    bayon_task_id: document.getElementById('form-bayon-id').value.trim(),
    product:       document.getElementById('form-product').value
  };
  try {
    const res  = await fetch('/api/sc-versions', {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    closeModal('add');
    await fetchVersions();
    if (currentProductTab === 'status') {
      updateStats(); updateFilterCounts(); renderDistBar(); renderCards();
      if (currentView === 'table') renderTable();
    }
    showToast(body.product + ' SC version ' + body.version + ' created', 'success');
  } catch (err) {
    errEl.textContent = err.message || 'Failed to create SC version';
    errEl.classList.add('show');
  }
});

/* ── Status form — step 1: validate then show confirm view ── */
document.getElementById('status-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const errEl    = document.getElementById('status-error');
  errEl.classList.remove('show');
  const version  = document.getElementById('status-version').value;
  const original = document.getElementById('status-original').value;
  const status   = document.getElementById('status-select').value;
  const message  = document.getElementById('status-message').value.trim();

  if (status === original) {
    errEl.textContent = 'Status is already "' + STATUS_LABELS[status] + '" — no change needed.';
    errEl.classList.add('show');
    return;
  }

  const defaults = {
    CREATED:             'SC version ' + version + ' has been created',
    QA_INITIAL_TESTING:  'QA team has started initial testing for SC version ' + version,
    DEV_COMMITTED:       'SC version ' + version + ' has been committed in the dev branch',
    QA_BRANCH:           'Packages of SC version ' + version + ' are in QA branch for QA testing',
    PRODUCTION_RELEASED: 'SC version ' + version + ' has been released to production'
  };
  statusPending = { version: version, status: status, message: message || defaults[status] };

  document.getElementById('status-confirm-box').innerHTML =
    '<div style="margin-bottom:6px"><span class="status-badge status-' + original + '">' + STATUS_LABELS[original] + '</span></div>' +
    '<div class="confirm-arrow">↓</div>' +
    '<div style="margin-top:6px"><span class="status-badge status-' + status + '">' + STATUS_LABELS[status] + '</span></div>' +
    '<p class="confirm-msg">SC <strong>' + version + '</strong> will be moved to <strong>' + STATUS_LABELS[status] + '</strong>.</p>';

  document.getElementById('status-form').style.display         = 'none';
  document.getElementById('status-confirm-view').style.display = 'block';
});

function statusConfirmBack() {
  document.getElementById('status-form').style.display         = '';
  document.getElementById('status-confirm-view').style.display = 'none';
  statusPending = null;
}

async function statusConfirmSubmit() {
  if (!statusPending) return;
  const { version, status, message } = statusPending;
  const errEl = document.getElementById('status-error');
  try {
    const res  = await fetch('/api/sc-versions/' + version + '/status', {
      method: 'PUT', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ status: status, message: message })
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    closeModal('status');
    await fetchVersions();
    if (currentProductTab === 'status') {
      updateStats(); updateFilterCounts(); renderDistBar(); renderCards();
      if (currentView === 'table') renderTable();
    }
    showToast('SC ' + version + ' updated to "' + STATUS_LABELS[status] + '"', 'success');
  } catch (err) {
    statusConfirmBack();
    errEl.textContent = err.message || 'Failed to update status';
    errEl.classList.add('show');
  }
}

/* ════════════════════════════════════════════════════════
   BULK SELECTION & UPDATE
════════════════════════════════════════════════════════ */

function toggleVersionSelect(version, checked) {
  if (checked) selectedVersions.add(version);
  else selectedVersions.delete(version);
  document.querySelectorAll('.version-select-cb[data-version="' + version + '"]').forEach(function(cb) {
    cb.checked = checked;
  });
  updateSelectAllState();
  updateBulkBar();
}

function updateSelectAllState() {
  const saCb = document.getElementById('select-all-cb');
  if (!saCb) return;
  const filtered = getFiltered();
  saCb.checked       = filtered.length > 0 && filtered.every(function(v) { return selectedVersions.has(v.version); });
  saCb.indeterminate = !saCb.checked && filtered.some(function(v) { return selectedVersions.has(v.version); });
}

function handleSelectAll(cb) {
  const filtered = getFiltered();
  filtered.forEach(function(v) {
    if (cb.checked) selectedVersions.add(v.version);
    else selectedVersions.delete(v.version);
  });
  document.querySelectorAll('.version-select-cb').forEach(function(el) {
    const v = el.dataset.version;
    if (filtered.some(function(fv) { return fv.version === v; })) el.checked = cb.checked;
  });
  updateBulkBar();
}

function updateBulkBar() {
  const bar = document.getElementById('bulk-bar');
  if (!bar) return;
  const count = selectedVersions.size;
  bar.classList.toggle('visible', count > 0);
  const countEl = document.getElementById('bulk-count');
  if (countEl) countEl.textContent = count + (count === 1 ? ' version selected' : ' versions selected');
}

function clearSelection() {
  selectedVersions.clear();
  document.querySelectorAll('.version-select-cb').forEach(function(cb) { cb.checked = false; });
  const saCb = document.getElementById('select-all-cb');
  if (saCb) { saCb.checked = false; saCb.indeterminate = false; }
  updateBulkBar();
}

async function applyBulkUpdate() {
  const status = document.getElementById('bulk-status-select').value;
  if (!status) { showToast('Select a status to apply', 'error'); return; }
  const versions = Array.from(selectedVersions);
  if (!versions.length) return;

  const defaults = {
    CREATED:             function(v) { return 'SC version ' + v + ' has been created'; },
    QA_INITIAL_TESTING:  function(v) { return 'QA team has started initial testing for SC version ' + v; },
    DEV_COMMITTED:       function(v) { return 'SC version ' + v + ' has been committed in the dev branch'; },
    QA_BRANCH:           function(v) { return 'Packages of SC version ' + v + ' are in QA branch for QA testing'; },
    PRODUCTION_RELEASED: function(v) { return 'SC version ' + v + ' has been released to production'; }
  };

  let succeeded = 0, failed = 0;
  for (const ver of versions) {
    try {
      const res  = await fetch('/api/sc-versions/' + ver + '/status', {
        method: 'PUT', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ status: status, message: defaults[status](ver) })
      });
      const json = await res.json();
      if (json.success) succeeded++;
      else failed++;
    } catch (err) { failed++; }
  }

  document.getElementById('bulk-status-select').value = '';
  clearSelection();
  await fetchVersions();
  if (currentProductTab === 'status') {
    updateStats(); updateFilterCounts(); renderDistBar(); renderCards();
    if (currentView === 'table') renderTable();
  }
  showToast(
    succeeded + ' version' + (succeeded !== 1 ? 's' : '') + ' updated to "' + STATUS_LABELS[status] + '"' +
    (failed ? ', ' + failed + ' failed' : ''),
    succeeded > 0 ? 'success' : 'error'
  );
}

/* ════════════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════════════ */

/* Start on home page, fetch data in background */
showHome();
fetchVersions();
setInterval(fetchVersions, 30000);
