<?php
/**
 * AdminUI Plus 内核 —— 钩子注册
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）—— 原版即通过 Filter_Plugin_Admin_Header 注入资源
 * - 升级：exyone（https://blog.exyon.ee/）—— 本文件为升级新增的独立内核
 *
 * 只接管后台 head，用于输出构建产物。
 */

function exyone_adminui_plus_hooks_register()
{
    static $registered = false;
    if ($registered) {
        return;
    }
    $registered = true;

    Add_Filter_Plugin('Filter_Plugin_Admin_Header', 'exyone_adminui_plus_hooks_admin_header');
}

function exyone_adminui_plus_hooks_admin_header()
{
    exyone_adminui_plus_enqueue();
}
