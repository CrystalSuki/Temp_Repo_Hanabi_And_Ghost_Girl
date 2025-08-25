//=============================================================================
// Siabo_ValueWindow.js                                           
//=============================================================================

/*:
 * @target MV MZ
 * @author 似阿波
 * @plugindesc v1.0.2 游戏中展示变量窗口
 * @url https://space.bilibili.com/2016983
 * 
 * @help
 * 
 * 功能介绍:
 * 1. 支持配置多个变量窗口;
 * 2. 支持自定义变量窗口文本、图标、背景;
 * 3. 支持插件命令显示和隐藏变量窗口;
 * 4. 支持多种游戏场景显示变量窗口;
 * 5. 支持展示变量数字动画;
 * 6. 支持展示两个变量;
 * 7. 支持自定义脚本展示角色属性;
 *
 * 场景类名：
 * 窗口展示场景参数配置代码，支持自定义场景
 * - 地图 Scene_Map
 * - 战斗 Scene_Battle     
 * - 商店 Scene_Shop       
 * - 菜单 Scene_Menu       
 * - 道具 Scene_Item       
 * - 技能 Scene_Skill
 * - 装备 Scene_Equip
 * - 状态 Scene_Status
 * - 设置 Scene_Options
 * - 存档 Scene_Save
 * - 读档 Scene_Load
 * 
 * MV插件命令:
 * - showValueWindow 窗口名    # 显示指定名字的变量窗口
 * - hideValueWindow 窗口名    # 隐藏指定名字的变量窗口
 * - showAllValueWindow       # 显示所有变量窗口
 * - hideAllValueWindow       # 隐藏所有变量窗口
 * 
 * 作者声明：
 * 1. 本插件可在非商业和商业游戏中使用;
 * 2. 本插件仅供最终用户使用，不得二次销售或以其他方式进行再分发;
 * 3. 代码可根据最终用户的需要进行修改;
 * 4. 作者对插件使用过程中的合法性和稳定性不承担责任;
 * 5. 作者将为付费用户提供售后支持，包括问题解答和错误修复。
 * 
 * ============================================================================
 * 更新日志 o(>ω<)o
 * ============================================================================
 * 
 * v1.0.2 - 修复了修改变量为0后无法播放数字动画的Bug
 * 
 * v1.0.1 - 修复了关闭数字动画无法更新变量的Bug
 *        - MZ变量的字体现在默认改为系统数字字体
 * 
 * v1.0.0 - 基础功能完成
 * 
 * @-----------------------------------------------------
 * @ [插件命令]
 * @-----------------------------------------------------
 * 
 * @command showValueWindow
 * @text 显示窗口
 * @desc 显示窗口
 * 
 *     @arg name
 *     @text 窗口名
 *     @type string
 *     @desc 指定要显示的窗口名字
 * 
 * @command hideValueWindow
 * @text 隐藏窗口
 * @desc 隐藏窗口
 * 
 *     @arg name
 *     @text 窗口名
 *     @type string
 *     @desc 指定要隐藏的窗口名字，名字在插件参数中配置
 * 
 * @command showAllValueWindow
 * @text 显示所有窗口
 * @desc 显示所有窗口
 * 
 * @command hideAllValueWindow
 * @text 隐藏所有窗口
 * @desc 隐藏所有窗口
 * 
 * @-----------------------------------------------------
 * @ [插件参数]
 * @-----------------------------------------------------
 * 
 * @param valueWindows
 * @text 变量窗口配置
 * @type struct<valueWindows>[]
 * 
 */

