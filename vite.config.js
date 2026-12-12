/**
 * AdminUI Plus —— Vite 构建配置
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）
 *
 * 构建目标：一次产出两个稳定文件
 *   dist/exyone-adminui-plus.js    （原生 JS，IIFE，无外部依赖）
 *   dist/exyone-adminui-plus.css   （原版 AdminUI 2.1 样式，logo.svg 按需内联）
 */
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 128 * 1024,
    target: 'es2018',
    minify: 'esbuild',
    reportCompressedSize: false,
    rollupOptions: {
      input: fileURLToPath(new URL('./src/main.ts', import.meta.url)),
      output: {
        format: 'iife',
        entryFileNames: 'exyone-adminui-plus.js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || '';
          if (name.endsWith('.css')) {
            return 'exyone-adminui-plus.css';
          }
          return 'assets/[name][extname]';
        },
      },
    },
  },
  // 本地预览会反复重载 dist 产物，禁用缓存避免拿到旧样式
  server: {
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  },
});
