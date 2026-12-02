const subdomains = [
  'thu', 'pku', 'fdu'
];

const urls = ['vuqdvhjhf.cc'];
const emails = ['91crdj89@gmail.com'];
const otherUrls = [
  'https://crhongguo-edc690.pages.dev',
  'https://crhongguo-edc690.github.io/',
];
const foreverUrls = [
  'https://91crdjai.com/',
  'https://rabmgvnl.cc',
  'https://aicrdj.co',
];
const notices = [
  '我们推荐 PC 和 Android 手机用户使用 Chrome（谷歌）浏览器访问，iPhone 用户建议使用手机自带 Safari 浏览器访问。',
  '大陆地区用户我们建议可以使用 VPN 或代理的方式访问永久地址。',
  '大陆地区用户我们强烈建议截图收藏当前页面。',
];

const icons = {
  bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.8A2.3 2.3 0 0 1 8.8 2.5h6.4a2.3 2.3 0 0 1 2.3 2.3v16.7l-5.5-3.2-5.5 3.2V4.8Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
};

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function newestAddresses() {
  return Array.from({ length: urls.length * 3 }, () => {
    return `https://${randomItem(subdomains)}.${randomItem(urls)}`;
  });
}

function el(tag, className, content = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.innerHTML = content;
  return node;
}

function externalLink(address, className = '') {
  const link = el('a', className);
  link.href = address;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = address;
  return link;
}

function makeCopyButton(value) {
  const button = el('button', 'copy-button', icons.copy);
  button.type = 'button';
  button.title = '复制地址';
  button.setAttribute('aria-label', `复制 ${value}`);
  button.dataset.copy = value;
  return button;
}

function makeAddressItem(address, index) {
  const item = el('div', 'address-item');
  const number = el('span', 'address-index', String(index + 1).padStart(2, '0'));
  const main = el('div', 'address-main');
  const link = externalLink(address, 'address-link');
  const caption = el('span', 'address-caption', 'HTTPS secure entrance');

  main.append(link, caption);
  item.append(number, main, makeCopyButton(address));
  return item;
}

function makeSimpleLink(address, index) {
  const link = externalLink(address, 'simple-link');
  link.innerHTML = `<span class="list-icon">${String(index + 1).padStart(2, '0')}</span><span>${address}</span>`;
  return link;
}

function makePanelHead(eyebrow, title, description, badge = '') {
  const head = el('div', 'panel-head');
  const copy = el('div');
  copy.append(
    el('div', 'eyebrow', eyebrow),
    el('h2', 'panel-title', title),
    el('p', 'panel-description', description),
  );
  head.appendChild(copy);
  if (badge) head.appendChild(el('span', 'status-badge', badge));
  return head;
}

function makePanel(eyebrow, title, description, badge = '') {
  const panel = el('section', 'panel');
  panel.appendChild(makePanelHead(eyebrow, title, description, badge));
  return panel;
}

function makeBookmarkButton(label = '收藏本页') {
  const button = el('button', 'bookmark-button', `${icons.bookmark}<span>${label}</span>`);
  button.type = 'button';
  button.dataset.bookmark = 'true';
  return button;
}

