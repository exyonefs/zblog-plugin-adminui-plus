<?php
/**
 * AdminUI Plus 内核 —— 后台页面壳
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）—— 原版 main.php 直接 require 官方 admin_header/footer
 * - 升级：exyone（https://blog.exyon.ee/）—— 统一权限校验、作用域变量补齐与路径探测
 *
 * 插件后台页统一走这里进入官方模板，避免各页面重复散落校验代码。
 */

/**
 * 后台页权限校验：无权限或未启用插件时终止请求
 */
function exyone_adminui_plus_admin_check()
{
    global $zbp;
    if (!$zbp->CheckRights('root')) {
        $zbp->ShowError(6);
        die();
    }
    if (!$zbp->CheckPlugin('exyone_adminui_plus')) {
        $zbp->ShowError(48);
        die();
    }
}

/**
 * 探测官方后台模板目录（兼容历史版本目录名差异）
 */
function exyone_adminui_plus_admin_path()
{
    global $zbp, $blogpath;
    if (isset($blogpath) && $blogpath !== '') {
        $base = rtrim($blogpath, '/\\');
        if (is_dir($base . '/zb_system/admin')) {
            return $base . '/zb_system/admin/';
        }
        if (is_dir($base . '/admin')) {
            return $base . '/admin/';
        }
    }

    return rtrim($zbp->path, '/\\') . '/zb_system/admin/';
}

/**
 * admin_header.php 依赖若干全局变量，进入模板作用域前补齐缺失项
 */
function exyone_adminui_plus_admin_prepare_scope($title)
{
    global $zbp, $bloghost, $blogname, $blogsubname, $blogtitle, $blogversion;
    global $lang, $option, $action;

    if (!isset($bloghost) || $bloghost === '') {
        $bloghost = rtrim($zbp->host, '/') . '/';
    }
    if (!isset($blogname) || $blogname === '') {
        $blogname = $zbp->name;
    }
    if (!isset($blogsubname) || $blogsubname === '') {
        $blogsubname = isset($zbp->subname) ? $zbp->subname : '';
    }
    if (!isset($blogversion) || $blogversion === '') {
        $blogversion = defined('ZC_VERSION_DISPLAY') ? ZC_VERSION_DISPLAY : '';
    }
    if (!isset($lang) || !is_array($lang) || empty($lang)) {
        $lang = isset($zbp->lang) && is_array($zbp->lang) ? $zbp->lang : array();
    }
    if (!isset($lang['lang_bcp47']) || $lang['lang_bcp47'] === '') {
        $lang['lang_bcp47'] = 'zh-CN';
    }
    if (!isset($lang['msg']) || !is_array($lang['msg'])) {
        $lang['msg'] = array();
    }
    if (!isset($lang['msg']['error_load_js']) || $lang['msg']['error_load_js'] === '') {
        $lang['msg']['error_load_js'] = '后台脚本加载失败，是否查看帮助？';
    }
    if (!isset($lang['offical_urls']) || !is_array($lang['offical_urls'])) {
        $lang['offical_urls'] = array();
    }
    if (!isset($lang['offical_urls']['more_help']) || $lang['offical_urls']['more_help'] === '') {
        $lang['offical_urls']['more_help'] = 'https://www.zblogcn.com/';
    }
    if (!isset($option) || !is_array($option)) {
        $option = isset($zbp->option) && is_array($zbp->option) ? $zbp->option : array();
    }
    if (!isset($action) || $action === '') {
        $action = 'root';
    }

    $blogtitle = $title;
    $GLOBALS['blogtitle'] = $title;
}

/**
 * 输出官方后台 header 与 top（进入 #divMain 页面主体之前）
 */
function exyone_adminui_plus_admin_header($title)
{
    global $zbp, $blogpath, $bloghost, $blogname, $blogsubname, $blogtitle;
    global $blogtheme, $blogstyle, $blogversion, $lang, $option, $action, $cookiespath;

    exyone_adminui_plus_admin_check();
    exyone_adminui_plus_admin_prepare_scope($title);

    $admin_path = exyone_adminui_plus_admin_path();
    require $admin_path . 'admin_header.php';
    require $admin_path . 'admin_top.php';
}

/**
 * 输出官方后台 footer 并结束计时
 */
function exyone_adminui_plus_admin_footer()
{
    global $zbp, $blogpath, $bloghost, $blogname, $blogsubname, $blogtitle;
    global $blogtheme, $blogstyle, $blogversion, $lang, $option, $action, $cookiespath;

    $admin_path = exyone_adminui_plus_admin_path();
    require $admin_path . 'admin_footer.php';
    RunTime();
}
