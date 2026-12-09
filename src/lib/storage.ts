/**
 * AdminUI Plus —— localStorage 安全封装
 *
 * 作者归属：
 * - 原版逻辑：AdminUI 2.1 custom.js © 随然（https://ranzt.com/）
 * - 安全封装：exyone（https://blog.exyon.ee/）
 *
 * 修复原版缺陷：隐私模式 / 浏览器禁用存储时，原版直接访问会抛异常
 * 并中断其后的全部逻辑，这里静默降级为无记忆模式。
 */

export function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* 存储不可用时忽略，仅失去菜单记忆 */
  }
}
