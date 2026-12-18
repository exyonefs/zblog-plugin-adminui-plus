/**
 * AdminUI Plus —— 全局类型补充
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）
 */

declare global {
  interface Window {
    /** 防止脚本重复初始化（多次注入时） */
    __EXYONE_ADMINUI_PLUS__?: boolean;
    /** 防止合并进来的固定栏逻辑与旧版 AdminFixedBar 重复执行 */
    __EXYONE_ADMINFIXEDBAR__?: boolean;
  }
}

export {};
