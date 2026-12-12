/**
 * AdminUI Plus —— 安装目录打包脚本（npm run release）
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）
 *
 * 产出 release/exyone_adminui_plus/：可直接放入 zb_users/plugin/ 的完整插件目录。
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, 'release', 'exyone_adminui_plus');

const files = ['main.php', 'include.php', 'bootstrap.php', 'plugin.xml', 'README.md', 'logo.png'];
const directories = ['core', 'ui', 'dist'];

const missing = files.filter((file) => !existsSync(join(root, file)));
const missingDirs = directories.filter((dir) => !existsSync(join(root, dir)));

if (missing.length || missingDirs.length) {
  console.error('缺少必要文件：', [...missing, ...missingDirs].join(', '));
  process.exit(1);
}

if (!existsSync(join(root, 'dist', 'exyone-adminui-plus.js')) || !existsSync(join(root, 'dist', 'exyone-adminui-plus.css'))) {
  console.error('dist 产物不完整，请先运行 npm run build');
  process.exit(1);
}

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

for (const file of files) {
  cpSync(join(root, file), join(target, file));
}

for (const dir of directories) {
  cpSync(join(root, dir), join(target, dir), { recursive: true });
}

const packageVersion = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
const pluginXml = readFileSync(join(root, 'plugin.xml'), 'utf8');
const pluginVersion = (pluginXml.match(/<version>([^<]+)<\/version>/) || [null, '未知'])[1];

const size = (file) => `${(statSync(join(target, file)).size / 1024).toFixed(1)} KB`;

console.log('安装目录已生成：release/exyone_adminui_plus');
console.log(`  版本：${packageVersion}（plugin.xml: ${pluginVersion}）`);
console.log(`  CSS ：${size('dist/exyone-adminui-plus.css')}`);
console.log(`  JS  ：${size('dist/exyone-adminui-plus.js')}`);
