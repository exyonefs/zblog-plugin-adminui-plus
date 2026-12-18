/**
 * AdminUI Plus —— 后台固定栏（合并自 AdminFixedBar 1.0.0）
 *
 * 来源：AdminFixedBar © exyone（https://blog.exyon.ee/）
 * 原理：官方后台的 .header 随文档滚动滑出屏幕，.left 为 absolute 定位。
 * 通过 JS 实测顶栏高度与侧栏宽度，写入 CSS 变量并给 <html> 加状态类，
 * 由 src/styles/fixed-bar.css 把两者钉在视口内，同时给 .main 补偿占位。
 *
 * 合并后的行为调整：
 * - 移动端（≤992px）只固定顶栏，不再固定侧栏；侧栏抽屉交由
 *   mobile-nav.ts（AdminUI Plus 的移动端侧栏修复）接管，避免两者互相覆盖。
 * - 保留原全局守卫 __EXYONE_ADMINFIXEDBAR__，避免与旧版独立插件重复执行。
 */

const MOBILE_QUERY = '(max-width: 992px)';

function applyFixed(query: MediaQueryList): void {
  const header = document.querySelector<HTMLElement>('.header');
  const left = document.querySelector<HTMLElement>('.left');
  if (!header) {
    return;
  }

  const root = document.documentElement;
  const headerHeight = header.offsetHeight;
  const headerGap = parseFloat(getComputedStyle(header).marginBottom) || 0;
  // 移动端侧栏默认隐藏且由抽屉菜单接管，不能按测量结果固定，否则会与抽屉错位
  const leftVisible = !query.matches && !!left && getComputedStyle(left).display !== 'none';
  const leftWidth = leftVisible ? Math.round(left.getBoundingClientRect().width) : 0;

  root.style.setProperty('--afb-header-h', `${headerHeight}px`);
  root.style.setProperty('--afb-gap', `${headerGap}px`);
  root.style.setProperty('--afb-left-w', `${leftWidth}px`);
  root.classList.add('afb-active');
  root.classList.toggle('afb-left-fixed', leftVisible);
}

export function runFixedBar(): void {
  if (window.__EXYONE_ADMINFIXEDBAR__) {
    return;
  }
  window.__EXYONE_ADMINFIXEDBAR__ = true;

  const query = window.matchMedia(MOBILE_QUERY);
  const sync = (): void => applyFixed(query);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync, { once: true });
  } else {
    sync();
  }

  // 窗口尺寸、资源加载、字体就绪与断点切换都可能改变顶栏/侧栏尺寸，逐一重新测量
  window.addEventListener('resize', sync);
  window.addEventListener('load', sync);
  query.addEventListener('change', sync);
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(sync);
  }
}
