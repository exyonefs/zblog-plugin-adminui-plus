/**
 * AdminUI Plus —— 移动端导航（原 nav.js）
 *
 * 作者归属：
 * - 原版逻辑：AdminUI 2.1 nav.js © 随然（https://ranzt.com/）
 * - TypeScript 重写与缺陷修复：exyone（https://blog.exyon.ee/）
 *
 * 交互行为与原版保持一致，修复的原版逻辑缺陷：
 * 1. 只在页面加载瞬间判断一次窗口宽度：桌面打开后台后旋转/缩放到移动端，
 *    菜单按钮永远不会出现；反之移动端残留遮罩与锁定滚动 → matchMedia 变更监听，
 *    进入移动端幂等初始化、离开时完整清理；
 * 2. 重复执行会重复注入图标按钮 → 初始化幂等；
 * 3. DOM 判空防护（原版缺失节点时抛错中断）。
 *
 * 交互行为（点击开合、遮罩关闭、装饰图标）与原版保持一致。
 */

const MOBILE_QUERY = '(max-width: 992px)';

/** 初始化移动端导航，返回清理函数（离开移动端视口时调用） */
function initMobileNav(): () => void {
  const body = document.body;
  const header = document.querySelector('.header');
  const aside = document.querySelector('.left');
  const menuElement = document.querySelector<HTMLElement>('.menu');
  const userElement = document.querySelector<HTMLElement>('.user');
  if (!body || !header || !aside || !menuElement || !userElement) {
    return () => {};
  }

  // 遮罩层
  const overlay = document.createElement('div');
  overlay.classList.add('overlay');
  body.appendChild(overlay);

  // 动态创建icon按钮
  const createIconButton = (className: string, iconName: string, parent: Element): HTMLElement => {
    const iconDiv = document.createElement('div');
    iconDiv.classList.add(className);
    iconDiv.innerHTML = `<i class="${iconName}"></i>`;
    parent.appendChild(iconDiv);
    return iconDiv;
  };

  // user修饰图标
  const createDecorationSpan = (): HTMLSpanElement => {
    const span = document.createElement('span');
    span.classList.add('decoration');
    span.innerHTML = `<i class="icon-person-circle"></i>`;
    return span;
  };

  const toggleClassAction = (element: Element, className: string, removeFn: () => void, addFn: () => void): void => {
    if (element.classList.contains(className)) {
      removeFn();
    } else {
      addFn();
    }
  };

  // 打开侧边栏菜单
  const openSidebarMenu = (): void => {
    body.classList.add('menu-open');
    aside.classList.add('active');
    overlay.classList.add('active');
  };

  // 关闭侧边栏菜单
  const closeSidebarMenu = (): void => {
    body.classList.remove('menu-open');
    aside.classList.remove('active');
    overlay.classList.remove('active');
  };

  // 打开顶部菜单
  const openTopMenu = (): void => {
    menuElement.style.display = 'block';
    userElement.style.display = 'block';
    body.classList.add('quick-menu-open');
    overlay.classList.add('active');
    userElement.appendChild(createDecorationSpan());
  };

  // 关闭顶部菜单
  const closeTopMenu = (): void => {
    menuElement.style.display = '';
    userElement.style.display = '';
    body.classList.remove('quick-menu-open');
    overlay.classList.remove('active');
    userElement.querySelector('.decoration')?.remove();
  };

  const toggleSidebarMenu = (): void => {
    if (body.classList.contains('quick-menu-open')) {
      closeTopMenu();
      openSidebarMenu();
    } else {
      toggleClassAction(body, 'menu-open', closeSidebarMenu, openSidebarMenu);
    }
  };

  const toggleTopMenu = (): void => {
    if (body.classList.contains('menu-open')) {
      closeSidebarMenu();
      openTopMenu();
    } else {
      toggleClassAction(body, 'quick-menu-open', closeTopMenu, openTopMenu);
    }
  };

  // 当点击遮罩层时关闭所有菜单
  const closeAllMenus = (): void => {
    closeSidebarMenu();
    closeTopMenu();
  };

  // 动态创建menu-icon和quick-menu-icon按钮
  const menuIcon = createIconButton('menu-icon', 'icon-grid', header);
  const quickMenuIcon = createIconButton('quick-menu-icon', 'icon-gear', header);

  const onMenuIconClick = (): void => toggleSidebarMenu();
  const onQuickMenuIconClick = (): void => toggleTopMenu();
  const onOverlayClick = (): void => closeAllMenus();

  menuIcon.addEventListener('click', onMenuIconClick);
  quickMenuIcon.addEventListener('click', onQuickMenuIconClick);
  overlay.addEventListener('click', onOverlayClick);

  // 离开移动端视口时：关闭菜单并移除注入的节点与监听，避免残留遮罩/锁定滚动
  return () => {
    closeAllMenus();
    menuIcon.removeEventListener('click', onMenuIconClick);
    quickMenuIcon.removeEventListener('click', onQuickMenuIconClick);
    overlay.removeEventListener('click', onOverlayClick);
    menuIcon.remove();
    quickMenuIcon.remove();
    overlay.remove();
  };
}

export function runMobileNav(): void {
  const query = window.matchMedia(MOBILE_QUERY);
  let teardown: (() => void) | null = null;

  const sync = (): void => {
    if (query.matches) {
      // 幂等：避免重复注入图标
      if (!teardown) {
        teardown = initMobileNav();
      }
    } else if (teardown) {
      teardown();
      teardown = null;
    }
  };

  sync();
  query.addEventListener('change', sync);
}
