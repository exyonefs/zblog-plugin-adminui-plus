/**
 * AdminUI Plus —— 后台界面增强（原 custom.js）
 *
 * 作者归属：
 * - 原版逻辑：AdminUI 2.1 custom.js © 随然（https://ranzt.com/）
 * - TypeScript 重写与缺陷修复：exyone（https://blog.exyon.ee/）
 *
 * 交互行为与原版保持一致，修复的原版逻辑缺陷：
 * 1. 所有 DOM 查询假定节点存在，任一缺失即抛错并中断其后的全部逻辑 → 全部判空防护；
 * 2. 顶部菜单逐节点绑定，后台重新渲染后绑定失效 → 改为 document 级事件委托；
 * 3. 无 id 的菜单项也会把空字符串写入 localStorage 污染记忆 → 仅非空 id 才写入；
 * 4. localStorage 被禁用（隐私模式）时抛异常中断脚本 → 安全封装（见 storage.ts）；
 * 5. updateUserModule 中存在一段无效的死代码循环 → 移除；
 * 6. scroll 监听未标记 passive，滚动性能差 → passive: true。
 */

import { safeGet, safeSet } from './storage';

const INDEX_PAGE_MODULES = ['tbStatistic', 'tbUpdateInfo', 'thankslist'] as const;
const ACTIVE_MENU_KEY = 'activeMenuItem';

/** 给tbUpdateInfo模块每个p前面追加一个美化图标 */
function beautifyTbUpdateInfo(): void {
  const pElements = document.querySelectorAll<HTMLParagraphElement>('#tbUpdateInfo p');
  pElements.forEach((pElement) => {
    const iconElement = document.createElement('i');
    iconElement.classList.add('icon-check2-circle');
    iconElement.style.paddingRight = '5px';
    pElement.insertBefore(iconElement, pElement.firstChild);
  });
  const zblogNewsRefresh = document.querySelector<HTMLAnchorElement>('#tbUpdateInfo th a');
  if (zblogNewsRefresh) {
    zblogNewsRefresh.addEventListener('click', () => location.reload());
  }
}

/** 把#thankslist模块移动到#divMain2里面 */
function moveThanksList(): void {
  const divMain2 = document.getElementById('divMain2');
  const thankslistDiv = document.getElementById('thankslist');
  if (divMain2 && thankslistDiv) {
    divMain2.appendChild(thankslistDiv);
  }
}

/** 判断首页的#divMain2，只要包含3个模块之一就添加indexPage2类名方便写样式 */
function classifyMain2(): void {
  const divMain2 = document.getElementById('divMain2');
  if (!divMain2) {
    return;
  }
  for (const childElement of Array.from(divMain2.children)) {
    if ((INDEX_PAGE_MODULES as readonly string[]).includes(childElement.getAttribute('id') ?? '')) {
      divMain2.classList.add('indexPage2');
      break;
    }
  }
}

/** #divMain添加.indexPage钩子，修改span的内容为"后台首页" */
function labelIndexPage(): void {
  const indexPage2 = document.querySelector('.indexPage2');
  if (!indexPage2) {
    return;
  }
  if (indexPage2.parentNode instanceof HTMLElement) {
    indexPage2.parentNode.classList.add('indexPage');
  }
  const spanElement = document.querySelector<HTMLElement>('.indexPage .divHeader span');
  if (spanElement) {
    spanElement.textContent = '后台首页';
  }
}

/** 删除所有主题和插件里的图标（节省空间，也能更区别于系统btn） */
function removeIconsFromThemesAndPlugins(): void {
  const topmenu = document.getElementById('topmenu');
  if (!topmenu) {
    return;
  }
  topmenu.querySelectorAll('a').forEach((link) => {
    if (link.href.includes('zb_users/theme') || link.href.includes('zb_users/plugin')) {
      const icon = link.parentElement?.querySelector('i');
      icon?.remove();
    }
  });
}

/**
 * #topmenu 每个li点击时添加.on高亮并记忆选择。
 * 原版在 load 时还会先移除全部 .on 再按记忆恢复，行为保持一致。
 */
function highlightMenuItem(): void {
  const menuItems = document.querySelectorAll<HTMLElement>('#topmenu li');
  menuItems.forEach((item) => item.classList.remove('on'));

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>('#topmenu li') : null;
    if (!target) {
      return;
    }
    menuItems.forEach((item) => item.classList.remove('on'));
    target.classList.add('on');
    // 修复缺陷 3：无 id 的菜单项不写入记忆，避免污染
    if (target.id !== '') {
      safeSet(ACTIVE_MENU_KEY, target.id);
    }
  });

  const activeMenuItemId = safeGet(ACTIVE_MENU_KEY);
  if (activeMenuItemId) {
    document.getElementById(activeMenuItemId)?.classList.add('on');
  }
}

/** 创建user模块链接元素 */
function createLinkElement(className: string, href: string, iconClass: string, text: string): HTMLAnchorElement {
  const link = document.createElement('a');
  link.classList.add(className);
  link.href = href;
  link.target = '_blank';
  link.innerHTML = `<i class="${iconClass}"></i> <span>${text}</span>`;
  return link;
}

/** user模块追加zblog官网，修改部分图标和文案 */
function updateUserModule(): void {
  const userbtn = document.querySelector<HTMLElement>('.userbtn');
  if (!userbtn) {
    return;
  }
  const originalProfileLinks = userbtn.querySelectorAll('.profile');
  originalProfileLinks.forEach((link) => userbtn.removeChild(link));

  const frontEndLink = createLinkElement(
    'font-end',
    `${window.location.protocol}//${window.location.host}`,
    'icon-house-fill',
    '网站前台',
  );
  const zblogLink = createLinkElement('z-blog', 'https://www.zblogcn.com/', 'icon-zblog-square-fill', '官网');

  userbtn.insertBefore(zblogLink, userbtn.firstChild);
  userbtn.insertBefore(frontEndLink, userbtn.firstChild);
}

/** 插入返回顶部按钮 */
function insertBackToTopButton(): void {
  const toTop = document.createElement('div');
  toTop.className = 'toptop';
  const iconToTop = document.createElement('i');
  iconToTop.className = 'icon-arrow-up-short';
  toTop.appendChild(iconToTop);
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(toTop);
  toTop.classList.add('hidden');

  window.addEventListener(
    'scroll',
    () => {
      toTop.classList.toggle('hidden', window.scrollY <= 500);
    },
    { passive: true },
  );
}

export function runAdminTweaks(): void {
  beautifyTbUpdateInfo();
  moveThanksList();
  classifyMain2();
  labelIndexPage();
  removeIconsFromThemesAndPlugins();
  highlightMenuItem();
  updateUserModule();
  insertBackToTopButton();
}