/*~struct~valueWindows:
 *
 * @param name
 * @text 窗口名字
 * @desc 用于辨识配置列表的窗口名字
 * @type string 
 * @default 变量窗口
 * 
 * @param valueId
 * @text 绑定变量
 * @desc 该窗口将会显示绑定的变量值
 * @type variable
 * 
 * @param valueParam
 * @text 绑定属性
 * @desc 该窗口将会显示绑定的属性，设置后绑定变量将不生效。选项是预设的，可以切换到“文本”自由编辑脚本
 * @type select
 * @option 0:角色Hp @value $gameActors.actor(1).hp
 * @option 1:角色最大Hp @value $gameActors.actor(1).mhp
 * @option 2:角色Mp @value @value $gameActors.actor(1).mp
 * @option 3:角色最大Mp @value @value $gameActors.actor(1).mmp
 * 
 * @param isShow
 * @text 是否默认显示
 * @desc 默认开启，关闭后需要使用插件命令显示窗口
 * @type boolean
 * @default true 
 * @on 开启
 * @off 关闭
 * 
 * @param showScene
 * @text 展示场景
 * @desc 窗口展示的场景，默认仅在地图展示，不同场景英文名请看插件介绍
 * @type string[]
 * @default ["Scene_Map"]
 * 
 * @param windowX
 * @text 窗口 X 位置
 * @desc 窗口在屏幕中的 X 位置，默认为 0，位置在屏幕左上角
 * @type number
 * @default 0
 * 
 * @param windowY
 * @text 窗口 Y 位置
 * @desc 窗口在屏幕中的 Y 位置，默认为 0，位置在屏幕左上角
 * @type number
 * @default 0
 * 
 * @param windowW
 * @text 窗口宽度
 * @desc 窗口宽度，默认为 192
 * @type number
 * @default 192
 * 
 * @param windowH
 * @text 窗口高度
 * @desc 窗口高度，默认为 60
 * @type number
 * @default 60
 * 
 * @param wlabel
 * @text 窗口文本
 * @desc 这里不用配置
 *
 *      @param label
 *      @text 文本
 *      @desc 显示在窗口左侧的文本，不填则不出现
 *      @type string
 *      @parent wlabel
 *      
 *      @param labelOffsetX
 *      @text 文本 X 偏移
 *      @desc 默认为 0，设置小于 0 往左偏，大于 0 往右偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wlabel
 *      
 *      @param labelOffsetY
 *      @text 文本 Y 偏移
 *      @desc 默认为 0，设置小于 0 往上偏，大于 0 往下偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wlabel
 *
 *      @param labelTextColor
 *      @text 字体颜色
 *      @desc 默认系统的颜色 #ffffff，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type color
 *      @parent wlabel
 * 
 *      @param labelFontSize
 *      @text 字体大小
 *      @desc 默认系统字体大小，22 px
 *      @type number
 *      @parent wlabel
 * 
 *      @param labelOutlineColor
 *      @text 字体描边颜色
 *      @desc 默认 rgba(0, 0, 0, 0.6)，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type color
 *      @parent wlabel
 * 
 *      @param labelOutlineWidth
 *      @text 字体描边宽度
 *      @desc 默认使用系统的描边宽度 3，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type number
 *      @parent wlabel
 * 
 * @param wValue
 * @text 窗口变量
 * @desc 这里不用配置
 *      
 *      @param valueOffsetX
 *      @text 变量值 X 偏移
 *      @desc 默认为 0，设置小于 0 往左偏，大于 0 往右偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wValue
 *      
 *      @param valueOffsetY
 *      @text 变量值 Y 偏移
 *      @desc 默认为 0，设置小于 0 往上偏，大于 0 往下偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wValue
 * 
 *      @param valueAlign
 *      @text 变量值对齐 
 *      @desc 默认右对齐
 *      @type select
 *      @option 0:左对齐 @value left
 *      @option 1:居中对齐 @value center
 *      @option 2:右对齐 @value right
 *      @default right
 *      @parent wValue
 *      
 *      @param valueTextColor
 *      @text 字体颜色
 *      @desc 默认系统的颜色 #ffffff，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type color
 *      @parent wValue
 * 
 *      @param valueFontSize
 *      @text 字体大小
 *      @desc 默认系统字体大小，22 px
 *      @type number
 *      @parent wValue
 * 
 *      @param valueOutlineColor
 *      @text 字体描边颜色
 *      @desc 默认 rgba(0, 0, 0, 0.6)，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type color
 *      @parent wValue
 * 
 *      @param valueOutlineWidth
 *      @text 字体描边宽度
 *      @desc 默认使用系统的描边宽度 3，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type number
 *      @parent wValue
 * 
 *      @param valuePrefix
 *      @text 变量前缀符号
 *      @desc 在变量前面增加一个符号进行修饰，比如：/222
 *      @type select
 *      @option 0:斜杠 @value /
 *      @option 1:下划线 @value _
 *      @option 2:短破折号 @value -
 *      @option 3:波浪 @value ~
 *      @parent wValue
 *      
 *      @param valueSuffix
 *      @text 变量后缀符号
 *      @desc 在变量后面增加一个符号进行修饰，比如：222/
 *      @type select
 *      @option 0:斜杠 @value /
 *      @option 1:下划线 @value _
 *      @option 2:短破折号 @value -
 *      @option 3:波浪 @value ~
 *      @parent wValue
 * 
 *      @param useValueNumberAni
 *      @text 是否使用数字动画
 *      @desc 默认关闭
 *      @type boolean
 *      @default false 
 *      @on 开启
 *      @off 关闭
 *      @parent wValue
 * 
 * @param wValue2
 * @text 窗口变量2（默认关闭）
 * @desc 这里不用配置
 * 
 *      @param valueId2
 *      @text 绑定变量2
 *      @desc 用于要展示两个变量值的特殊场景，默认关闭
 *      @type variable
 *      @parent wValue2
 * 
 *      @param value2Param
 *      @text 绑定属性
 *      @desc 该窗口将会显示绑定的属性，设置后绑定变量将不生效。选项是预设的，可以切换到“文本”自由编辑脚本
 *      @type select
 *      @option 0:角色Hp @value $gameActors.actor(1).hp
 *      @option 1:角色最大Hp @value $gameActors.actor(1).mhp
 *      @option 2:角色Mp @value @value $gameActors.actor(1).mp
 *      @option 3:角色最大Mp @value @value $gameActors.actor(1).mmp
 *      @parent wValue2
 *      
 *      @param value2OffsetX
 *      @text 变量值 X 偏移
 *      @desc 默认为 0，设置小于 0 往左偏，大于 0 往右偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wValue2
 *      
 *      @param value2OffsetY
 *      @text 变量值 Y 偏移
 *      @desc 默认为 0，设置小于 0 往上偏，大于 0 往下偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wValue2
 * 
 *      @param value2Align
 *      @text 变量值对齐 
 *      @desc 默认右对齐
 *      @type select
 *      @option 0:左对齐 @value left
 *      @option 1:居中对齐 @value center
 *      @option 2:右对齐 @value right
 *      @default center
 *      @parent wValue2
 *      
 *      @param value2TextColor
 *      @text 字体颜色
 *      @desc 默认系统的颜色 #ffffff，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type color
 *      @parent wValue2
 * 
 *      @param value2FontSize
 *      @text 字体大小
 *      @desc 默认系统字体大小，22 px
 *      @type number
 *      @parent wValue2
 * 
 *      @param value2OutlineColor
 *      @text 字体描边颜色
 *      @desc 默认 rgba(0, 0, 0, 0.6)，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type color
 *      @parent wValue2
 * 
 *      @param value2OutlineWidth
 *      @text 字体描边宽度
 *      @desc 默认使用系统的描边宽度 3，支持多种颜色代码，需要切换到文本编辑，比如 rgba(255,255,255) 或 #FFFFFF
 *      @type number
 *      @parent wValue2
 * 
 *      @param value2Prefix
 *      @text 变量前缀符号
 *      @desc 在变量前面增加一个符号进行修饰，比如：/222
 *      @type select
 *      @option 0:斜杠 @value /
 *      @option 1:下划线 @value _
 *      @option 2:短破折号 @value -
 *      @option 3:波浪 @value ~
 *      @parent wValue2
 *      
 *      @param value2Suffix
 *      @text 变量后缀符号
 *      @desc 在变量后面增加一个符号进行修饰，比如：222/
 *      @type select
 *      @option 0:斜杠 @value /
 *      @option 1:下划线 @value _
 *      @option 2:短破折号 @value -
 *      @option 3:波浪 @value ~
 *      @parent wValue2
 * 
 *      @param autoSpacing
 *      @text 自动计算间距
 *      @desc 仅适用于两个变量的情况，变量2会根据变量1的对齐方式进行紧密排布，适用于制作 123/999 这样的数字展示
 *      @type boolean
 *      @default false 
 *      @on 开启
 *      @off 关闭
 *      @parent wValue2
 * 
 *      @param useValue2NumberAni
 *      @text 是否使用数字动画
 *      @desc 默认关闭
 *      @type boolean
 *      @default false 
 *      @on 开启
 *      @off 关闭
 *      @parent wValue2
 * 
 * @param wicon
 * @text 窗口图标
 * @desc 这里不用配置
 * 
 *      @param isShowIcon
 *      @text 是否显示图标
 *      @desc 开启后会显示图标
 *      @type boolean
 *      @default false 
 *      @on 开启
 *      @off 关闭
 *      @parent wicon
 *      
 *      @param iconIndex
 *      @text 选取图标序号
 *      @desc 系统图标的序号，MV 需要键盘输入
 *      @type icon
 *      @parent wicon
 * 
 *      @param useCustomIcon
 *      @text 是否使用自定义图标
 *      @desc 开启后会显示自定义图标，不展示系统图标
 *      @type boolean
 *      @default false 
 *      @on 开启
 *      @off 关闭
 *      @parent wicon
 *
 *      @param customIconDir
 *      @text 选取自定义图标
 *      @desc 
 *      @type file
 *      @dir img/
 *      @parent wicon
 * 
 *      @param iconOffsetX
 *      @text 图标 X 偏移
 *      @desc 默认为 0，设置小于 0 往左偏，大于 0 往右偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wicon
 * 
 *      @param iconOffsetY
 *      @text 图标 Y 偏移
 *      @desc 默认为 0，设置小于 0 往上偏，大于 0 往下偏，负数需要切换到“文本”编辑
 *      @type number
 *      @parent wicon
 * 
 * @param wbg
 * @text 窗口背景
 * @desc 这里不用配置
 * 
 *      @param isShowSkin
 *      @text 是否显示系统窗口皮肤
 *      @desc 默认开启，关闭后隐藏系统窗口皮肤
 *      @type boolean
 *      @default true 
 *      @on 开启
 *      @off 关闭
 *      @parent wbg
 * 
 *      @param skinDir
 *      @text 更换系统窗口皮肤
 *      @desc 默认皮肤是系统的 Window 图片，可以更换类似的皮肤。若想做特殊的背景请使用“自定义背景图片”
 *      @type file
 *      @dir img/system/
 *      @parent wbg
 * 
 *      @param useCustomBg
 *      @text 是否使用自定义背景
 *      @desc 开启后会显示自定义背景，不展示系统皮肤
 *      @type boolean
 *      @default false 
 *      @on 开启
 *      @off 关闭
 *      @parent wbg
 *
 *      @param customBgDir
 *      @text 选取自定义背景图片
 *      @desc 选取图片即可
 *      @type file
 *      @dir img/
 *      @parent wbg
 * 
 *      @param bgOffsetX
 *      @text 背景 X 偏移
 *      @desc 默认为 0，设置小于 0 往左偏，大于 0 往右偏
 *      @type number
 *      @parent wbg
 * 
 *      @param bgOffsetY
 *      @text 背景 Y 偏移
 *      @desc 默认为 0，设置小于 0 往上偏，大于 0 往下偏
 *      @type number
 *      @parent wbg
 * 
*/

