/**
 * AdminUI Plus —— dist 产物完整性校验（node build/check-dist.mjs）
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）
 */
import { readFileSync } from 'node:fs';

const css = readFileSync('dist/exyone-adminui-plus.css', 'utf8');
const js = readFileSync('dist/exyone-adminui-plus.js', 'utf8');

const checks = {
  '令牌定义': /--aui-accent:\s*#3d69aa/.test(css),
  'accent 引用': css.includes('var(--aui-accent)'),
  'logo 内联': css.includes('url("data:image/svg+xml'),
  '移动端断点': /max-width:\s*992px/.test(css),
  'backdrop-filter 前缀': css.includes('-webkit-backdrop-filter'),
  'JS: matchMedia(桌面转移动修复)': js.includes('matchMedia'),
  'JS: 安全存储': js.includes('localStorage') && js.includes('catch'),
  'JS: 事件委托': js.includes('closest'),
};

let fail = 0;
for (const [k, v] of Object.entries(checks)) {
  console.log(k, v ? '✓' : '✗');
  if (!v) fail++;
}
process.exit(fail ? 1 : 0);
