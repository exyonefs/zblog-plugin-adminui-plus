<?php
/**
 * AdminUI Plus 内核 —— 路径与 URL 解析
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）—— 本文件为升级新增的安全内核
 */

/**
 * 插件在 zb_users 下的相对目录（带尾斜杠风格：不带首尾斜杠）
 */
function exyone_adminui_plus_path_plugin_rel()
{
    return 'zb_users/plugin/exyone_adminui_plus/';
}

/**
 * 插件内文件的磁盘绝对路径
 */
function exyone_adminui_plus_path($path = '')
{
    global $zbp;
    return rtrim($zbp->path, '/\\') . '/' . exyone_adminui_plus_path_plugin_rel() . ltrim(str_replace('\\', '/', $path), '/');
}

/**
 * 插件内文件的站点 URL
 */
function exyone_adminui_plus_url($path = '')
{
    global $zbp;
    return rtrim($zbp->host, '/') . '/' . exyone_adminui_plus_path_plugin_rel() . ltrim(str_replace('\\', '/', $path), '/');
}

/**
 * dist 构建产物 URL
 */
function exyone_adminui_plus_dist_url($file = '')
{
    return exyone_adminui_plus_url('dist/' . ltrim($file, '/'));
}