function render() {
  const main = document.querySelector('#main');
  const shell = el('div', 'app-shell');
  const addresses = newestAddresses();

  const header = el('header', 'site-header');
  const brand = el('a', 'brand');
  brand.href = 'https://91aicrdj.github.io/';
  brand.target = '_blank';
  brand.rel = 'noopener noreferrer';
  brand.setAttribute('aria-label', '打开成人红果首页');
  brand.innerHTML = '<img src="brand/logo.svg" alt="成人红果" width="694" height="222">';
  const headerMeta = el('div', 'header-meta');
  headerMeta.append(el('span', 'live-pill', '导航页在线'), makeBookmarkButton());
  header.append(brand, headerMeta);
  shell.appendChild(header);

  const hero = el('section', 'hero');
  const heroCopy = el('div', 'hero-copy');
  heroCopy.innerHTML = '<div class="eyebrow">ADULT RED FRUIT · ACCESS HUB</div><h1>稳定进入，<br><em>每次都能找到。</em></h1><p>这里是成人红果的官方地址导航。收藏本页，最新地址与备用入口始终触手可及。</p>';
  const heroActions = el('div', 'hero-actions');
  heroActions.append(makeBookmarkButton('收藏地址页'));
  const mainLink = el('a', 'ghost-button', `进入主站 ${icons.arrow}`);
  mainLink.href = 'https://crhongguo-edc690.github.io/';
  mainLink.target = '_blank';
  mainLink.rel = 'noopener noreferrer';
  heroActions.appendChild(mainLink);
  heroCopy.appendChild(heroActions);

  const visual = el('div', 'hero-visual');
  const orbit = el('div', 'route-orbit');
  orbit.append(el('span', 'orbit-label top', 'Secure route'), el('span', 'orbit-label bottom', 'Always updated'));
  orbit.appendChild(el('div', 'route-core', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.2 17 19 7"/></svg>'));
  visual.appendChild(orbit);
  hero.append(heroCopy, visual);
  shell.appendChild(hero);

  const stats = el('div', 'stats');
  [
    [addresses.length, 'LATEST ENTRANCES'],
    [otherUrls.length, 'BACKUP PAGES'],
    [foreverUrls.length, 'PERMANENT LINKS'],
  ].forEach(([number, label]) => {
    const stat = el('div', 'stat');
    stat.append(el('strong', 'stat-number', String(number).padStart(2, '0')), el('span', 'stat-label', label));
    stats.appendChild(stat);
  });
  shell.appendChild(stats);

  const contentGrid = el('div', 'content-grid');
  const latestPanel = makePanel('01 / PRIMARY ROUTES', '最新地址', '建议优先使用以下 HTTPS 入口访问。', 'LIVE NOW');
  const addressList = el('div', 'address-list');
  addresses.forEach((address, index) => addressList.appendChild(makeAddressItem(address, index)));
  latestPanel.appendChild(addressList);
  contentGrid.appendChild(latestPanel);

  const side = el('aside');
  const backupPanel = makePanel('02 / BACKUP', '备用发布页', '风控或线路波动时，可从这里找到发布页。');
  const backupList = el('div', 'simple-list');
  otherUrls.forEach((address, index) => backupList.appendChild(makeSimpleLink(address, index)));
  backupPanel.appendChild(backupList);
  side.appendChild(backupPanel);

  const mailPanel = makePanel('03 / CONTACT', '邮件获取地址', '发送邮件，获取最新地址通知。');
  const mailList = el('div', 'simple-list');
  emails.forEach((email) => {
    const row = el('div', 'mail-row');
    const copy = el('div', 'mail-copy');
    copy.append(el('span', 'list-icon', '@'), el('span', 'mail-address', email));
    row.append(copy, makeCopyButton(email));
    mailList.appendChild(row);
  });
  mailPanel.appendChild(mailList);
  side.appendChild(mailPanel);
  contentGrid.appendChild(side);
  shell.appendChild(contentGrid);

  const permanentPanel = makePanel('04 / BOOKMARK THESE', '永久地址', '建议将下列地址全部保存，避免临时找不到入口。');
  const permanentList = el('div', 'permanent-list');
  foreverUrls.forEach((address, index) => permanentList.appendChild(makeSimpleLink(address, index)));
  permanentPanel.appendChild(permanentList);
  shell.appendChild(permanentPanel);

  const noticePanel = makePanel('05 / IMPORTANT', '访问须知', '为了获得更稳定的访问体验，请留意以下提示。');
  const noticeList = el('div', 'notice-list');
  notices.forEach((notice) => noticeList.appendChild(el('div', 'notice-item', notice)));
  noticePanel.appendChild(noticeList);
  shell.appendChild(noticePanel);

  const footer = el('footer', 'footer');
  footer.append(el('span', '', '成人红果 · 地址导航页'), el('span', '', '请使用 HTTPS 协议访问'));
  shell.appendChild(footer);

  const toast = el('div', 'toast', '');
  toast.setAttribute('role', 'status');
  shell.appendChild(toast);
  main.appendChild(shell);
}

let toastTimer;

function showToast(message) {
  const toast = document.querySelector('.toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const input = document.createElement('textarea');
    input.value = value;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  showToast('地址已复制');
}

function bookmarkPage() {
  showToast('请按 Ctrl+D（Mac 按 ⌘+D）收藏本页');
}

document.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) {
    void copyText(copyButton.dataset.copy);
    return;
  }

  const bookmarkButton = event.target.closest('[data-bookmark]');
  if (bookmarkButton) bookmarkPage();
});

render();