var Imported = Imported || {};
Imported.Siabo_ValueWindow = true;

var Siabo = Siabo || {};
Siabo.VW = Siabo.VW || {};

'use strict';
(()=> {

const pluginName = document.currentScript.src.match(/^.*\/(.*).js$/)[1];
const useMZ = Utils.RPGMAKER_NAME === "MZ";

//=============================================================================
// 插件参数
//=============================================================================

function parseInteger(parameter, key, defaultValue = 0) {
    if (!parameter.hasOwnProperty(key) || parameter[key] === "")
        return defaultValue;
    return parseInt(parameter[key], 10);
}

function parseBoolean(parameter, key, defaultValue = false) {
    if (!parameter.hasOwnProperty(key)) 
        return defaultValue;
    return parameter[key] === "true" ? true : false;
}

function parseString(parameter, key, defaultValue = "") {
    if (!parameter.hasOwnProperty(key)) 
        return defaultValue;
    return parameter[key];
}

function parseSet(parameter, key, defaultValue = new Set([])) {
    if (!parameter.hasOwnProperty(key)) 
        return defaultValue;
    return new Set(JSON.parse(parameter[key]));
}

function parseStructValueWindows(parameter) {
    parameter = parameter || {};
    if (typeof parameter === "string") 
        parameter = JSON.parse(parameter);
    return {
        name: parseString(parameter, "name", ""),
        valueId: parseInteger(parameter, "valueId", 0),
        isShow: parseBoolean(parameter, "isShow", false),
        showScene: parseSet(parameter, "showScene"),
        windowX: parseInteger(parameter, "windowX", 0),
        windowY: parseInteger(parameter, "windowY", 0),
        windowW: parseInteger(parameter, "windowW", 0),
        windowH: parseInteger(parameter, "windowH", 0),

        valueParam: parseString(parameter, "valueParam", ""),
        value2Param: parseString(parameter, "value2Param", ""),

        valuePrefix: parseString(parameter, "valuePrefix", ""),
        valueSuffix: parseString(parameter, "valueSuffix", ""),
        value2Prefix: parseString(parameter, "value2Prefix", ""),
        value2Suffix: parseString(parameter, "value2Suffix", ""),
        autoSpacing: parseBoolean(parameter, "autoSpacing", "false"),

        label: parseString(parameter, "label", ""),
        labelOffsetX: parseInteger(parameter, "labelOffsetX", 0),
        labelOffsetY: parseInteger(parameter, "labelOffsetY", 0),
        labelTextColor: parseString(parameter, "labelTextColor", "#ffffff"),
        labelFontSize: parseInteger(parameter, "labelFontSize", 0),
        labelOutlineColor: parseString(parameter, "labelOutlineColor", "rgba(0, 0, 0, 0.6)"),
        labelOutlineWidth: parseInteger(parameter, "labelOutlineWidth", 3),

        value: parseString(parameter, "value", ""),
        valueOffsetX: parseInteger(parameter, "valueOffsetX", 0),
        valueOffsetY: parseInteger(parameter, "valueOffsetY", 0),
        valueAlign: parseString(parameter, "valueAlign", "right"),
        valueTextColor: parseString(parameter, "valueTextColor", "#ffffff"),
        valueFontSize: parseInteger(parameter, "valueFontSize", 0),
        valueOutlineColor: parseString(parameter, "valueOutlineColor", "rgba(0, 0, 0, 0.6)"),
        valueOutlineWidth: parseInteger(parameter, "valueOutlineWidth", 3),
        useValueNumberAni: parseBoolean(parameter, "useValueNumberAni", false),

        value2Id: parseInteger(parameter, "value2Id", 0),
        value2: parseString(parameter, "value2", ""),
        value2OffsetX: parseInteger(parameter, "value2OffsetX", 0),
        value2OffsetY: parseInteger(parameter, "value2OffsetY", 0),
        value2Align: parseString(parameter, "value2Align", "right"),
        value2TextColor: parseString(parameter, "value2TextColor", "#ffffff"),
        value2FontSize: parseInteger(parameter, "value2FontSize", 0),
        value2OutlineColor: parseString(parameter, "value2OutlineColor", "rgba(0, 0, 0, 0.6)"),
        value2OutlineWidth: parseInteger(parameter, "value2OutlineWidth", 3),
        useValue2NumberAni: parseBoolean(parameter, "useValue2NumberAni", false),
        
        isShowIcon: parseBoolean(parameter, "isShowIcon", false),
        iconIndex: parseInteger(parameter, "iconIndex", 0),
        useCustomIcon: parseBoolean(parameter, "useCustomIcon", false),
        customIconDir: parseString(parameter, "customIconDir", ""),
        iconOffsetX: parseInteger(parameter, "iconOffsetX", 0),
        iconOffsetY: parseInteger(parameter, "iconOffsetY", 0),
        
        isShowSkin: parseBoolean(parameter, "isShowSkin", true),
        skinDir: parseString(parameter, "skinDir", ""),
        useCustomBg: parseBoolean(parameter, "useCustomBg", false),
        customBgDir: parseString(parameter, "customBgDir", ""),
        bgOffsetX: parseInteger(parameter, "bgOffsetX", 0),
        bgOffsetY: parseInteger(parameter, "bgOffsetY", 0),
    }
}

function getParameter(pluginName) {
    const parameter = PluginManager.parameters(pluginName);
    return {
        valueWindows: ((parameters) => {
            parameters = parameters || [];
            
            if (typeof parameters === "string") 
                parameters = JSON.parse(parameters);
                return parameters.map((parameter) => {
                    return parseStructValueWindows(parameter);
                });

        })(parameter.valueWindows)
    }
}

Siabo.VW = getParameter(pluginName);

//=============================================================================
// 插件命令
//=============================================================================

if (useMZ) {

    PluginManager.registerCommand(pluginName, "showValueWindow", args => {
        SceneManager._scene.showValueWindow(args.name)
    })

    PluginManager.registerCommand(pluginName, "hideValueWindow", args => {
        SceneManager._scene.hideValueWindow(args.name)
    })

    PluginManager.registerCommand(pluginName, "showAllValueWindow", args => {
        SceneManager._scene.showValueWindow("all")
    })

    PluginManager.registerCommand(pluginName, "hideAllValueWindow", args => {
        SceneManager._scene.hideValueWindow("all")
    })
}

const VW_Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    VW_Game_Interpreter_pluginCommand.apply(this, arguments);
    
    if (command === "showValueWindow") {;
        SceneManager._scene.showValueWindow(args[0]);
    }
    if (command === "hideValueWindow") {
        SceneManager._scene.showValueWindow(args[0]);
    }
    if (command === "showAllValueWindow") {
        SceneManager._scene.showValueWindow("all");
    }
    if (command === "hideAllValueWindow") {
        SceneManager._scene.hideValueWindow("all");
    }
};

//=============================================================================
// Game_System 系统对象
//=============================================================================

const VW_Game_System_initialize = Game_System.prototype.initialize
Game_System.prototype.initialize = function() {
    VW_Game_System_initialize.call(this)
    this._valueWindowsVisible = [];
};

Game_System.prototype.initValueWindowVisible = function(scene) {
    this.clearValueWindowsVisible();
    const valueWindows = Siabo.VW.valueWindows;
    valueWindows.forEach( data => {
        if (data.showScene.has(scene.constructor.name)) {
            this.setValueWindowVisible(data.isShow);
        } else {
            this.setValueWindowVisible(false);
        }
    });
};

Game_System.prototype.setValueWindowVisible = function(visible) {
    this._valueWindowsVisible.push(visible);
};

Game_System.prototype.valueWindowsVisible = function() {
    return this._valueWindowsVisible;
};

Game_System.prototype.clearValueWindowsVisible = function() {
    return this._valueWindowsVisible = [];
};

//=============================================================================
// Scene_Map 地图类
//=============================================================================

const VW_Scene_Base_createWindowLayer = Scene_Base.prototype.createWindowLayer;
Scene_Base.prototype.createWindowLayer = function() {
    VW_Scene_Base_createWindowLayer.call(this);

    const valueWindows = Siabo.VW.valueWindows;
    const length = valueWindows.length;
    
    this._valueWindows = [];

    for (let i = 0; i < length; i++) {
      const data = valueWindows[i];
      const window = new Window_Value(data);
      this.addChild(window);
      window.hide();
      this._valueWindows.push(window);
    }
    $gameSystem.initValueWindowVisible(this);
};

const VW_Scene_Base_update = Scene_Base.prototype.update;
Scene_Base.prototype.update = function() {
    VW_Scene_Base_update.call(this);

    if (this._valueWindows) {
        const visible = $gameSystem.valueWindowsVisible();
        const windowsLength = this._valueWindows.length;
        for (let i = 0; i < windowsLength; i++) {
          const window = this._valueWindows[i];
          visible[i] ? window.show() : window.hide();
        }
    }
};

Scene_Base.prototype.showValueWindow = function(name) {
    const str = ["all", "全部"];
    if (str.includes(name)) {
        for (const window of this._valueWindows) {
            if (window._data.showScene.has(this.constructor.name))
                window.show();
        }
    } else {
        for (const window of this._valueWindows) {
            if (window._data.showScene.has(this.constructor.name) && window._name === name)
                window.show();
        }
    }
    this.resetValueWindowVisible();
}

Scene_Base.prototype.hideValueWindow = function(name) {
    const str = ["all", "全部"];
    if (str.includes(name)) {
        for (const window of this._valueWindows) {
            if (window._data.showScene.has(this.constructor.name))
                window.hide();
        }
    } else {
        for (const window of this._valueWindows) {
            if (window._data.showScene.has(this.constructor.name) && window._name === name)
                window.hide();
        }
    }
    this.resetValueWindowVisible();
}

Scene_Base.prototype.resetValueWindowVisible = function() {
    $gameSystem.clearValueWindowsVisible();
    
    this._valueWindows.forEach( window => {
        $gameSystem.setValueWindowVisible(window.visible)
    });
}

//=============================================================================
// Window_Value 变量窗口类
//=============================================================================

class Window_Value extends Window_Base {
    constructor(data) {
        const rect = {
            x: data.windowX,
            y: data.windowY,
            width: data.windowW,
            height: data.windowH
        }
        if (useMZ)
            super(rect);
        else
            super(rect.x, rect.y, rect.width, rect.height);

        this._data = data;
        this._name = data.name;

        const value = this.value(1);
        this._lastValue = this._targetValue = this._value = value;

        const value2 = this.value(2);
        this._lastValue2 = this._targetValue2 = this._value2 = value2;

        this.placeBg();
        this.placeIcon();
        this.reLoadWindowskin();
    }

    reLoadWindowskin() {
        if (this._data.isShowSkin && this._data.skinDir) {
            const skin = this._data.skinDir;
            this.windowskin = ImageManager.loadSystem(skin);
            this.refresh();
        } else {
            this.windowskin = ImageManager.loadSystem("Window");
            this.refresh();
        }
    }

    placeBg() {

        this.opacity = this._data.isShowSkin ? 255 : 0;

        if (this._data.useCustomBg) {
            const bgOffsetX = this._data.bgOffsetX;
            const bgOffsetY = this._data.bgOffsetY;
            const dir = this._data.customBgDir.split("/");
            const folder = "img/" + dir[0] + "/";
            const bitmap = ImageManager.loadBitmap(folder, dir[1])
            const sprite = new Sprite(bitmap);
            this.addChildToBack(sprite);
            sprite.move(bgOffsetX, bgOffsetY);
        }
    }

    placeIcon() {
        if (this._data.useCustomIcon) {
            const iconOffsetX = this._data.iconOffsetX;
            const iconOffsetY = this._data.iconOffsetY;
            const dir = this._data.customIconDir.split("/");
            const folder = "img/" + dir[0] + "/";
            const bitmap = ImageManager.loadBitmap(folder, dir[1])
            const sprite = new Sprite(bitmap);
            this.addChild(sprite);
            sprite.move(iconOffsetX, iconOffsetY);
        }
    }

    /***
     * 不采用批量变量管理的设计，第二变量仅为满足类 HP 场景的兼容实现
     */
    value(vid) {
        try {
            if (vid === 1 && this._data.valueParam) {
                return eval(this._data.valueParam);
            }
    
            if (vid === 2 && this._data.value2Param) {
                return eval(this._data.value2Param);
            }
    
            return vid === 1 ? $gameVariables.value(this._data.valueId) : $gameVariables.value(this._data.value2Id);

        } catch (error) {
            console.error("绑定属性脚本有误", error);
            return 0;
        }
    }

    update() {
        super.update();
        this.updateValue();
        this.updateValue2();
    }

    updateValue() {

        if (!this._data.valueId && !this._data.valueParam)
            return;

        const currentValue = this.value(1);
        if (currentValue !== this._lastValue) {
            this._targetValue = currentValue;
            this._lastValue = currentValue;        
        }
        if (this._data.useValueNumberAni && this._value !== this._targetValue) {
            this.updateValueNumberAnimaiton(this, 1);
            this.refresh();
        } else if (!this._data.useValueNumberAni && this._value !== this._targetValue) {
            this._value = this._targetValue;
            this.refresh();
        }
    }

    updateValue2() {

        if (!this._data.value2Id && !this._data.value2Param)
            return;

        const currentValue2 = this.value(2);
        if (currentValue2 !== this._lastValue2) {
            this._targetValue2 = currentValue2;
            this._lastValue2 = currentValue2;  
        }
        if (this._data.useValue2NumberAni && this._value2 !== this._targetValue2) {
            this.updateValueNumberAnimaiton(this, 2);
            this.refresh();
        } else if (!this._data.useValue2NumberAni && this._value2 !== this._targetValue2) {
            this._value2 = currentValue2;
            this.refresh();
        }
    }

    /**
     * 采用后缀去区分不同的数字动画
     */
    updateValueNumberAnimaiton($, num) {

        let suffix = "";

        if (num > 1) suffix = `${num}`;

        const increment = this.calIncrement($, suffix);

        if ($["_value" + suffix] > $["_targetValue" + suffix]) {
            $["_value" + suffix] -= increment;
        } else if ($["_value" + suffix] < $["_targetValue" + suffix]){
            $["_value" + suffix] += increment;
        }
    }

    calIncrement($, suffix) {
        const distance = Math.abs($["_targetValue" + suffix] - $["_value" + suffix]);
        const maxIncrement = Math.floor(distance * 0.05); // 最大增量为 5%
        const minIncrement = 1; // 最小增量为 1
        const threshold = Math.floor(distance * 0.3); // 30% 开始增量开始降低
        if (distance > threshold) {
            const increment = Math.floor((distance - threshold) / 3); // 增速曲线
            return Math.max(minIncrement, Math.min(maxIncrement, increment));
        } else {
            return minIncrement;
        }
    }

    refresh() {
        this.contents.clear();
        if (this._data.isShowIcon) {
            const iconIndex = this._data.iconIndex;
            const iconOffsetX = this._data.iconOffsetX;
            const iconOffsetY = this._data.iconOffsetY;
            this.drawIcon(iconIndex, iconOffsetX, iconOffsetY);
        }

        if (this._data.label !== "") {
            const label = this._data.label;
            const labelOffsetX = this._data.labelOffsetX;
            const labelOffsetY = this._data.labelOffsetY;
            this.labelFontStyle();
            this.drawText(label, labelOffsetX, labelOffsetY, this.contents.width, "left");
        }

        let valueWidth = 0;

        if (this._data.autoSpacing)
            valueWidth = this.textWidth(this._data.valuePrefix + this._value + this._data.valueSuffix); 
        
        if (this._data.valueId || this._data.valueParam) {
            const valueOffsetX = this._data.valueOffsetX;
            const valueOffsetY = this._data.valueOffsetY;
            const valueAlign = this._data.valueAlign;
            this.valueFontStyle();
            const calValue = this._data.valuePrefix + this._value + this._data.valueSuffix;
            this.drawText(calValue, valueOffsetX, valueOffsetY, this.contents.width, valueAlign);
        }

        if (this._data.value2Id || this._data.value2Param) {
            let valueAlign = "right";
            let valueOffsetX = this._data.value2OffsetX;
            let valueOffsetY = this._data.value2OffsetY;

            if (this._data.autoSpacing) {
                valueAlign = this._data.valueAlign;
                valueOffsetX = valueAlign === "right" ? this._data.value2OffsetX - valueWidth + this._data.valueOffsetX : this._data.value2OffsetX + valueWidth + this._data.valueOffsetX;
            }

            this.value2FontStyle();
            const calValue2 = this._data.value2Prefix + this._value2 + this._data.value2Suffix;
            this.drawText(calValue2, valueOffsetX, valueOffsetY, this.contents.width, valueAlign);
        }
    }

    lineHeight() {
        return useMZ ? ImageManager.iconHeight : Window_Base._iconHeight;
    }

    labelFontStyle() {
        if (this._data.labelTextColor !== "") {

            const isTextColor = /^\d+$/.test(this._data.labelTextColor);
            if (isTextColor) {
                this.contents.textColor = ColorManager.textColor(this._data.labelTextColor);
            } else {
                this.contents.textColor = this._data.labelTextColor;
            }

        } else {
            this.contents.textColor = "#ffffff";
        }

        if (useMZ)
            this.contents.fontFace = $gameSystem.mainFontFace();
        
        if (useMZ)
            this.contents.fontSize = this._data.labelFontSize || $gameSystem.mainFontSize();
        else
            this.contents.fontSize = this._data.labelFontSize || this.standardFontSize();
        
        if (this._data.lavelOutlineColor !== "") {

            const isTextColor = /^\d+$/.test(this._data.lavelOutlineColor);
            if (isTextColor) {
                this.contents.outlineColor = ColorManager.textColor(this._data.lavelOutlineColor);
            } else {
                this.contents.outlineColor = this._data.lavelOutlineColor;
            }

        } else {
            this.contents.outlineColor = "rgba(0, 0, 0, 0.6)";
        }
        
        this.contents.outlineWidth = this._data.labelOutlineWidth || 3;
    }

    valueFontStyle() {
        if (this._data.valueTextColor !== "") {

            const isTextColor = /^\d+$/.test(this._data.valueTextColor);
            if (isTextColor) {
                this.contents.textColor = ColorManager.textColor(this._data.valueTextColor);
            } else {
                this.contents.textColor = this._data.valueTextColor;
            }

        } else {
            this.contents.textColor = "#ffffff";
        }
        
        if (useMZ)
            this.contents.fontFace = $gameSystem.numberFontFace();

        if (useMZ)
            this.contents.fontSize = this._data.valueFontSize || $gameSystem.mainFontSize();
        else
            this.contents.fontSize = this._data.valueFontSize || this.standardFontSize();
        
        if (this._data.valueOutlineColor !== "") {

            const isTextColor = /^\d+$/.test(this._data.valueOutlineColor);
            if (isTextColor) {
                this.contents.outlineColor = ColorManager.textColor(this._data.valueOutlineColor);
            } else {
                this.contents.outlineColor = this._data.valueOutlineColor;
            }

        } else {
            this.contents.outlineColor = "rgba(0, 0, 0, 0.6)";
        }

        this.contents.outlineWidth = this._data.valueOutlineWidth || 3;
    }

    value2FontStyle() {
        if (this._data.value2TextColor !== "") {

            const isTextColor = /^\d+$/.test(this._data.value2TextColor);
            if (isTextColor) {
                this.contents.textColor = ColorManager.textColor(this._data.value2TextColor);
            } else {
                this.contents.textColor = this._data.value2TextColor;
            }

        } else {
            this.contents.textColor = "#ffffff";
        }

        if (useMZ)
            this.contents.fontFace = $gameSystem.numberFontFace();

        if (useMZ)
            this.contents.fontSize = this._data.value2FontSize || $gameSystem.mainFontSize();
        else
            this.contents.fontSize = this._data.value2FontSize || this.standardFontSize();
        
        if (this._data.value2OutlineColor !== "") {

            const isTextColor = /^\d+$/.test(this._data.value2OutlineColor);
            if (isTextColor) {
                this.contents.outlineColor = ColorManager.textColor(this._data.value2OutlineColor);
            } else {
                this.contents.outlineColor = this._data.value2OutlineColor;
            }

        } else {
            this.contents.outlineColor = "rgba(0, 0, 0, 0.6)";
        }

        this.contents.outlineWidth = this._data.value2OutlineWidth || 3;
    }
}

})(Siabo.VW)
