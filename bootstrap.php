<?php
/**
 * AdminUI Plus —— 内核引导
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）
 * - 升级：exyone（https://blog.exyon.ee/）
 *
 * 职责：定义插件常量并加载 core/ 内核；界面资源由 Filter_Plugin_Admin_Header 注入。
 */

if (!defined('ADMINUI_PLUS_VERSION')) {
    define('ADMINUI_PLUS_VERSION', '1.2.0');
}

/* 作者署名常量：严格区分原作者与升级作者，供插件首页展示 */
if (!defined('ADMINUI_PLUS_NAME')) {
    define('ADMINUI_PLUS_NAME', 'AdminUI Plus');
}
if (!defined('ADMINUI_PLUS_AUTHOR_ORIGINAL')) {
    define('ADMINUI_PLUS_AUTHOR_ORIGINAL', '随然');
}
if (!defined('ADMINUI_PLUS_AUTHOR_ORIGINAL_URL')) {
    define('ADMINUI_PLUS_AUTHOR_ORIGINAL_URL', 'https://ranzt.com/');
}
if (!defined('ADMINUI_PLUS_AUTHOR_UPGRADE')) {
    define('ADMINUI_PLUS_AUTHOR_UPGRADE', 'exyone');
}
if (!defined('ADMINUI_PLUS_AUTHOR_UPGRADE_URL')) {
    define('ADMINUI_PLUS_AUTHOR_UPGRADE_URL', 'https://blog.exyon.ee/');
}

$adminui_plus_core_files = array(
    'paths.php',
    'assets.php',
    'hooks.php',
    'admin.php',
);

foreach ($adminui_plus_core_files as $adminui_plus_core_file) {
    require_once __DIR__ . '/core/' . $adminui_plus_core_file;
}

unset($adminui_plus_core_files, $adminui_plus_core_file);
