<?php
/**
 * AdminUI Plus —— 插件后台首页
 *
 * 作者归属：
 * - 原版：AdminUI 2.1 © 随然（https://ranzt.com/）—— 页面骨架沿用原版 main.php 的
 *   divMain / divHeader / SubMenu / divMain2 结构
 * - 升级：exyone（https://blog.exyon.ee/）—— 信息展示扩展与安全输出
 *
 * 样式由复刻的原版 adminui.css 提供，页面只使用原版 CSS 中已存在的类名。
 */

require_once dirname(__FILE__) . '/../../../../zb_system/function/c_system_base.php';
require_once dirname(__FILE__) . '/../../../../zb_system/function/c_system_admin.php';

$action = 'root';
$zbp->Load();

if (!function_exists('exyone_adminui_plus_admin_header')) {
    $zbp->ShowError(48);
    die();
}

exyone_adminui_plus_admin_header(defined('EXYONE_ADMINUI_PLUS_NAME') ? EXYONE_ADMINUI_PLUS_NAME : 'AdminUI Plus');

$adminui_version = defined('EXYONE_ADMINUI_PLUS_VERSION') ? EXYONE_ADMINUI_PLUS_VERSION : '1.2.0';
$adminui_original_author = defined('EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL') ? EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL : '随然';
$adminui_original_url = defined('EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL_URL') ? EXYONE_ADMINUI_PLUS_AUTHOR_ORIGINAL_URL : 'https://ranzt.com/';
$adminui_upgrade_author = defined('EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE') ? EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE : 'exyone';
$adminui_upgrade_url = defined('EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE_URL') ? EXYONE_ADMINUI_PLUS_AUTHOR_UPGRADE_URL : 'https://blog.exyon.ee/';
$adminui_log_url = 'https://ranzt.com/zblog-chajian/AdminUI.html#log';

$adminui_info = array(
    array('name' => '插件版本', 'value' => $adminui_version),
    array('name' => '原版作者', 'value' => $adminui_original_author . '（AdminUI 2.1，样式与交互来源）', 'url' => $adminui_original_url),
    array('name' => '升级作者', 'value' => $adminui_upgrade_author . '（工程重构、TypeScript 重写与缺陷修复）', 'url' => $adminui_upgrade_url),
    array('name' => '样式来源', 'value' => 'AdminUI 2.1 custom.css 无损拆分 + 令牌化，计算值与原版一致'),
    array('name' => '前端技术', 'value' => 'TypeScript + 原版 CSS（无 Vue / 无 Tailwind）'),
    array('name' => '运行时资源', 'value' => 'dist/exyone-adminui-plus.css + dist/exyone-adminui-plus.js'),
    array('name' => '1.3.0 合并', 'value' => '内置 AdminFixedBar 1.0.0 固定栏；移动端侧栏修复 JS 默认启用；分页选中标签尺寸统一'),
    array('name' => '外部依赖', 'value' => '0（无 CDN、无字体）'),
);
?>
<div id="divMain">
  <div class="divHeader">AdminUI Plus</div>
  <div class="SubMenu">
  </div>
  <div id="divMain2">
    <p>AdminUI Plus 样式完全复刻自原版 <a href="<?php echo htmlspecialchars($adminui_log_url, ENT_QUOTES, 'UTF-8'); ?>" target="_blank" rel="noopener">AdminUI 2.1</a>（原作者：<?php echo htmlspecialchars($adminui_original_author, ENT_QUOTES, 'UTF-8'); ?>），由 <?php echo htmlspecialchars($adminui_upgrade_author, ENT_QUOTES, 'UTF-8'); ?> 完成工程化升级与缺陷修复。更新日志见 <a href="<?php echo htmlspecialchars($adminui_log_url, ENT_QUOTES, 'UTF-8'); ?>" target="_blank" rel="noopener">原插件主页</a>。</p>
    <form>
      <table class="tableFull tableBorder">
        <tr>
          <th>项目</th>
          <th>内容</th>
        </tr>
        <?php foreach ($adminui_info as $adminui_row) { ?>
        <tr>
          <td class="td20"><?php echo htmlspecialchars($adminui_row['name'], ENT_QUOTES, 'UTF-8'); ?></td>
          <td><?php echo htmlspecialchars($adminui_row['value'], ENT_QUOTES, 'UTF-8'); ?><?php if (!empty($adminui_row['url'])) { ?>　<a href="<?php echo htmlspecialchars($adminui_row['url'], ENT_QUOTES, 'UTF-8'); ?>" target="_blank" rel="noopener">主页</a><?php } ?></td>
        </tr>
        <?php } ?>
      </table>
    </form>
  </div>
</div>

<?php
exyone_adminui_plus_admin_footer();
