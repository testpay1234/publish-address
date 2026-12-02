const latestUrls = [
  { url: 'https://app.beadrama.com', label: '国内线路' },
  { url: 'https://app.alialibeauty.com', label: '海外线路' },
  { url: 'https://drama2026.xyz', label: '最新中转地址' },
];
const emails = ['crhongguo@atomicmail.io'];
const backupUrls = ['https://crhg.pages.dev'];
const permanentUrls = ['https://crhongguo.xyz'];
const notices = [
  '我们推荐 PC 和 Android 手机用户使用 Chrome（谷歌）浏览器访问，iPhone 用户建议使用手机自带 Safari 浏览器访问。',
  '大陆地区用户我们建议可以使用 VPN 或代理的方式访问永久地址。',
  '大陆地区用户我们强烈建议截图收藏当前页面。',
];

const bookmarkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.8A2.3 2.3 0 0 1 8.8 2.5h6.4a2.3 2.3 0 0 1 2.3 2.3v16.7l-5.5-3.2-5.5 3.2V4.8Z"/></svg>';
const copyIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/></svg>';

function createElement(tag, className, text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function makeLink(url, className) {
  const link = createElement('a', className, url);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function makeCopyButton(value) {
  const button = createElement('button', 'copy-button');
  button.type = 'button';
  button.innerHTML = copyIcon;
  button.title = '复制地址';
  button.setAttribute('aria-label', `复制 ${value}`);
  button.dataset.copy = value;
  return button;
}

function makeBookmarkButton() {
  const button = createElement('button', 'bookmark-button');
  button.type = 'button';
  button.innerHTML = `${bookmarkIcon}<span>收藏本页</span>`;
  button.dataset.bookmark = 'true';
  return button;
}

function makePanel(title, description, badge = '') {
  const panel = createElement('section', 'panel');
  const head = createElement('div', 'panel-head');
  const heading = createElement('div');
  heading.append(createElement('h2', 'panel-title', title), createElement('p', 'panel-description', description));
  head.appendChild(heading);
  if (badge) head.appendChild(createElement('span', 'panel-badge', badge));
  panel.appendChild(head);
  return panel;
}

function makeLatestAddress(url, index, label) {
  const row = createElement('div', 'address-item');
  row.appendChild(createElement('span', 'address-index', String(index + 1).padStart(2, '0')));

  const text = createElement('div', 'address-main');
  text.append(makeLink(url, 'address-link'), createElement('span', 'address-caption', label));
  row.append(text, makeCopyButton(url));
  return row;
}

function makeNumberedLink(url, index) {
  const link = makeLink(url, 'simple-link');
  link.innerHTML = '';
  link.append(createElement('span', 'list-index', String(index + 1).padStart(2, '0')), createElement('span', '', url));
  return link;
}

function render() {
  const main = document.querySelector('#main');
  const shell = createElement('div', 'app-shell');

  const header = createElement('header', 'site-header');
  const brand = makeLink('https://91aicrdj.github.io/', 'brand');
  brand.setAttribute('aria-label', '打开成人红果首页');
  brand.innerHTML = '<img src="brand/logo.svg" alt="成人红果" width="694" height="222">';
  const headerRight = createElement('div', 'header-right');
  headerRight.append(createElement('span', 'page-label', '最新地址发布页'), makeBookmarkButton());
  header.append(brand, headerRight);
  shell.appendChild(header);

  const intro = createElement('section', 'intro');
  const introText = createElement('div');
  introText.append(
    createElement('h1', '', '成人红果地址发布页'),
    createElement('p', '', '请收藏本页。最新地址、发布页地址和永久地址都整理在这里。'),
  );
  intro.append(introText, createElement('span', 'intro-note', '页面正常更新中'));
  shell.appendChild(intro);

  const stats = createElement('div', 'stats');
  [
    [latestUrls.length, '最新地址'],
    [backupUrls.length, '发布页地址'],
    [permanentUrls.length, '永久地址'],
  ].forEach(([number, label]) => {
    const stat = createElement('div', 'stat');
    stat.append(createElement('strong', 'stat-number', String(number).padStart(2, '0')), createElement('span', 'stat-label', label));
    stats.appendChild(stat);
  });
  shell.appendChild(stats);

  const content = createElement('div', 'content-grid');
  const latestPanel = makePanel('最新地址', '请根据所在地区选择对应地址访问。', '推荐');
  const latestList = createElement('div', 'address-list');
  latestUrls.forEach((item, index) => latestList.appendChild(makeLatestAddress(item.url, index, item.label)));
  latestPanel.appendChild(latestList);
  content.appendChild(latestPanel);

  const aside = createElement('aside');
  const backupPanel = makePanel('发布页地址', '线路不稳定时，可从这里进入发布页。');
  const backupList = createElement('div', 'simple-list');
  backupUrls.forEach((url, index) => backupList.appendChild(makeNumberedLink(url, index)));
  backupPanel.appendChild(backupList);
  aside.appendChild(backupPanel);

  const emailPanel = makePanel('邮件获取最新地址', '发送邮件，获取最新地址通知。');
  const emailList = createElement('div', 'simple-list');
  emails.forEach((email) => {
    const row = createElement('div', 'mail-row');
    const address = createElement('div', 'mail-copy');
    address.append(createElement('span', 'mail-icon', '@'), createElement('span', 'mail-address', email));
    row.append(address, makeCopyButton(email));
    emailList.appendChild(row);
  });
  emailPanel.appendChild(emailList);
  aside.appendChild(emailPanel);
  content.appendChild(aside);
  shell.appendChild(content);

  const permanentPanel = makePanel('永久地址', '建议将下面的地址全部保存。');
  permanentPanel.classList.add('wide-panel');
  const permanentList = createElement('div', 'permanent-list');
  permanentUrls.forEach((url, index) => permanentList.appendChild(makeNumberedLink(url, index)));
  permanentPanel.appendChild(permanentList);
  shell.appendChild(permanentPanel);

  const noticePanel = makePanel('访问须知', '为了获得更稳定的访问体验，请留意以下提示。');
  noticePanel.classList.add('wide-panel');
  const noticeList = createElement('div', 'notice-list');
  notices.forEach((notice) => noticeList.appendChild(createElement('div', 'notice-item', notice)));
  noticePanel.appendChild(noticeList);
  shell.appendChild(noticePanel);

  const footer = createElement('footer', 'footer');
  footer.append(createElement('span', '', '成人红果 · 地址导航页'), createElement('span', '', '请使用 HTTPS 协议访问'));
  shell.appendChild(footer);

  shell.appendChild(createElement('div', 'toast'));
  main.appendChild(shell);
}

let toastTimer;

function showToast(message) {
  const toast = document.querySelector('.toast');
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

document.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) {
    void copyText(copyButton.dataset.copy);
    return;
  }

  if (event.target.closest('[data-bookmark]')) {
    showToast('请按 Ctrl+D（Mac 按 ⌘+D）收藏本页');
  }
});

render();
