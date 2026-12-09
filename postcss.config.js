/**
 * AdminUI Plus —— PostCSS 配置
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）
 *
 * 写现代 CSS（自定义属性、嵌套等），按 .browserslistrc 编译兼容并自动补前缀。
 * 关键：只在构建期转译，不重写选择器，覆写官方后台 DOM 的规则原样保留。
 */
export default {
  plugins: {
    'postcss-preset-env': {
      stage: 2,
      autoprefixer: {
        flexbox: 'no-2009',
      },
    },
  },
};
