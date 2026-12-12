<?php
/**
 * AdminUI Plus 内核 —— 资源注入
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）—— 注入思路来自原版 include.php 的
 *   Filter_Plugin_Admin_Header 输出（viewport + CSS + JS）
 * - 升级：exyone（https://blog.exyon.ee/）—— 文件修改时间缓存版本号、HTML 属性转义
 *
 * 运行时只依赖 dist 下的一 CSS 一 JS，不带任何外部 CDN。
 */

/**
 * 资源版本号：优先取文件修改时间（改文件即失效缓存），缺省回退插件版本
 */
function exyone_adminui_plus_asset_version($file)
{
    $absolute = exyone_adminui_plus_path('dist/' . ltrim($file, '/'));
    if (is_file($absolute)) {
        $modified = @filemtime($absolute);
        if ($modified) {
            return (string) $modified;
        }
    }

    return defined('EXYONE_ADMINUI_PLUS_VERSION') ? EXYONE_ADMINUI_PLUS_VERSION : '1.2.0';
}

/**
 * dist 产物是否齐备（缺失时不注入，避免后台裸加载 404）
 */
function exyone_adminui_plus_assets_ready()
{
    return is_file(exyone_adminui_plus_path('dist/exyone-adminui-plus.css'))
        && is_file(exyone_adminui_plus_path('dist/exyone-adminui-plus.js'));
}

/**
 * 向后台 <head> 注入样式与脚本（每次请求只执行一次）
 */
function exyone_adminui_plus_enqueue()
{
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;

    if (!exyone_adminui_plus_assets_ready()) {
        return;
    }

    $css = exyone_adminui_plus_dist_url('exyone-adminui-plus.css') . '?v=' . exyone_adminui_plus_asset_version('exyone-adminui-plus.css');
    $js = exyone_adminui_plus_dist_url('exyone-adminui-plus.js') . '?v=' . exyone_adminui_plus_asset_version('exyone-adminui-plus.js');

    // viewport 与原版 AdminUI 完全一致；theme-color 取原版工作台底色
    echo '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">' . "\r\n";
    echo '<meta name="theme-color" content="#f1f2f4">' . "\r\n";
    echo '<link rel="stylesheet" id="exyone-adminui-plus-css" href="' . htmlspecialchars($css, ENT_QUOTES, 'UTF-8') . '">' . "\r\n";
    echo '<script defer id="exyone-adminui-plus-js" src="' . htmlspecialchars($js, ENT_QUOTES, 'UTF-8') . '"></script>' . "\r\n";
}
