//=============================================================================
// KSystem_Cursor_Hidden.js
//=============================================================================

var Imported = Imported || {};
Imported.KSystem_Cursor_Hidden = '1.0.0';


//=============================================================================
/*:
 * @plugindesc KSystem 碎片功能 —— 鼠标隐藏功能
 * @author Koumei
 *
 * @param mouse hide time
 * @desc 经过多少毫秒后，隐藏鼠标
 * @default 1000
 *
 * @param block mouse left click
 * @desc 隐藏后，鼠标左键不生效
 * @type boolean
 * @on 拦截
 * @off 不拦截
 * @default true
 *
 * @param block mouse right click
 * @desc 隐藏后，鼠标左键不生效
 * @type boolean
 * @on 拦截
 * @off 不拦截
 * @default true
 *
 * @help 
 *
 *  功能：
 *      [TouchInput]
 *      修改 : ouchInput.update 每次更新记录时常，超时隐藏光标
 *      修改 : ouchInput._onMouseMove 每次移动更新记录的时间，延长隐藏光标的时间
 *      修改 : ouchInput._onLeftButtonDown 隐藏了光标的时候，拦截输入
 *      修改 : ouchInput._onRightButtonDown 隐藏了光标的时候，拦截输入
 *      [Graphics]
 *      新增 : Graphics.setHiddenPointer 设置光标样式
 *
 * ============================================================================
 *  ■ 使用规约
 * ============================================================================
 *      转载注明作者。 
 *
 * ============================================================================
 * ## Links
 * ============================================================================
 *      作者主页：https://rpg.blue/home.php?mod=space&uid=279689
 *
 */


function KSystem_Cursor_Hidden() {
    this.initialize.apply(this, arguments);
}


//=============================================================================
// 功能 : 鼠标的光标在停留几秒后消失，直到再次移动鼠标后光标才出现
//=============================================================================

var Parameters = PluginManager.parameters('KSystem_Cursor_Hidden');
KSystem_Cursor_Hidden._param_mouse_hide_time = Number(Parameters["mouse hide time"]);
KSystem_Cursor_Hidden._param_block_mouse_left_click = Parameters["block mouse left click"] == "true";
KSystem_Cursor_Hidden._param_block_mouse_right_click = Parameters["block mouse right click"] == "true";

var Alias_KSystem_Temp_TouchInput_update = TouchInput.update
TouchInput.update = function() {
    Alias_KSystem_Temp_TouchInput_update.apply(this);
    this._last_hide_pointer_time = this._last_hide_pointer_time || Date.now();
    this._is_pointer_hidden = document.body.style.cursor == "none";
    var oldDate = this.date;
    if (!this._is_pointer_hidden && Date.now() - this._last_hide_pointer_time > KSystem_Cursor_Hidden._param_mouse_hide_time) {
        Graphics.setHiddenPointer(true);
    }
};

var Alias_KSystem_Temp_TouchInput__onMouseMove = TouchInput._onMouseMove;
TouchInput._onMouseMove = function(event) {
    Alias_KSystem_Temp_TouchInput__onMouseMove.apply(this, arguments);
    Graphics.setHiddenPointer(false);
    this._last_hide_pointer_time = Date.now();
};

Graphics.setHiddenPointer = function(value) {
    document.body.style.cursor = value ? 'none' : '';
};


var Alias_KSystem_Cursor_Hidden_TouchInput__onLeftButtonDown = TouchInput._onLeftButtonDown;
TouchInput._onLeftButtonDown = function(event) {
    var is_pointer_hidden = document.body.style.cursor == "none";
    if (KSystem_Cursor_Hidden._param_block_mouse_left_click && is_pointer_hidden) return;
    Alias_KSystem_Cursor_Hidden_TouchInput__onLeftButtonDown.apply(this, arguments);
};


var Alias_KSystem_Cursor_Hidden_TouchInput__onRightButtonDown = TouchInput._onRightButtonDown;
TouchInput._onRightButtonDown = function(event) {
    var is_pointer_hidden = document.body.style.cursor == "none";
    if (KSystem_Cursor_Hidden._param_block_mouse_right_click && is_pointer_hidden) return;
    Alias_KSystem_Cursor_Hidden_TouchInput__onRightButtonDown.apply(this, arguments);
};