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

if (!defined('EXYONE_ADMINUI_PLUS_VERSION')) {
    define('EXYONE_ADMINUI_PLUS_VERSION', '1.3.0');
}

/* 作者署名常量：严格区分原作者与升级作者，供插件首页展示 */
if (!defined('EXYONE_ADMINUI_PLUS_NAME')) {
    define('EXYONE_ADMINUI_PLUS_NAME', 'AdminUI Plus');
}
if (!defined('EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL')) {
    define('EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL', '随然');
}
if (!defined('EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL_URL')) {
    define('EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL_URL', 'https://ranzt.com/');
}
if (!defined('EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE')) {
    define('EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE', 'exyone');
}
if (!defined('EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE_URL')) {
    define('EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE_URL', 'https://blog.exyon.ee/');
}

$exyone_adminui_plus_core_files = array(
    'paths.php',
    'assets.php',
    'hooks.php',
    'admin.php',
);

foreach ($exyone_adminui_plus_core_files as $exyone_adminui_plus_core_file) {
    require_once __DIR__ . '/core/' . $exyone_adminui_plus_core_file;
}

unset($exyone_adminui_plus_core_files, $exyone_adminui_plus_core_file);
