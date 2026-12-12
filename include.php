<?php
/**
 * AdminUI Plus —— 插件注册入口
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）—— 本插件全部样式与交互逻辑的来源
 * - 升级：exyone（https://blog.exyon.ee/）—— 安全内核、前端工程化与缺陷修复
 */

RegisterPlugin('exyone_adminui_plus', 'ActivePlugin_exyone_adminui_plus');

require_once __DIR__ . '/bootstrap.php';

/**
 * 激活插件：注册后台 head 注入钩子
 */
function ActivePlugin_exyone_adminui_plus()
{
    exyone_adminui_plus_hooks_register();
}

function InstallPlugin_exyone_adminui_plus()
{
    /* 纯界面插件：不写配置、不建数据表，安装无需操作 */
}

function UninstallPlugin_exyone_adminui_plus()
{
    /* 不产生数据库残留，卸载无需清理 */
}

function UpdatePlugin_exyone_adminui_plus()
{
    /* 升级无需数据迁移 */
}
