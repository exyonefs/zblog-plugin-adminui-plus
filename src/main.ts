/**
 * AdminUI Plus —— 前端入口
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）—— 样式与交互逻辑来源
 * - 升级：exyone（https://blog.exyon.ee/）—— TypeScript 重写与工程化
 *
 * 样式：复刻的原版 CSS（经令牌化无损拆分，见 src/styles/）。
 * 交互：原版 custom.js / nav.js 的 TypeScript 重写，行为一致并修复原版缺陷。
 */

import { runAdminTweaks } from './lib/admin-tweaks';
import { runMobileNav } from './lib/mobile-nav';
import { runFixedBar } from './lib/fixed-bar';
import './styles/index.css';

function boot(): void {
  if (window.__EXYONE_ADMINUI_PLUS__) {
    return;
  }
  window.__EXYONE_ADMINUI_PLUS__ = true;

  // 必须在 DOM 加载完成后执行，否则部分动态节点尚未渲染、无法查找到
  runAdminTweaks();
  runMobileNav();
  // 先由移动端导航完成侧栏显隐，再测量固定栏尺寸，避免移动端误固定抽屉侧栏
  runFixedBar();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
