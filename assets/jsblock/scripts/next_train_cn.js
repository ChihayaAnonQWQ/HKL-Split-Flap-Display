importPackage(java.awt);
importPackage(java.awt.geom);

const SS = 8;
const DW = 136, DH = 76;      

const C_BG      = [0x18, 0x18, 0x18];   
const C_PANEL   = [0x23, 0x24, 0x26];  
const C_FRAME   = [0x4E, 0x4E, 0x52];  
const C_HAIR    = [0x3A, 0x3B, 0x3E];  
const C_WHITE   = [0xFF, 0xFF, 0xFF];
const C_DIM     = [0xA8, 0xA8, 0xAC];  
const C_DIM2    = [0x86, 0x86, 0x8A];   
const C_SUB     = [0xC4, 0xC4, 0xC8];  
const C_BAR     = [0xED, 0x8F, 0x90];   
const C_DOT_ON  = [0xFC, 0xF9, 0xE3];  
const C_DOT_OFF = [0x8E, 0x90, 0x90];   
const C_BADGE   = [0x3C, 0x3C, 0x3C];   
const C_PLAT_BG = [0xED, 0x8F, 0x90];   
const C_PLAT_FG = [0xFF, 0xFF, 0xFF];

const BAR_COLOR_FROM = "route";
const PLATFORM_COLOR_FROM = "route";

const carAreaWidth = 12;

/* 是否显示车厢数。LPS 花越线的原版 PIDS 没有这一块，
   所以中文版默认关闭；日文版保持原样默认开启。
   可用 CARS=1 / CARS=0 在 PIDS 自定信息里覆盖。 */
const SHOW_CAR_COUNT = false;

/*const SERVICE_OVERRIDE = [ //advanced, not in use
    { name: ["快特", "快速特急", "Rapid Limited Express", "Rapid Ltd. Exp."], color: "166638", order: 12, "zh": "快特", "en": "Limited Express" },
    { name: ["通勤特急", "通勤特別急行", "Commuter Limited Express", "Com. Ltd. Exp."], color: "E67E22", order: 11, "zh": "通特", "en": "Com-Ltd. Express" },
    { name: ["特急", "特別急行", "Limited Express", "Ltd. Exp."], color: "D32F2F", order: 10, "zh": "特急", "en": "Limited Express" },
    { name: ["快速急行", "快急", "Rapid Express", "Rapid Exp."], color: "E67E22", order: 9, "zh": "快急", "en": "Rapid Express"},
    { name: ["準急", "准急", "Semi Express"], color: "27AE60", order: 6, "zh": "準急", "en": "Semi Express"},
    { name: ["通勤特別快速", "Commuter Special Rapid", "Com.Spec. Rapid"], color: "453EA5", order: 5, "zh": "通特", "en": "Com-Spec.Rapid"},
    { name: ["特別快速", "特快", "Special Rapid", "Spec. Rapid"], color: "453EA5", order: 4, "zh": "特快", "en": "Special Rapid"},
    { name: ["通勤快速", "通快", "Commuter Rapid", "Com. Rapid"], color: "215DB3", order: 3, "zh": "通快", "en": "Com. Rapid"},
    { name: ["通勤急行", "通急", "Commuter Express", "Com. Exp."], color: "166638", order: 8, "zh": "通急", "en": "Com. Express"},
    { name: ["急行", "Ex.press", "Express", "Exp."], color: "166638", order: 7, "zh": "急行", "en": "Express"},
    { name: ["快速", "Rapid Service", "Rapid"], color: "215DB3", order: 2, "zh": "快速", "en": "Rapid"},
    { name: ["各停", "各駅停車", "普通", "Local"], color: "3C3C3C", order: 1, "zh": "各停", "en": "Local"}
];*/

/* 车种表有两套，用 SVC=HKL / SVC=JA 在 PIDS 自定信息里切换。

   SERVICE_TABLE_HKL  —— 本资源包中文版原本用的 7 项表
                         （各停 / 快速 / 通快 / 特快 / 準急 / 急行 / 特急）
   SERVICE_TABLE_3818 —— SC3818 的 12 项表，原样收录

   默认值见下面的 SERVICE_TABLE_DEFAULT。 */

const SERVICE_TABLE_HKL = [
    { name: ["特急", "特別急行", "特别急行", "Ltd. Exp.", "Limited Exp.", "Limited Express"], color: "D32F2F", order: 7, "zh": "特急", "en": "Limited Express" },
    { name: ["準急", "准急", "Semi Exp.", "Semi-Exp.", "Semi Express"],                     color: "27AE60", order: 5, "zh": "準急", "en": "Semi Express" },
    { name: ["特快", "Special Rapid", "Spec. Rapid", "Spec.Rapid"],                         color: "453EA5", order: 4, "zh": "特快", "en": "Spec. Rapid" },
    { name: ["通快", "Com.Rapid", "Com Rapid", "Commuter Rapid"],                           color: "0E9E9E", order: 3, "zh": "通快", "en": "Com. Rapid" },
    { name: ["急行", "Ex.press", "Express", "Exp."],                                        color: "E67E22", order: 6, "zh": "急行", "en": "Express" },
    { name: ["快速", "Rapid Service", "Rapid"],                                             color: "215DB3", order: 2, "zh": "快速", "en": "Rapid" },
    { name: ["各停", "各站停车", "各站停車", "各站", "站站停", "每站停", "普通", "Local"],   color: "3C3C3C", order: 1, "zh": "各停", "en": "Local" }
];

const SERVICE_TABLE_3818 = [
    { name: ["快特", "快速特急", "Rapid Limited Express", "Rapid Ltd. Exp."], color: "166638", order: 12, "zh": "快特", "en": "Limited Express" },
    { name: ["通勤特急", "通勤特別急行", "Commuter Limited Express", "Com. Ltd. Exp."], color: "E67E22", order: 11, "zh": "通特", "en": "Com-Ltd. Express" },
    { name: ["特急", "特別急行", "Limited Express", "Ltd. Exp."], color: "D32F2F", order: 10, "zh": "特急", "en": "Limited Express" },
    { name: ["快速急行", "快急", "Rapid Express", "Rapid Exp."], color: "E67E22", order: 9, "zh": "快急", "en": "Rapid Express"},
    { name: ["準急", "准急", "Semi Express"], color: "27AE60", order: 6, "zh": "準急", "en": "Semi Express"},
    { name: ["通勤特別快速", "Commuter Special Rapid", "Com.Spec. Rapid"], color: "453EA5", order: 5, "zh": "通特", "en": "Com-Spec.Rapid"},
    { name: ["特別快速", "特快", "Special Rapid", "Spec. Rapid"], color: "453EA5", order: 4, "zh": "特快", "en": "Special Rapid"},
    { name: ["通勤快速", "通快", "Commuter Rapid", "Com. Rapid"], color: "215DB3", order: 3, "zh": "通快", "en": "Com. Rapid"},
    { name: ["通勤急行", "通急", "Commuter Express", "Com. Exp."], color: "166638", order: 8, "zh": "通急", "en": "Com. Express"},
    { name: ["急行", "Ex.press", "Express", "Exp."], color: "166638", order: 7, "zh": "急行", "en": "Express"},
    { name: ["快速", "Rapid Service", "Rapid"], color: "215DB3", order: 2, "zh": "快速", "en": "Rapid"},
    { name: ["各停", "各駅停車", "普通", "Local"], color: "3C3C3C", order: 1, "zh": "各停", "en": "Local"}
];

const SERVICE_TABLE_DEFAULT = "HKL";

/* 取当前生效的车种表 */
function serviceTable(rt) {
    var t = (rt != null && rt.serviceTable) ? rt.serviceTable : SERVICE_TABLE_DEFAULT;
    return t === "3818" ? SERVICE_TABLE_3818 : SERVICE_TABLE_HKL;
}

const SERVICE_IGNORE_EXTRA = [
    "上行", "下行", "上行方向", "下行方向",
    "東行", "西行", "南行", "北行", "东行", "南行",
    "顺时针", "逆时针", "順時針", "逆時針",
    "up", "down", "eastbound", "westbound", "northbound", "southbound",
    "clockwise", "anticlockwise", "counterclockwise"
];

const BADGE_UNIFORM_WIDTH = true;
const BADGE_MAX_LINES = 2;          

const BADGE_CENTER_CONTENT = false;

const BADGE_CJK_SIZE = 4.6;         
const BADGE_EN_SIZE  = 3.5;         


const BADGE_ITALIC_WHEN_WRAPPED = true;  
const BADGE_ITALIC_ALL = false;          
const BADGE_LINE2_INDENT = 4;            
const BADGE_ITALIC_SHEAR = 0.21;        

/* 时间单位的基线到接缝线的距离（设计单位）。
   固定值，不随行高和字号变化，让大号（第一班）和小号（第二三班）
   两种字号的单位位置看起来一致。 */
const UNIT_GAP_ABOVE = 0.68;
const UNIT_GAP_BELOW = 2.75;

const SEAM_ENABLED = true;               
const SEAM_THICKNESS = 0.15;             
const SEAM_COLOR = [0x10, 0x10, 0x14];   

const CELL_FRAME_ENABLED = true;         
const CELL_FRAME_COLOR = [0x0A, 0x0A, 0x0C];
const CELL_FRAME_THICKNESS = 0.16;

const SEAM_ON_ROUTE_MAP = false;

const SEAM_ON_LABELS = false;

const CURRENT_STATION_MARK = true;

const LINE_FALLBACK_ANY_COLOR = true;   


const FLIP_ENABLED = true;

/* 多行同时翻牌。
   true  -> 第一/二/三班在同一帧一起翻（默认）
   false -> 按行轮流翻，上一行落定后等 500ms 再翻下一行 */
const FLIP_ROWS_SYNC = true;
const FLIP_DURATION = 280;               

const FLIP_SOUND_ENABLED = true;
const FLIP_SOUND = "minecraft:njr.split_flap";   
const FLIP_SOUND_VOLUME = 0.55;
const FLIP_SOUND_PITCH = 1.70;           
const FLIP_SOUND_PITCH_JITTER = 0.18;    
const FLIP_SOUND_CLICKS = 4;             
const FLIP_SOUND_MIN_GAP = 55;           

const DEBUG_INFO = false;


const TERMINAL_LED_ENABLED = true;
const TERMINAL_LED_PERIOD = 1100;        
const TERMINAL_LED_STEPS = 10;           
const TERMINAL_LED_MIN = 0.18;           
const TERMINAL_LED_COLOR = [0xFF, 0xFF, 0xFF];

const TERMINAL_LED_DIM = [0x8E, 0x90, 0x90];


const STOP_BLINK_ENABLED = false;
const STOP_BLINK_PERIOD = 1100;          
const STOP_BLINK_STEPS = 6;              
const STOP_BLINK_MIN = 0.12;             

const STOP_BLINK_DIM = [0xC4, 0xC0, 0xB4];
const STOP_BLINK_COLOR = [0xFF, 0xFF, 0xFF];
const STOP_BLINK_GROW = 0.30;            

const L = {
    padL: 3.2, padR: 3.2,
    frameInset: 1.3, frameThick: 0.30,

    titleBase: 7.6, titleCjkSize: 7.4, titleLatSize: 6.0, titleGap: 2.4,
    colBase: 12.4, colSize: 2.8, colLatSize: 2.2, destHdrX: 30.0,

    row1Top: 13.5, row1H: 8.2,
    row2Top: 54.7, row3Top: 67.0, rowH: 7.1,

    stopLblBase: 24.9,
    topCjkBase: 31.0, topLatBase: 33.9,
    barY: 36.1, barH: 3.1,
    botCjkBase: 42.5, botLatBase: 44.5,

    sepY: 47.4, lbl2Base: 52.4, lbl3Base: 65.0,

    badgeH: 5.9, badgePadX: 1.8,
    badgeRadius: 0.0,        
    badgeGap: 2.6,
    destRadius: 0.0,         
    badgeW: 30.0,            
    badgeWMin: 11.0,         
    badgeTextGap: 1.7,       
    badgeLineGap: 3.45,     
    destRight: 103.0,

    platHdrCx: 104.5, platCx: 108.5, platR: 2.5, timeRight: 133.5,
    timeCellX0: 111.5, timeCellX1: 135.4,   
    platCellW: 6.4,                          
    timeCellPad: 0.7,
    timeDigitW: 4.0,
    timeDigitGap: 0.25,
    timeColonW: 1.2,                        

    stnCjkSize: 3.40, stnLatSize: 1.75,
    barX0: 4.9, barX1: 128.7
};

const COUNTDOWN_WITHIN_MINUTES = 3;

const TIME_SOURCE = "departure";   // "departure" = 开出时间（默认）；"arrival" = 到达时间
/* 可用 JCM 自定信息临时覆盖，见 readRuntimeParams：TIME=DEP / TIME=ARR */

const TIME_SECONDS_BELOW_MINUTE = false;

const TIME_SECONDS_STYLE = "unit";

/*const LABELS = { //ja_jp, not in use
    title:       { zh: "先発",      en: "Next Train" },
    type:        { zh: "種別",        en: "Type" },
    destination: { zh: "行先",      en: "Destination" },
    platform:    { zh: "番線",        en: "Plat." },
    depTime:     { zh: "出発",        en: "Dep. Time" },
    stoppingAt:  { zh: "停車駅",      en: "Stopping at" },
    secondTrain: { zh: "次発",      en: "Second train" },
    thirdTrain:  { zh: "次々発",      en: "Third train" },
    noService:   { zh: "運行データなし", en: "No train information" }
};*/

const LABELS = {
    title:       { zh: "下班車",      en: "Next Train" },
    type:        { zh: "種別",        en: "Type" },
    destination: { zh: "目的地",      en: "Destination" },
    platform:    { zh: "月台",        en: "Plat." },
    depTime:     { zh: "開出",        en: "Dep. Time" },
    arrTime: { zh: "到達", en: "Arr. Time" },
    stoppingAt:  { zh: "停靠站",      en: "Stopping at" },
    secondTrain: { zh: "第二班",      en: "Second train" },
    thirdTrain:  { zh: "第三班",      en: "Third train" },
    noService:   { zh: "暫無列車資訊", en: "No train information" }
};

const F_CJK   = "Noto Sans CJK TC Medium";
const F_LATIN = "Noto Sans SemiBold";
const F_MONO  = "Monospaced";

const T = { k: 1, ox: 0, oy: 0 };

//region create
function create(ctx, state, pids) {
    state.W = Math.max(1, Math.round(pids.width * SS));
    state.H = Math.max(1, Math.round(pids.height * SS));
    state.err = null;

    state.tex = new GraphicsTexture(state.W, state.H);
    try {
        setupTransform(state, pids);
        state.fonts = makeFonts();
        fillBackground(state);
    } catch (e) {
        state.err = errText(e);
        drawErrorScreen(state);
    }
    state.tex.upload();
}

//region render
function render(ctx, state, pids) {
    if (state.tex == null) return;

    state.ctx = ctx;
    state.rt = readRuntimeParams(pids);
    if (state.soundOrigin === undefined) {
        state.soundOrigin = soundOrigin(pids);
        if (DEBUG_INFO) {
            try {
                ctx.setDebugInfo("flipSound", FLIP_SOUND
                    + " origin=" + (state.soundOrigin == null ? "NONE(用本地声)" : "ok")
                    + " clicks=" + flipSoundCount);
            } catch (e) { }
        }
    }

    var sig;
    try {
        sig = stateSignature(pids, state);
    } catch (e) {
        sig = "err:" + nowMs();          
    }

    if (sig !== state.sig || hasActiveFlip(state)) {
        try {
            setupTransform(state, pids);
            setHints(state.tex.graphics);
            fillBackground(state);
            drawAll(state.tex.graphics, state, pids);
            state.err = null;
        } catch (e) {
            state.err = errText(e);
            try { drawErrorScreen(state); } catch (e2) {  }
        }
        state.tex.upload();
        state.sig = sig;
    }

    Texture.create("Next Train PIDS")
        .texture(state.tex.identifier)
        .size(pids.width, pids.height)
        .draw(ctx);
}

//region stateSignature
function stateSignature(pids, state) {
    var parts = [pids.width, pids.height, pids.rows];
    var now = nowMs();

    state_led = ledBrightness(now);
    state_blink = stopBlinkBrightness(now);
    parts.push("led" + (state_led < 0 ? "-" : Math.round(state_led * 1000))
             + "bk" + Math.round(state_blink * 1000));
    var arr = pids.arrivals();

    for (var i = 0; i < 4; i++) {
        var a = arr.get(i);
        if (a == null) { parts.push("-"); continue; }
        var sigSrc = (state != null && state.rt != null && state.rt.timeSource)
            ? state.rt.timeSource : TIME_SOURCE;
        var when = sigSrc === "departure"
            ? num(a.departureTime())
            : num(a.arrivalTime());
        var left = when - now;
        var tick = Math.floor(left / 60000);
        var sigSecs = (state != null && state.rt != null && state.rt.secondsBelowMinute != null)
            ? state.rt.secondsBelowMinute : TIME_SECONDS_BELOW_MINUTE;
        if (sigSecs && left < 60000) tick = Math.floor(left / 1000);
        parts.push(a.routeName() + "\u0001" + a.routeNumber() + "\u0001" + a.destination()
            + "\u0001" + a.platformName() + "\u0001" + a.routeColor()
            + "\u0001" + (a.realtime() ? 1 : 0) + "\u0001" + tick
            + "\u0001" + (pids.isRowHidden(i) ? 1 : 0) + "\u0001" + safeStr(pids.getCustomMessage(i)))
            + "\u0001" + a.carCount();
    }

    var line = pickLine(arr, state, pids);
    state.line = line;

    if (line != null) {
        parts.push("L" + line.stations.length);
        parts.push("H" + (line.hereId == null ? "-" : line.hereId));

        for (var j = 0; j < line.stations.length; j++) {
            parts.push(line.stations[j].id + "\u0002" + line.stations[j].name
                + (line.stopsOf[line.stations[j].id] === false ? "0" : "1")
                + (line.majors[line.stations[j].id] === true ? "M" : ""));
        }
    } else {
        parts.push("L0");
    }

        return parts.join("\u0003");
}

//region fillBackground
function fillBackground(state) {
    var g = state.tex.graphics;
    g.setColor(col(C_BG));
    g.fillRect(0, 0, state.W, state.H);
}

//region drawErrorScreen
function drawErrorScreen(state) {
    var g = state.tex.graphics;
    g.setColor(new Color(0x101014));
    g.fillRect(0, 0, state.W, state.H);
    g.setFont(new Font("SansSerif", Font.BOLD, Math.max(10, Math.round(state.H / 16))));
    g.setColor(new Color(0xFF5555));
    g.drawString("PIDS script error", Math.round(state.W * 0.05), Math.round(state.H * 0.32));
    g.setColor(new Color(0xFFFFFF));
    var msg = String(state.err == null ? "unknown" : state.err);
    if (msg.length > 56) msg = msg.substring(0, 56);
    g.drawString(msg, Math.round(state.W * 0.05), Math.round(state.H * 0.60));
}

//region errText
function errText(e) {
    if (e == null) return "unknown error";
    var s = "";
    try { s = "" + e; } catch (x) { s = ""; }
    if (s === "" || s === "undefined") {
        try { s = "" + e.message; } catch (x2) { s = "unknown error"; }
    }
    return s;
}

//region dispose
function dispose(ctx, state, pids) {
    if (state.tex != null) {
        state.tex.close();
        state.tex = null;
    }
}

//region setupTransform
function setupTransform(state, pids) {
    T.k = Math.min(state.W / DW, state.H / DH);
    T.ox = (state.W - DW * T.k) / 2;
    T.oy = (state.H - DH * T.k) / 2;
}

//region setHints
function setHints(g) {
    g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
    g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
    g.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE);
    g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
    g.setRenderingHint(RenderingHints.KEY_FRACTIONALMETRICS, RenderingHints.VALUE_FRACTIONALMETRICS_ON);
}

//region drawAll
function drawAll(g, state, pids) {
    var F = state.fonts;
    var arrivals = pids.arrivals();
    var a0 = arrivals.get(0);
    var line = state.line !== undefined ? state.line : pickLine(arrivals, state, pids);

    state.seams = [];

    var frameTop = L.titleBase - L.titleCjkSize - L.frameInset + 1.5;
    var frameBottom = L.botCjkBase + L.stnCjkSize + L.frameInset;

    dashedFrame(g, L.frameInset, frameTop, DW - L.frameInset, frameBottom);

    var tx = L.padL;
    tx = drawMixed(g, LABELS.title.zh, tx, L.titleBase, F.titleLat, F.titleCjk, C_WHITE, C_WHITE, 0);
    tx = drawMixed(g, LABELS.title.en, tx + L.titleGap, L.titleBase, F.titleLat, F.titleCjk, C_WHITE, C_WHITE, 0);
    if (SEAM_ON_LABELS) {
        addSeam(state, L.padL, tx, textCellCenter(L.titleBase, L.titleCjkSize, L.titleLatSize));
    }

    var hdrSvc = a0 != null ? resolveService(a0, state.rt) : null;
    var hdrDestX = L.padL + badgeWidthFor(g, state, hdrSvc) + L.badgeGap;
    var hdrTimeRight = L.timeRight + L.timeCellPad;

    var cols = [
        [L.padL, LABELS.type],
        [hdrDestX, LABELS.destination]
    ];
    for (var i = 0; i < cols.length; i++) {
        var w = textWidth(g, cols[i][1].zh, F.colCjk, F.colCjk) / T.k;
        drawMixed(g, cols[i][1].zh, cols[i][0], L.colBase, F.col, F.colCjk, C_DIM, C_DIM2, 0);
        drawMixed(g, cols[i][1].en, cols[i][0] + w + 1.1, L.colBase, F.col, F.colCjk, C_DIM, C_DIM2, 0);
    }
    drawMixedCentered(g, LABELS.platform.zh, LABELS.platform.en,
                      L.platCx, L.colBase, F.col, F.colCjk, C_DIM, C_DIM2, 1.1);
    var timeLbl = (state.rt != null && state.rt.timeSource === "departure")
        ? LABELS.depTime : LABELS.arrTime;
    drawMixedRight(g, timeLbl.zh, timeLbl.en,
                   hdrTimeRight, L.colBase, F.col, F.colCjk, C_DIM, C_DIM2, 1.1);
    if (SEAM_ON_LABELS) {
        addSeam(state, L.padL, DW - L.padR, textCellCenter(L.colBase, L.colSize, L.colSize));
    }

    if (a0 != null && !pids.isRowHidden(0)) {
        drawRow(g, state, a0, L.row1Top, L.row1H, true);
    } else if (a0 == null) {
        drawMixedCentered(g, LABELS.noService.zh, LABELS.noService.en,
                          (L.padL + L.destRight) / 2, L.row1Top + L.row1H / 2 + 1.6,
                          F.destLatBig, F.destCjkBig, C_WHITE, C_DIM, 2.0);
    }

    var sw = textWidth(g, LABELS.stoppingAt.zh, F.colCjk, F.colCjk) / T.k;
    drawMixed(g, LABELS.stoppingAt.zh, L.padL, L.stopLblBase, F.col, F.colCjk, C_DIM, C_DIM2, 0);
    var sx = drawMixed(g, LABELS.stoppingAt.en, L.padL + sw + 1.1, L.stopLblBase,
                       F.col, F.colCjk, C_DIM, C_DIM2, 0);
    if (SEAM_ON_LABELS) {
        addSeam(state, L.padL, sx, textCellCenter(L.stopLblBase, L.colSize, L.colSize));
    }
    if (line != null && line.stations.length > 0) {
        var barSvc = a0 != null ? resolveService(a0, state.rt) : null;
        var barColor = pickColor(BAR_COLOR_FROM, a0, line, barSvc, C_BAR);
        drawRouteMap(g, state, line, barColor);
    }

    /*g.setColor(col(C_HAIR));
    fRect(g, L.padL, L.sepY, DW - L.padR, L.sepY + 0.22);*/

    var a1 = arrivals.get(1);
    var a2 = arrivals.get(2);

    var w2 = textWidth(g, LABELS.secondTrain.zh, F.colCjk, F.colCjk) / T.k;
    drawMixed(g, LABELS.secondTrain.zh, L.padL, L.lbl2Base, F.col, F.colCjk, C_DIM, C_DIM2, 0);
    var x2 = drawMixed(g, LABELS.secondTrain.en, L.padL + w2 + 1.1, L.lbl2Base, F.col, F.colCjk, C_DIM, C_DIM2, 0);
    if (SEAM_ON_LABELS) {
        addSeam(state, L.padL, x2, textCellCenter(L.lbl2Base, L.colSize, L.colSize));
    }
    if (a1 != null && !pids.isRowHidden(1)) {
        drawRow(g, state, a1, L.row2Top, L.rowH, false);
    }

    var w3 = textWidth(g, LABELS.thirdTrain.zh, F.colCjk, F.colCjk) / T.k;
    drawMixed(g, LABELS.thirdTrain.zh, L.padL, L.lbl3Base, F.col, F.colCjk, C_DIM, C_DIM2, 0);
    var x3 = drawMixed(g, LABELS.thirdTrain.en, L.padL + w3 + 1.1, L.lbl3Base, F.col, F.colCjk, C_DIM, C_DIM2, 0);
    if (SEAM_ON_LABELS) {
        addSeam(state, L.padL, x3, textCellCenter(L.lbl3Base, L.colSize, L.colSize));
    }
    if (a2 != null && !pids.isRowHidden(2)) {
        drawRow(g, state, a2, L.row3Top, L.rowH, false);
    }

    drawSeams(g, state);

    updateFlipSequence(state);
}

//region addSeam
function addSeam(state, x0, x1, cy) {
    if (!SEAM_ENABLED) return;
    state.seams.push([x0, x1, cy]);
}

//region drawSeams
function drawSeams(g, state) {
    if (!SEAM_ENABLED || state.seams == null || state.seams.length === 0) return;
    var h = SEAM_THICKNESS;
    g.setColor(col(SEAM_COLOR));
    for (var i = 0; i < state.seams.length; i++) {
        var s = state.seams[i];
        fRect(g, s[0], s[2] - h / 2, s[1], s[2] + h / 2);
    }
}

//region cellFrame
function cellFrame(g, x0, y0, x1, y1) {
    if (!CELL_FRAME_ENABLED) return;
    var t = CELL_FRAME_THICKNESS;
    g.setColor(col(CELL_FRAME_COLOR));
    fRect(g, x0, y0, x1, y0 + t);
    fRect(g, x0, y1 - t, x1, y1);
    fRect(g, x0, y0, x0 + t, y1);
    fRect(g, x1 - t, y0, x1, y1);
}

//region textCellCenter
function textCellCenter(base, cjkSize, latSize) {
    var cjk = base - cjkSize * 0.40;
    var lat = base - latSize * 0.38;
    return (cjk + lat) / 2;
}

//region letBrightness
function ledBrightness(now) {
    if (!TERMINAL_LED_ENABLED) return -1;
    var steps = TERMINAL_LED_STEPS < 2 ? 2 : TERMINAL_LED_STEPS;
    var q = Math.floor((now % TERMINAL_LED_PERIOD) / TERMINAL_LED_PERIOD * steps) / steps;
    var wave = 0.5 - 0.5 * Math.cos(2 * Math.PI * q);
    return TERMINAL_LED_MIN + (1 - TERMINAL_LED_MIN) * wave;
}

//region stopBlinkBrightness
function stopBlinkBrightness(now) {
    if (!STOP_BLINK_ENABLED) return 1;
    var steps = STOP_BLINK_STEPS < 2 ? 2 : STOP_BLINK_STEPS;
    var q = Math.floor((now % STOP_BLINK_PERIOD) / STOP_BLINK_PERIOD * steps) / steps;
    var tri = q < 0.5 ? q * 2 : (1 - q) * 2;
    return STOP_BLINK_MIN + (1 - STOP_BLINK_MIN) * tri;
}

//region blendColor
function blendColor(baseColor, rgb, t) {
    if (t < 0) t = 0; else if (t > 1) t = 1;
    var r = Math.round(baseColor.getRed() + (rgb[0] - baseColor.getRed()) * t);
    var g = Math.round(baseColor.getGreen() + (rgb[1] - baseColor.getGreen()) * t);
    var b = Math.round(baseColor.getBlue() + (rgb[2] - baseColor.getBlue()) * t);
    return new Color((r << 16) | (g << 8) | b);
}

//region drawTerminalDot
function drawTerminalDot(g, cx, cy, rMajor, ring, barColor, blink, isOn) {
    var led = state_led;

    // 外枠
    g.setColor(barColor);
    fOval(g, cx, cy, rMajor + ring, rMajor + ring);

    // 消灯
    if (!isOn) {
        g.setColor(col(C_DOT_OFF));
        fOval(g, cx, cy, rMajor, rMajor);
        return;
    }

    // 点灯
    if (!blink || led < 0) {
        g.setColor(col(C_DOT_ON));
        fOval(g, cx, cy, rMajor, rMajor);
        return;
    }

    // 点滅
    g.setColor(blendColor(col(TERMINAL_LED_DIM), TERMINAL_LED_COLOR, led));
    fOval(g, cx, cy, rMajor, rMajor);
}

//region drawStopDot
function drawStopDot(g, cx, cy, r, barColor) {
    var b = state_blink;
    if (b < 0) b = 1;

    g.setColor(blendColor(col(STOP_BLINK_DIM), STOP_BLINK_COLOR, b));
    var rr = r * (1 + STOP_BLINK_GROW * (b - 0.5));
    fOval(g, cx, cy, rr, rr);
}

var state_led = -1;
var state_blink = 1;

//region flipCompose
function flipCompose(g, region, p, paintOld, paintNew) {
    var xa = px(region.x0);
    var xb = px(region.x1);
    var ya = py(region.y0);
    var yb = py(region.y1);

    var w = Math.max(1, xb - xa);
    var cyDev = py((region.y0 + region.y1) / 2);
    var topH = Math.max(1, cyDev - ya);
    var botH = Math.max(1, yb - cyDev);

    if (p < 0.5) {
        // 前半：旧数字だけを表示し、上半分を縮める
        g.setClip(xa, cyDev, w, botH);
        paintOld();

        var f = 1 - 2 * p;

        if (f > 0.004) {
            g.setClip(xa, ya, w, topH);

            var saved = g.getTransform();

            g.translate(0, cyDev);
            g.scale(1, f);
            g.translate(0, -cyDev);

            paintOld();

            g.setTransform(saved);
        }

    } else {
        // 後半：新数字だけを表示し、下半分を広げる
        g.setClip(xa, ya, w, topH);
        paintNew();

        var f2 = 2 * p - 1;

        if (f2 > 0.004) {
            g.setClip(xa, cyDev, w, botH);

            var saved2 = g.getTransform();

            g.translate(0, cyDev);
            g.scale(1, f2);
            g.translate(0, -cyDev);

            paintNew();

            g.setTransform(saved2);
        }
    }

    g.setClip(null);
}

var lastFlipSoundMs = -100000;
var flipSoundCount = 0;

//region soundOrigin
function soundOrigin(pids) {
    try { return new Vector3f(0, 0, 0); } catch (e) { }
    try {
        var bp = pids.blockPos();          
        if (bp != null) return bp.sub(bp);
    } catch (e) { }
    return null;
}

//region playFlipSound
function playFlipSound(state, now) {
    if (!FLIP_SOUND_ENABLED) return;
    if (now - lastFlipSoundMs < FLIP_SOUND_MIN_GAP) return;
    var ctx = state == null ? null : state.ctx;
    if (ctx == null) return;
    lastFlipSoundMs = now;
    flipSoundCount++;

    try {
        var sm = ctx.getSoundManager();
        if (sm == null) return;
        var id = Resources.id(FLIP_SOUND);
        var jitter = FLIP_SOUND_PITCH * FLIP_SOUND_PITCH_JITTER;
        var pitch = FLIP_SOUND_PITCH - jitter / 2 + Math.random() * jitter;
        if (state.soundOrigin != null && typeof sm.playSound === "function") {
            sm.playSound(id, state.soundOrigin, FLIP_SOUND_VOLUME, pitch);
        } else if (typeof sm.playLocalSound === "function") {
            sm.playLocalSound(id, FLIP_SOUND_VOLUME, pitch);
        }
    } catch (e) {  }
}

//region getFlipIndex
function getFlipRowIndex(key) {
    if (key.indexOf("r0") === 0) return 0;
    if (key.indexOf("r1") === 0) return 1;
    if (key.indexOf("r2") === 0) return 2;
    return -1;
}

//region initFlipSequence
function initFlipSequence(state) {
    if (state.flipSequence == null) {
        state.flipSequence = {
            activeRow: 0,
            pendingRows: [false, false, false]
        };
    }
}

//region isFlipRowActive
function isFlipRowActive(state, key) {
    initFlipSequence(state);

    if (!FLIP_ENABLED) return true;

    if (FLIP_ROWS_SYNC) return true;

    var row = getFlipRowIndex(key);
    if (row < 0) return true;

    return row === state.flipSequence.activeRow;
}

//region hasRowFlip
function hasRowFlip(state, row) {
    if (state.flip == null) return false;

    var prefix = "r" + row;

    for (var key in state.flip) {
        if (key.indexOf(prefix) !== 0) continue;

        var rec = state.flip[key];
        if (rec == null) continue;

        if (rec.prev != null) return true;
        if (rec.queue != null && rec.queue.length > 0) return true;
        if (rec.pending != null) return true;
    }

    return false;
}

//region initFlipSequence
function initFlipSequence(state) {
    if (state.flipSequence == null) {
        state.flipSequence = {
            activeRow: 0,
            pendingRows: [false, false, false],
            nextRow: null,
            waitUntil: 0
        };
    }
}

//region updateFlipSequence
function updateFlipSequence(state) {
    if (!FLIP_ENABLED) return;

    /* 同步模式下不需要排队推进 */
    if (FLIP_ROWS_SYNC) return;

    initFlipSequence(state);

    var seq = state.flipSequence;
    var now = nowMs();

    // 次の段への切り替え待ち
    if (seq.nextRow != null) {
        if (now < seq.waitUntil) return;

        seq.activeRow = seq.nextRow;
        seq.nextRow = null;
        seq.waitUntil = 0;
        return;
    }

    var row = seq.activeRow;

    // 現在の段がまだ動作中なら待つ
    if (hasRowFlip(state, row)) return;

    // 次に待機している段を探す
    for (var next = row + 1; next < 3; next++) {
        if (hasRowFlip(state, next)) {
            seq.nextRow = next;
            seq.waitUntil = now + 500;
            return;
        }
    }

    // 3段目まで完了したら1段目に戻す
    seq.activeRow = 0;
}

//region previousClockDigit
function previousClockDigit(current, target) {
    var result = "";

    for (var i = 0; i < current.length; i++) {
        var c = current.charAt(i);
        var t = target.charAt(i);

        if (c >= "0" && c <= "9" && t >= "0" && t <= "9") {
            if (c === t) {
                result += c;
            } else {
                result += String((Number(c) + 9) % 10);
            }
        } else {
            result += c;
        }
    }

    return result;
}

//region buildClockFlipQueue
function buildClockFlipQueue(from, to) {
    var queue = [];
    var current = from.text;
    var guard = 0;

    while (current !== to.text && guard < 10) {
        current = previousClockDigit(current, to.text);

        queue.push({
            kind: "clock",
            text: current
        });

        guard++;
    }

    return queue;
}

//region flipCell
function flipCell(g, state, key, region, fp, value, paint) {
    if (state.flip == null) state.flip = {};
    initFlipSequence(state);

    var rec = state.flip[key];
    var row = getFlipRowIndex(key);
    var active = row < 0 || isFlipRowActive(state, key);

    if (rec == null) {
        rec = {
            fp: fp,
            value: value,
            prev: null,
            t0: 0,
            pending: null
        };
        state.flip[key] = rec;
        paint(value);
        return;
    }

    var now = nowMs();

    // 待機中の段：最新情報だけ保存して、現在の値を描画
    if (!active) {
        if (rec.fp !== fp) {
            rec.pending = {
                fp: fp,
                value: value
            };
        }

        paint(rec.value);
        return;
    }

    // 実行中の段：待機中に更新された情報を反映
    if (rec.pending != null) {
        fp = rec.pending.fp;
        value = rec.pending.value;
        rec.pending = null;
    }

    if (rec.fp !== fp) {
        rec.prev = rec.value;
        rec.fp = fp;
        rec.t0 = now;
        rec.clicks = 0;
    }

    rec.value = value;

    var p = 1;

    if (!FLIP_ENABLED || FLIP_DURATION <= 0 || rec.prev == null) {
        rec.prev = null;
    } else {
        p = (now - rec.t0) / FLIP_DURATION;

        if (p >= 1) {
            rec.prev = null;
            p = 1;
        } else if (p < 0) {
            p = 0;
        }
    }

    if (rec.prev == null) {
        paint(rec.value);
        return;
    }

    if (FLIP_SOUND_ENABLED && FLIP_SOUND_CLICKS > 0) {
        var want = Math.floor(p * FLIP_SOUND_CLICKS) + 1;

        if (want > FLIP_SOUND_CLICKS) {
            want = FLIP_SOUND_CLICKS;
        }

        if (want > (rec.clicks == null ? 0 : rec.clicks)) {
            rec.clicks = want;
            playFlipSound(state, now);
        }
    }

    var oldValue = rec.prev;

    flipCompose(g, region, p,
        function () { paint(oldValue); },
        function () { paint(rec.value); });
}

//region flipTimeCell
function flipTimeCell(g, state, key, region, fp, value, paint) {
    if (state.flip == null) state.flip = {};
    initFlipSequence(state);

    var rec = state.flip[key];
    var row = getFlipRowIndex(key);
    var active = row < 0 || isFlipRowActive(state, key);
    var now = nowMs();

    if (rec == null) {
        state.flip[key] = {
            fp: fp,
            value: value,
            finalValue: value,
            prev: null,
            t0: 0,
            queue: [],
            pending: null,
            clicks: 0
        };

        paint(value);
        return;
    }

    // 待機中の段：最新情報を保留
    if (!active) {
        if (rec.fp !== fp) {
            rec.pending = {
                fp: fp,
                value: value
            };
        }

        paint(rec.prev != null ? rec.prev : rec.value);
        return;
    }

    // アニメーション中は現在のステップを完了させる
    if (rec.prev != null && rec.fp !== fp) {
        rec.pending = {
            fp: fp,
            value: value
        };
    }

    // アニメーション中でなければ、新しい目標を反映
    if (rec.prev == null) {
        if (rec.pending != null) {
            fp = rec.pending.fp;
            value = rec.pending.value;
            rec.pending = null;
        }

        if (rec.fp !== fp) {
            var from = rec.value;

            rec.fp = fp;
            rec.finalValue = value;
            rec.queue = [];

            if (FLIP_ENABLED && FLIP_DURATION > 0
                && from.kind === "clock" && value.kind === "clock") {

                rec.queue = buildClockFlipQueue(from, value);
            } else if (FLIP_ENABLED && FLIP_DURATION > 0) {
                rec.queue.push(value);
            }

            if (rec.queue.length > 0) {
                rec.prev = from;
                rec.value = rec.queue.shift();
                rec.t0 = now;
                rec.clicks = 0;
            } else {
                rec.value = value;
                rec.finalValue = value;
            }
        } else {
            rec.finalValue = value;
            if (rec.queue.length === 0) {
                rec.value = value;
            }
        }
    }

    // フリップが無効なら即時表示
    if (!FLIP_ENABLED || FLIP_DURATION <= 0) {
        rec.prev = null;
        rec.queue = [];
        rec.pending = null;
        rec.value = rec.finalValue;
        paint(rec.value);
        return;
    }

    // 現在のステップを進行
    if (rec.prev != null) {
        var p = (now - rec.t0) / FLIP_DURATION;

        if (p >= 1) {
            // 現在のステップ完了
            rec.prev = null;

            // 途中で新しい情報が来ていたら、古いキューを破棄
            if (rec.pending != null) {
                var pending = rec.pending;
                rec.pending = null;

                var from = rec.value;

                rec.fp = pending.fp;
                rec.finalValue = pending.value;
                rec.queue = [];

                if (from.kind === "clock" && pending.value.kind === "clock") {
                    rec.queue = buildClockFlipQueue(from, pending.value);
                } else {
                    rec.queue.push(pending.value);
                }
            }

            // 次のステップへ
            if (rec.queue.length > 0) {
                rec.prev = rec.value;
                rec.value = rec.queue.shift();
                rec.t0 = now;
                rec.clicks = 0;
                p = 0;
            } else {
                rec.value = rec.finalValue;
                paint(rec.value);
                return;
            }
        } else if (p < 0) {
            p = 0;
        }

        if (FLIP_SOUND_ENABLED && FLIP_SOUND_CLICKS > 0) {
            var want = Math.floor(p * FLIP_SOUND_CLICKS) + 1;

            if (want > FLIP_SOUND_CLICKS) {
                want = FLIP_SOUND_CLICKS;
            }

            if (want > (rec.clicks == null ? 0 : rec.clicks)) {
                rec.clicks = want;
                playFlipSound(state, now);
            }
        }

        var oldValue = rec.prev;

        flipCompose(g, region, p,
            function () { paint(oldValue); },
            function () { paint(rec.value); });

        return;
    }

    paint(rec.value);
}

//region buildDigitFlipQueue
function buildDigitFlipQueue(from, to) {
    var queue = [];

    var current = String(from);
    var target = String(to);

    if (!/^[0-9]$/.test(current) || !/^[0-9]$/.test(target)) {
        if (current !== target) queue.push(target);
        return queue;
    }

    var guard = 0;

    while (current !== target && guard < 10) {
        current = String((Number(current) + 9) % 10);
        queue.push(current);
        guard++;
    }

    return queue;
}

//region flipDigitCell
function flipDigitCell(g, state, key, region, fp, value, paint) {
    if (state.flip == null) state.flip = {};
    initFlipSequence(state);

    var rec = state.flip[key];
    var row = getFlipRowIndex(key);
    var active = row < 0 || isFlipRowActive(state, key);
    var now = nowMs();

    if (rec == null) {
        state.flip[key] = {
            fp: fp,
            value: value,
            finalValue: value,
            prev: null,
            t0: 0,
            queue: [],
            pending: null,
            clicks: 0
        };

        paint(value);
        return;
    }

    // 待機中の段
    if (!active) {
        if (rec.fp !== fp) {
            rec.pending = {
                fp: fp,
                value: value
            };
        }

        paint(rec.prev != null ? rec.prev : rec.value);
        return;
    }

    // アニメーション中は最新情報を保留
    if (rec.prev != null && rec.fp !== fp) {
        rec.pending = {
            fp: fp,
            value: value
        };
    }

    // アニメーションしていない場合
    if (rec.prev == null) {
        if (rec.pending != null) {
            fp = rec.pending.fp;
            value = rec.pending.value;
            rec.pending = null;
        }

        if (rec.fp !== fp) {
            var from = rec.value;

            rec.fp = fp;
            rec.finalValue = value;
            rec.queue = [];

            if (FLIP_ENABLED && FLIP_DURATION > 0) {
                rec.queue = buildDigitFlipQueue(from, value);
            }

            if (rec.queue.length > 0) {
                rec.prev = from;
                rec.value = rec.queue.shift();
                rec.t0 = now;
                rec.clicks = 0;
            } else {
                rec.value = value;
                rec.finalValue = value;
            }
        } else {
            rec.finalValue = value;

            if (rec.queue.length === 0) {
                rec.value = value;
            }
        }
    }

    // フリップ無効
    if (!FLIP_ENABLED || FLIP_DURATION <= 0) {
        rec.prev = null;
        rec.queue = [];
        rec.pending = null;
        rec.value = rec.finalValue;
        paint(rec.value);
        return;
    }

    // 現在のステップを進行
    if (rec.prev != null) {
        var p = (now - rec.t0) / FLIP_DURATION;

        if (p >= 1) {
            rec.prev = null;

            // 最新情報があれば古いキューを破棄
            if (rec.pending != null) {
                var pending = rec.pending;
                rec.pending = null;

                var from = rec.value;

                rec.fp = pending.fp;
                rec.finalValue = pending.value;
                rec.queue = buildDigitFlipQueue(from, pending.value);
            }

            // 次の数字へ
            if (rec.queue.length > 0) {
                rec.prev = rec.value;
                rec.value = rec.queue.shift();
                rec.t0 = now;
                rec.clicks = 0;
                p = 0;
            } else {
                rec.value = rec.finalValue;
                paint(rec.value);
                return;
            }
        } else if (p < 0) {
            p = 0;
        }

        if (FLIP_SOUND_ENABLED && FLIP_SOUND_CLICKS > 0) {
            var want = Math.floor(p * FLIP_SOUND_CLICKS) + 1;

            if (want > FLIP_SOUND_CLICKS) {
                want = FLIP_SOUND_CLICKS;
            }

            if (want > (rec.clicks == null ? 0 : rec.clicks)) {
                rec.clicks = want;
                playFlipSound(state, now);
            }
        }

        var oldValue = rec.prev;

        flipCompose(g, region, p,
            function () { paint(oldValue); },
            function () { paint(rec.value); });

        return;
    }

    paint(rec.value);
}

//region flipServiceCell
function flipServiceCell(g, state, key, region, fp, value, arrival, rowTop, rowH, big) {
    if (state.flip == null) state.flip = {};
    initFlipSequence(state);

    var rec = state.flip[key];
    var row = getFlipRowIndex(key);
    var active = row < 0 || isFlipRowActive(state, key);
    var now = nowMs();

    function paint(v) {
        drawServiceBadge(g, state, v, arrival, rowTop, rowH, big);
    }

    function getOrderedServices() {
        var list = [];

        var svcTableNow = serviceTable(state.rt);

        for (var i = 0; i < svcTableNow.length; i++) {
            var rule = svcTableNow[i];
            if (rule.order == null || rule.zh == null || rule.en == null) continue;

            list.push({
                zh: String(rule.zh),
                en: String(rule.en),
                color: parseHex(rule.color),
                fill: new Color(parseHex(rule.color)),
                order: Number(rule.order)
            });
        }

        list.sort(function (a, b) {
            return a.order - b.order;
        });

        return list;
    }

    if (rec == null) {
        state.flip[key] = {
            fp: fp,
            value: value,
            prev: null,
            t0: 0,
            queue: [],
            current: value,
            pending: null
        };

        paint(value);
        return;
    }

    // 待機中の段は最新情報だけ保存し、現在の種別を描画
    if (!active) {
        if (rec.fp !== fp) {
            rec.pending = {
                fp: fp,
                value: value
            };
        }

        paint(rec.current);
        return;
    }

    // 実行段になったら保留情報を反映
    if (rec.pending != null) {
        fp = rec.pending.fp;
        value = rec.pending.value;
        rec.pending = null;
    }

    // 目標種別が変わった場合のみ切り替え順を作る
    if (rec.fp !== fp) {
        var from = rec.current || rec.value;
        var target = value;
        var services = getOrderedServices();

        rec.fp = fp;
        rec.value = target;
        rec.queue = [];
        rec.current = from;
        rec.prev = null;

        var fromOrder = from.order == null ? null : Number(from.order);
        var toOrder = target.order == null ? null : Number(target.order);

        if (fromOrder != null && toOrder != null
            && fromOrder !== toOrder
            && FLIP_ENABLED && FLIP_DURATION > 0) {

            var currentOrder = fromOrder;
            var guard = 0;

            while (currentOrder !== toOrder && guard < services.length) {
                currentOrder = currentOrder % services.length + 1;

                for (var j = 0; j < services.length; j++) {
                    if (services[j].order === currentOrder) {
                        rec.queue.push(services[j]);
                        break;
                    }
                }

                guard++;
            }

            if (rec.queue.length > 0) {
                rec.queue[rec.queue.length - 1] = target;
            }
        }

        if (rec.queue.length > 0) {
            rec.prev = rec.current;
            rec.next = rec.queue.shift();
            rec.t0 = now;
            rec.clicks = 0;
        }
    } else {
        rec.value = value;
    }

    if (!FLIP_ENABLED || FLIP_DURATION <= 0 || rec.prev == null) {
        rec.prev = null;
        rec.current = rec.value;
        paint(rec.current);
        return;
    }

    var p = (now - rec.t0) / FLIP_DURATION;

    if (p >= 1) {
        rec.current = rec.next;
        rec.prev = null;
        rec.next = null;

        if (rec.queue.length > 0) {
            rec.prev = rec.current;
            rec.next = rec.queue.shift();
            rec.t0 = now;
            rec.clicks = 0;
            p = 0;
        } else {
            paint(rec.current);
            return;
        }
    } else if (p < 0) {
        p = 0;
    }

    if (FLIP_SOUND_ENABLED && FLIP_SOUND_CLICKS > 0) {
        var want = Math.floor(p * FLIP_SOUND_CLICKS) + 1;

        if (want > FLIP_SOUND_CLICKS) {
            want = FLIP_SOUND_CLICKS;
        }

        if (want > (rec.clicks == null ? 0 : rec.clicks)) {
            rec.clicks = want;
            playFlipSound(state, now);
        }
    }

    flipCompose(
        g,
        region,
        p,
        function () { paint(rec.prev); },
        function () { paint(rec.next); }
    );
}

//region hasActiveFlip
function hasActiveFlip(state) {
    if (!FLIP_ENABLED) return false;

    initFlipSequence(state);

    // 段の切り替え待ち中も再描画する
    if (state.flipSequence.nextRow != null) return true;

    if (state.flip == null) return false;

    for (var k in state.flip) {
        var rec = state.flip[k];
        if (rec == null) continue;

        if (rec.prev != null) return true;
        if (rec.queue != null && rec.queue.length > 0) return true;
        if (rec.pending != null) return true;
    }

    return false;
}

//region listSize
function listSize(list) {
    if (list == null) return 0;
    try { if (typeof list.size === "function") return list.size(); } catch (e) { }
    try { if (list.length != null) return list.length; } catch (e) { }
    return 0;
}

//region listGet
function listGet(list, i) {
    if (list == null) return null;
    try { if (typeof list.get === "function") return list.get(i); } catch (e) { }
    try { return list[i]; } catch (e) { }
    return null;
}

//region currentStationId
function currentStationId(pids, stations) {
    if (pids == null || stations == null || stations.length === 0) return null;

    var targets = null;
    try { targets = pids.getTargetPlatformIds(); } catch (e) { targets = null; }
    var tn = listSize(targets);
    if (tn > 0) {
        for (var i = 0; i < stations.length; i++) {
            if (stations[i].pids == null) continue;
            for (var j = 0; j < tn; j++) {
                if (stations[i].pids[String(listGet(targets, j))] === true) return stations[i].id;
            }
        }
    }

    var st = null;
    try { st = pids.station(); } catch (e) { st = null; }
    if (st != null) {
        var nm = cjkPart(stripExtra(safeStr(st.getName())));
        if (nm !== "") {
            for (var i = 0; i < stations.length; i++) {
                if (cjkPart(stations[i].name) === nm) return stations[i].id;
            }
        }
    }
    return null;
}

//region badgeWidthFor
function badgeWidthFor(g, state, svc) {
    if (BADGE_UNIFORM_WIDTH) return L.badgeW;
    var F = state.fonts;
    var wZh = (svc == null || svc.zh === "") ? 0 : textWidth(g, svc.zh, F.badge, F.badge) / T.k;
    var wEn = (svc == null || svc.en === "") ? 0 : textWidth(g, svc.en, F.badgeEn, F.badgeEn) / T.k;
    var gap = (svc != null && svc.zh !== "" && svc.en !== "") ? L.badgeTextGap : 0;
    return Math.max(L.badgeWMin, wZh + gap + wEn + L.badgePadX * 2);
}


//region drawRow
function drawRow(g, state, arrival, rowTop, rowH, big) {

    var F = state.fonts;
    var cy = rowTop + rowH / 2;
    var rowId = (rowTop === L.row1Top) ? "r0" : (rowTop === L.row2Top ? "r1" : "r2");

    var svc = resolveService(arrival, state.rt);
    svc.fill = svc.color != null ? new Color(svc.color) : intColor(arrival.routeColor(), C_BADGE);

    var bw = badgeWidthFor(g, state, svc);

    // 车辆数表示区域
    var showCars = (state != null && state.rt != null && state.rt.showCars != null)
        ? state.rt.showCars : SHOW_CAR_COUNT;
    var carAreaW = showCars ? carAreaWidth : 0;
    var destX = L.padL + bw + L.badgeGap;
    var destW = L.destRight - destX - carAreaW;

    var carX0 = destX + destW;
    var carX1 = L.destRight;

    // 種別枠
    var badgeRegion = { x0: L.padL, x1: L.padL + bw, y0: rowTop, y1: rowTop + rowH };
    cellFrame(g, badgeRegion.x0, badgeRegion.y0, badgeRegion.x1, badgeRegion.y1);
    flipServiceCell(g, state, rowId + "b", badgeRegion,
                svc.zh + "\u0001" + svc.en + "\u0001" + svc.fill.getRGB(),
                svc, arrival, rowTop, rowH, big);
    addSeam(state, badgeRegion.x0, badgeRegion.x1, cy);

    // 行先枠
    if (destW > 8) {
        g.setColor(col(C_PANEL));
        fRound(g, destX, rowTop + 0.35, destX + destW, rowTop + rowH - 0.35, L.destRadius);
        cellFrame(g, destX, rowTop + 0.35, destX + destW, rowTop + rowH - 0.35);
    }

    // 车辆数框（CARS=0 时整块不画，宽度已还给目的地）
    if (showCars) {
        g.setColor(col(C_PANEL));
        fRound(g, carX0, rowTop + 0.35, carX1, rowTop + rowH - 0.35, L.destRadius);
        cellFrame(g, carX0, rowTop + 0.35, carX1, rowTop + rowH - 0.35);

        addSeam(state, carX0, carX1, cy);

        var carRegion = {x0: carX0, x1: carX1, y0: rowTop, y1: rowTop + rowH};

        var carCount = arrival.carCount();
        flipCell(g, state, rowId + "c", carRegion, String(carCount), carCount,
        function (v) {
        drawMixedCentered(g, v + "节", "", (carX0 + carX1) / 2, cy + 1, F.col, F.colCjk, C_WHITE, C_WHITE, 0);
        });
    }

    // 行先文字
    // 行先文字
    var dest = splitName(safeStr(arrival.destination()));
    var destRegion = {
        x0: destX,
        x1: destX + destW,
        y0: rowTop,
        y1: rowTop + rowH
    };

    flipCell(g, state, rowId + "d", destRegion, dest.cjk + "\u0001" + dest.latin, dest,
        function(v) {
            var dCjk = big ? F.destCjkBig : F.destCjk;
            var dLat = big ? F.destLatBig : F.destLat;
            var dBase = cy + (big ? 2.0 : 1.6);
            var dx = destX + 2.0;

            dx = drawMixed(g, v.cjk, dx, dBase, dLat, dCjk, C_WHITE, C_WHITE, 0);

            if (v.latin !== "") {
                drawMixed(g, v.latin, dx + 1.6, dBase - (big ? 0.15 : 0.1), dLat, dCjk, C_SUB, C_SUB, 0);
            }
        }
    );

    if (destW > 8) {
        addSeam(state, destX, destX + destW, cy);
    }

    var platNo = extractPlatformNo(safeStr(arrival.platformName()));
    var pr = big ? L.platR : L.platR * 0.9;

    var platCellX0 = L.platCx - L.platCellW / 2;
    var platCellX1 = L.platCx + L.platCellW / 2;

    var platRegion = {
        x0: platCellX0,
        x1: platCellX1,
        y0: rowTop,
        y1: rowTop + rowH
    };

    var platColor = pickColor(
        PLATFORM_COLOR_FROM, arrival, state.line, svc, C_PLAT_BG
    );

    flipCell(g, state, rowId + "p", platRegion, String(platNo), platNo, function(v) {
        // 外側の枠
        cellFrame(g, platCellX0, rowTop, platCellX1, rowTop + rowH);

        // 内側の円
        g.setColor(platColor);
        fOval(g, L.platCx, cy, pr, pr);

        drawCentered(g, String(v), L.platCx, cy + (big ? 1.4 : 1.2), big ? F.platBig : F.plat, C_PLAT_FG);
        }
    );

    addSeam(state, platCellX0, platCellX1, cy);
    var tBase = cy + (big ? 1.7 : 1.45);

    var timeRegion = { x0: L.timeCellX0, x1: L.timeCellX1, y0: rowTop, y1: rowTop + rowH };

    var tv = timeValue(arrival, state.rt);

    paintTime(g, state, tv, big, tBase, rowId, rowTop, rowH);

    var tw = timeContentWidth(g, state, tv, big);

    addSeam(state, L.timeRight - tw - L.timeCellPad, L.timeRight + L.timeCellPad, cy);
}

//region readRuntimeParams
/* 从 JCM 的「自定信息」读运行期参数。在 PIDS 方块的自定信息里写
   （多个参数用空格、逗号或换行分隔，不区分大小写）：

       MINUTES=3        倒计时门槛：剩余不超过 3 分钟才显示分钟倒计时
       TIME=DEP         时间基准用「开出时间」（默认）
       TIME=ARR         时间基准用「到达时间」

   不写就用脚本顶部常量的默认值。参数会进内容签名，改完会自动重绘。 */
function readRuntimeParams(pids) {
    var rt = { countdownMin: COUNTDOWN_WITHIN_MINUTES, timeSource: TIME_SOURCE,
               secondsBelowMinute: TIME_SECONDS_BELOW_MINUTE,
               anyColor: LINE_FALLBACK_ANY_COLOR,
               showCars: SHOW_CAR_COUNT,
               serviceTable: SERVICE_TABLE_DEFAULT };
    if (pids == null) return rt;

    var raw = "";
    var i, m, t;
    for (i = 0; i < 8; i++) {
        m = null;
        try { m = pids.getCustomMessage(i); } catch (e) { m = null; }
        if (m != null) {
            t = String(m);
            if (t.replace(/\s/g, "") !== "") raw += " " + t;
        }
    }
    if (raw.replace(/\s/g, "") === "") return rt;

    var tokens = raw.split(/[\s,;]+/);
    for (i = 0; i < tokens.length; i++) {
        var tok = tokens[i];
        var eq = tok.indexOf("=");
        if (eq <= 0) continue;
        var key = tok.substring(0, eq).toUpperCase();
        var val = tok.substring(eq + 1).trim();
        if (key === "MINUTES") {
            var n = parseInt(val, 10);
            if (!isNaN(n) && n >= 0 && n <= 999) rt.countdownMin = n;
        } else if (key === "SECS" || key === "SECONDS") {
            var sv = val.toUpperCase();
            if (sv === "1" || sv === "ON" || sv === "TRUE" || sv === "YES") rt.secondsBelowMinute = true;
            else if (sv === "0" || sv === "OFF" || sv === "FALSE" || sv === "NO") rt.secondsBelowMinute = false;
        } else if (key === "SVC" || key === "TABLE" || key === "SERVICES") {
            var tv2 = val.toUpperCase();
            if (tv2 === "HKL" || tv2 === "CN" || tv2 === "A") rt.serviceTable = "HKL";
            else if (tv2 === "JA" || tv2 === "3818" || tv2 === "B") rt.serviceTable = "3818";
        } else if (key === "CARS" || key === "CAR") {
            var cv = val.toUpperCase();
            if (cv === "1" || cv === "ON" || cv === "TRUE" || cv === "YES") rt.showCars = true;
            else if (cv === "0" || cv === "OFF" || cv === "FALSE" || cv === "NO") rt.showCars = false;
        } else if (key === "ANYCOLOR" || key === "ANY" || key === "ANYC") {
            var av = val.toUpperCase();
            if (av === "1" || av === "ON" || av === "TRUE" || av === "YES") rt.anyColor = true;
            else if (av === "0" || av === "OFF" || av === "FALSE" || av === "NO") rt.anyColor = false;
        } else if (key === "TIME") {
            var u = val.toUpperCase();
            if (u === "DEP" || u === "DEPART" || u === "DEPARTURE") rt.timeSource = "departure";
            else if (u === "ARR" || u === "ARRIVE" || u === "ARRIVAL") rt.timeSource = "arrival";
        }
    }
    return rt;
}

//region timeValue
function timeValue(arrival, rt) {
    var tvSrc = (rt != null && rt.timeSource) ? rt.timeSource : TIME_SOURCE;
    var tvLimit = (rt != null && rt.countdownMin != null)
        ? rt.countdownMin : COUNTDOWN_WITHIN_MINUTES;
    var tvSecs = (rt != null && rt.secondsBelowMinute != null)
        ? rt.secondsBelowMinute : TIME_SECONDS_BELOW_MINUTE;
    var when = tvSrc === "departure"
        ? num(arrival.departureTime())
        : num(arrival.arrivalTime());
    var ms = when - nowMs();

    if (ms < tvLimit * 60000) {
        if (ms < 60000 && tvSecs) {
            var sec = Math.floor(ms / 1000);
            if (sec < 0) sec = 0;
            return { kind: "sec", n: sec, style: TIME_SECONDS_STYLE };
        }
        var n = Math.floor(ms / 60000);
        if (n < 0) n = 0;
        return { kind: "min", n: n, en: ms <= 120000 ? "min" : "mins" };
    }
    var d = new Date(when);
    return { kind: "clock", text: pad2(d.getHours()) + ":" + pad2(d.getMinutes()) };
}

//region timeFingerprint
function timeFingerprint(tv) {
    if (tv.kind === "clock") return "c" + tv.text;
    if (tv.kind === "sec") return "s" + tv.n + tv.style;
    return "m" + tv.n + tv.en;
}

//region timeContentWidth
function timeContentWidth(g, state, tv, big) {
    var F = state.fonts;

    if (tv.kind === "clock" || (tv.kind === "sec" && tv.style === "clock")) {
        return 4 * L.timeDigitW
            + 4 * L.timeDigitGap
            + L.timeColonW;
    }

    var unitF = big ? F.timeUnitBig : F.timeUnit;
    var unitCjk = big ? F.unitCjkBig : F.unitCjk;

    var zhUnit = tv.kind === "sec" ? "秒" : "分鐘";
    var enUnit = tv.kind === "sec" ? "sec" : tv.en;

    var wUnit = Math.max(
        textWidth(g, zhUnit, unitCjk, unitCjk) / T.k,
        textWidth(g, enUnit, unitF, unitF) / T.k
    );

    var digits = String(tv.n);

    return digits.length * L.timeDigitW
        + (digits.length - 1) * L.timeDigitGap
        + 0.9
        + wUnit;
}

//region paintTime
function paintTime(g, state, tv, big, base, rowId, rowTop, rowH) {
    var F = state.fonts;

    var isClock = tv.kind === "clock"
        || (tv.kind === "sec" && tv.style === "clock");

    // 数字文字列
    var digits;
    if (isClock) {
        digits = tv.kind === "clock"
            ? tv.text
            : "00:" + pad2(tv.n % 60);
    } else {
        digits = String(tv.n);
    }

    // 使用フォント
    var font = isClock
        ? (big ? F.clockBig : F.clock)
        : (big ? F.timeNumBig : F.timeNum);

    // 表示領域をクリア
    g.setColor(col(C_PANEL));
    fRect(
        g,
        L.timeCellX0,
        rowTop + 0.35,
        L.timeCellX1,
        rowTop + rowH - 0.35
    );

    var x;

    if (isClock) {
        // HH:mm
        var totalW =
            4 * L.timeDigitW +
            4 * L.timeDigitGap +
            L.timeColonW;

        x = L.timeRight - totalW;

        var digitIndex = 0;

        for (var i = 0; i < digits.length; i++) {
            var ch = digits.charAt(i);

            if (ch === ":") {
                drawCentered(
                    g,
                    ":",
                    x + L.timeColonW / 2,
                    base,
                    font,
                    C_WHITE
                );

                x += L.timeColonW + L.timeDigitGap;
            } else {
                drawTimeDigitCell(
                    g, state,
                    rowId + "t" + digitIndex,
                    ch,
                    x,
                    rowTop,
                    rowH,
                    font,
                    base
                );

                digitIndex++;
                x += L.timeDigitW + L.timeDigitGap;
            }
        }

        return;
    }

    // 分・秒カウントダウン
    var unitF = big ? F.timeUnitBig : F.timeUnit;
    var unitCjk = big ? F.unitCjkBig : F.unitCjk;

    var zhUnit = tv.kind === "sec" ? "秒" : "分鐘";
    var enUnit = tv.kind === "sec" ? "sec" : tv.en;

    var wUnit = Math.max(
        textWidth(g, zhUnit, unitCjk, unitCjk) / T.k,
        textWidth(g, enUnit, unitF, unitF) / T.k
    );

    var gap = 0.9;

    var numW =
        digits.length * L.timeDigitW +
        (digits.length - 1) * L.timeDigitGap;

    x = L.timeRight - numW - gap - wUnit;

    // 数字は右端からキーを割り当てる
    for (var j = 0; j < digits.length; j++) {
        var ch = digits.charAt(j);
        var rightIndex = digits.length - 1 - j;

        drawTimeDigitCell(
            g, state,
            rowId + "t" + rightIndex,
            ch,
            x,
            rowTop,
            rowH,
            font,
            base
        );

        x += L.timeDigitW + L.timeDigitGap;
    }

    /* 単位表示：「秒」在接缝线上方、「sec」在下方。
       距离直接相对接缝给固定值，不跟随行高和字号 ——
       第一班是 8.2 高的行配 3.20 号字，第二三班是 7.1 配 2.60，
       按比例算的话 sec 会比 min 多往下 0.5，两种字号看着不齐。 */
    var ux = L.timeRight - wUnit;

    var seamY = rowTop + rowH / 2;

    drawMixed(
        g, zhUnit, ux, seamY - UNIT_GAP_ABOVE,
        unitF, unitCjk,
        C_WHITE, C_WHITE, 0
    );

    drawMixed(
        g, enUnit, ux, seamY + UNIT_GAP_BELOW,
        unitF, unitCjk,
        C_WHITE, C_WHITE, 0
    );
}

//region drawClock
function drawClock(g, state, txt, big, base) {
    var f = big ? state.fonts.clockBig : state.fonts.clock;
    var w = textWidth(g, txt, f, f) / T.k;
    drawMixed(g, txt, L.timeRight - w, base, f, f, C_WHITE, C_WHITE, 0);
}

//region drawTimeDigitCell
function drawTimeDigitCell(g, state, key, digit, x, rowTop, rowH, font, base) {
    var w = L.timeDigitW;

    var region = {
        x0: x,
        x1: x + w,
        y0: rowTop,
        y1: rowTop + rowH
    };

    // セル背景
    g.setColor(col(C_PANEL));
    fRound(
        g,
        x,
        rowTop + 0.35,
        x + w,
        rowTop + rowH - 0.35,
        L.destRadius
    );

    cellFrame(g, x, rowTop, x + w, rowTop + rowH);

    flipDigitCell(
        g,
        state,
        key,
        region,
        String(digit),
        String(digit),
        function(v) {
            drawCentered(
                g,
                String(v),
                x + w / 2,
                base,
                font,
                C_WHITE
            );
        }
    );
}

//region drawTimeDigit
function drawTimeDigit(g, state, key, digit, x, rowTop, rowH, big, base) {
    var F = state.fonts;
    var font = big ? F.clockBig : F.clock;

    var w = L.timeDigitW;
    var region = {
        x0: x,
        x1: x + w,
        y0: rowTop,
        y1: rowTop + rowH
    };

    // セル背景と枠
    g.setColor(col(C_PANEL));
    fRound(
        g,
        region.x0,
        rowTop + 0.35,
        region.x1,
        rowTop + rowH - 0.35,
        L.destRadius
    );

    cellFrame(g, region.x0, region.y0, region.x1, region.y1);

    flipCell(
        g,
        state,
        key,
        region,
        String(digit),
        String(digit),
        function(v) {
            drawCentered(
                g,
                String(v),
                x + w / 2,
                base,
                font,
                C_WHITE
            );
        }
    );

    return x + w;
}

//region drawServiceBadge
function drawServiceBadge(g, state, svc, arrival, rowTop, rowH, big) {
    var F = state.fonts;
    var cy = rowTop + rowH / 2;

    var zhFont = F.badge;          
    var enFont = F.badgeEn;

    var zh = svc.zh == null ? "" : String(svc.zh);
    var en = svc.en == null ? "" : String(svc.en);

    var wZh = zh === "" ? 0 : textWidth(g, zh, zhFont, zhFont) / T.k;
    var textGap = (zh !== "" && en !== "") ? L.badgeTextGap : 0;

    var autoW = wZh + textGap + (en === "" ? 0 : textWidth(g, en, enFont, enFont) / T.k)
                + L.badgePadX * 2;
    var bw = BADGE_UNIFORM_WIDTH ? L.badgeW : Math.max(L.badgeWMin, autoW);

    var enAvail = bw - L.badgePadX * 2 - wZh - textGap;
    var indent = 0;
    if (enAvail > 1 && BADGE_LINE2_INDENT > 0) {
        indent = textWidth(g, spaces(BADGE_LINE2_INDENT), enFont, enFont) / T.k;
        if (indent > enAvail * 0.35) indent = enAvail * 0.35;
    }

    /* 折行只算一次。折完还要按【最宽的那一行】缩字号 ——
       否则 Com. Spec. Rapid 折成 Com. / Spec. Rapid 时
       第二行仍然超出徽章，会被直接裁掉。 */
    var lines = en === '' ? [] : [en];

    if (en !== '') {
        var fullEnW = textWidth(g, en, enFont, enFont) / T.k;

        if (fullEnW > enAvail) {
            lines = wrapWords(g, en, enFont, enAvail, enAvail, 2);

            var widest = 0;
            for (var wi = 0; wi < lines.length; wi++) {
                var ww = textWidth(g, lines[wi], enFont, enFont) / T.k
                         + (wi > 0 ? indent : 0);
                if (ww > widest) widest = ww;
            }
            if (widest > enAvail && widest > 0) {
                enFont = scaleFont(enFont, enAvail / widest);
            }
        }
    }

    var ls = Math.min(L.badgeLineGap, rowH * 0.52);

    var italic = BADGE_ITALIC_ALL || (BADGE_ITALIC_WHEN_WRAPPED && lines.length > 1);
    var shear = italic ? BADGE_ITALIC_SHEAR : 0;

    var enUnits = enFont.getSize() / T.k;
    var zhUnits = zhFont.getSize() / T.k;
    var blockH = lines.length > 1 ? (ls + enUnits * 0.90) : enUnits;
    var needH = Math.max(blockH, zhUnits * 0.92);
    var availH = rowH - 0.4;
    if (needH > availH && needH > 0) {
        var k = availH / needH;
        enFont = scaleFont(enFont, k);
        zhFont = scaleFont(zhFont, k);
        enUnits = enFont.getSize() / T.k;
        ls = ls * k;
    }

    g.setColor(svc.fill != null ? svc.fill
        : (svc.color != null ? new Color(svc.color) : intColor(arrival.routeColor(), C_BADGE)));
    fRound(g, L.padL, rowTop, L.padL + bw, rowTop + rowH, L.badgeRadius);

    var startX = L.padL + L.badgePadX;
    if (startX < L.padL + L.badgePadX * 0.5) startX = L.padL + L.badgePadX * 0.5;

    var base = cy + zhUnits * 0.37;
    var cjkCenter = (zh === "") ? cy : (base - zhUnits * 0.40);

    var bx = startX;
    if (zh !== "") {
        bx = drawMixed(g, zh, bx, base, enFont, zhFont, C_WHITE, C_WHITE, 0);
    }

    if (lines.length > 0) {
        var ex = bx + textGap - 1;
    var lineCount = lines.length;
    var first = cjkCenter + (lineCount > 1
        ? (ls * (lineCount - 1)) / 2
        : 0) + enUnits * 0.38;

    for (var j = 0; j < lineCount; j++) {
        drawTextSheared(g, lines[j], ex + (j > 0 ? indent : 0), first + ls * j - (lineCount > 1 ? ls * (lineCount - 1) : 0), enFont, C_WHITE, shear);
        }
    }

    return bw;
}

//region spaces
function spaces(n) {
    var s = "";
    for (var i = 0; i < n; i++) s += " ";
    return s;
}

//region drawTextSheared
function drawTextSheared(g, text, x, baseY, font, color, shear) {
    if (text == null || text === "") return;
    g.setFont(font);
    g.setColor(col(color));

    if (shear <= 0) {
        g.drawString(text, px(x), py(baseY));
        return;
    }

    var saved = g.getTransform();
    g.shear(-shear, 0);
    var dx = px(x), dy = py(baseY);
    g.drawString(text, Math.round(dx + shear * dy), Math.round(dy));
    g.setTransform(saved);
}

//region isDirectionExtra
function isDirectionExtra(extra) {
    if (extra == null) return false;
    var t = String(extra).toLowerCase().replace(/\s/g, "");
    if (t === "") return false;
    for (var i = 0; i < SERVICE_IGNORE_EXTRA.length; i++) {
        var k = String(SERVICE_IGNORE_EXTRA[i]).toLowerCase();
        if (k !== "" && t.indexOf(k) >= 0) return true;
    }
    return false;
}

//region serviceLabelSource
function serviceLabelSource(arrival) {
    var num = safeStr(arrival.routeNumber()).trim();
    if (num !== "") return num;
    return safeStr(arrival.routeName()).trim();   
}

//region matchAnyKewword
function matchAnyKeyword(name, text) {
    if (name == null) return false;
    if (typeof name === "string") {
        return name !== "" && text.indexOf(name) >= 0;
    }
    var n = name.length;
    if (n == null) return false;
    for (var i = 0; i < n; i++) {
        var k = String(name[i]);
        if (k !== "" && text.indexOf(k) >= 0) return true;
    }
    return false;
}

//region wrapWords
function wrapWords(g, text, font, availHead, availTail, maxLines) {
    if (text == null || text === "") return [];
    if (availHead <= 0) return [text];
    if (textWidth(g, text, font, font) / T.k <= availHead) return [text];
    if (maxLines < 2) return [text];

    var pts = splitPoints(text);
    if (pts.length === 0) return [text];

    var bestPos = -1, bestScore = -1;
    for (var i = 0; i < pts.length; i++) {
        var head = trimEnd(text.substring(0, pts[i]));
        var tail = trimStart(text.substring(pts[i]));
        if (head === "" || tail === "") continue;
        var wh = textWidth(g, head, font, font) / T.k;
        var wt = textWidth(g, tail, font, font) / T.k;
        if (wh > availHead || wt > availTail) continue;
        var score = Math.min(wh, wt) / Math.max(wh, wt);   
        if (score > bestScore) { bestScore = score; bestPos = pts[i]; }
    }
    if (bestPos < 0) bestPos = pts[Math.floor((pts.length - 1) / 2)];

    return [trimEnd(text.substring(0, bestPos)), trimStart(text.substring(bestPos))];
}

//region splitPoints
function splitPoints(text) {
    var pts = [];
    var s = String(text);
    for (var i = 0; i < s.length - 1; i++) {
        var ch = s.charAt(i);
        if (ch === " ") {
            pts.push(i + 1);
        } else if (ch === "." && s.charAt(i + 1) !== " ") {
            pts.push(i + 1);
        }
    }
    return pts;
}

//region trimStart
function trimStart(s) {
    return String(s).replace(/^\s+/, "");
}

//region trimEnd
function trimEnd(s) {
    return String(s).replace(/\s+$/, "");
}

//region scaleFont
function scaleFont(font, k) {
    var s = font.getSize() * k;
    if (s < 4) s = 4;
    return font.deriveFont(font.getStyle(), s);
}

//region drawRouteMap
function drawRouteMap(g, state, line, barColor) {
    var F = state.fonts;
    var n = line.stations.length;
    if (n === 0) return;

    var x0 = L.barX0, x1 = L.barX1;
    var step = n === 1 ? 0 : (x1 - x0) / (n - 1);
    var showEn = step > 12.0;
    var minX = L.padL, maxX = DW - L.padR;

    var maxNameW = 0;
    for (var i = 0; i < n; i++) {
        var w = textWidth(g, cjkPart(line.stations[i].name), F.stnCjk, F.stnCjk) / T.k;
        if (w > maxNameW) maxNameW = w;
    }
    var need = maxNameW / 1.15;                   
    var labelEvery = 1;
    while (labelEvery < 21) {
        var sameRow = (labelEvery % 2 === 1 ? 2 : 1) * labelEvery * step;
        if (sameRow >= need) break;
        labelEvery += 1;
        if (labelEvery === 2) labelEvery = 3;      
    }

    var hereIndex = -1;

    if (line.hereId != null) {
        for (var j = 0; j < n; j++) {
            if (line.stations[j].id === line.hereId) {
                hereIndex = j;
                break;
            }
        }
    }

    g.setColor(barColor);
    fRound(g, x0, L.barY - L.barH / 2, x1, L.barY + L.barH / 2, L.barH / 2);

    for (var i = 0; i < n; i++) {
        var st = line.stations[i];
        var cx = x0 + step * i;
        var isMajor = line.majors[st.id] === true;
        var isPassed = hereIndex >= 0 && i < hereIndex;
        var isStop = line.stopsOf[st.id] !== false && !isPassed;

        if (isMajor) {
            drawTerminalDot(g, cx, L.barY, 1.75, 0.42, barColor, st.id === line.terminusId, isStop);
        } else if (isStop) {
            drawStopDot(g, cx, L.barY, 1.0, barColor);
        } else {
            g.setColor(col(C_DOT_OFF));
            fOval(g, cx, L.barY, 1.0, 1.0);
        }

        var up = (i % 2) === 0;
        if (labelEvery > 1 && (i % labelEvery) !== 0 && !isMajor) continue;

        var zh = cjkPart(st.name);
        var en = nonCjkPart(st.name);
        var wZh = zh === "" ? 0 : textWidth(g, zh, F.stnCjk, F.stnCjk) / T.k;
        var wEn = en === "" ? 0 : textWidth(g, en, F.stnLat, F.stnLat) / T.k;

        drawMixed(g, zh, clamp(cx - wZh / 2, minX, maxX - wZh),
                  up ? L.topCjkBase : L.botCjkBase, F.stnLat, F.stnCjk, C_WHITE, C_WHITE, 0);

        if (showEn && en !== "") {
            drawMixed(g, en, clamp(cx - wEn / 2, minX, maxX - wEn),
                      up ? L.topLatBase : L.botLatBase, F.stnLat, F.stnCjk, C_DIM, C_DIM, 0);
        }

        var nameW = SEAM_ON_ROUTE_MAP ? Math.max(wZh, wEn) : 0;
        if (nameW > 0) {
            var nx = clamp(cx - nameW / 2, minX, maxX - nameW);
            addSeam(state, nx, nx + nameW,
                    textCellCenter(up ? L.topCjkBase : L.botCjkBase,
                                   L.stnCjkSize, L.stnCjkSize));
            if (showEn && en !== "") {
                addSeam(state, nx, nx + nameW,
                        textCellCenter(up ? L.topLatBase : L.botLatBase,
                                       L.stnLatSize, L.stnLatSize));
            }
        }
    }
}

//region stationKey
function stationKey(plat) {
    var sid = null;
    try { sid = plat.getStationId(); } catch (e) { sid = null; }
    if (sid != null) {
        var ss = "" + sid;
        if (ss !== "") return ss;
    }
    try { return "" + plat.getPlatformId(); } catch (e2) { return "?"; }
}

//region routeCovers
function routeCovers(plats, stopSet) {
    var have = {};
    for (var i = 0; i < plats.size(); i++) {
        have[stationKey(plats.get(i))] = true;
    }
    for (var k in stopSet) {
        if (stopSet[k] === true && have[k] !== true) return false;
    }
    return true;
}

//region pickLine
function pickLine(arrivals, state, pids) {
    if (state == null) state = {};
    var all = [];
    for (var i = 0; i < 16; i++) {
        var a = arrivals.get(i);
        if (a == null) break;
        all.push(a);
    }
    if (all.length === 0) return null;

    var firstRoute = safeRoute(all[0]);
    var stopSet = {};
    var stopCount = 0;
    if (firstRoute != null) {
        var firstPlats0 = firstRoute.getPlatforms();
        if (firstPlats0 != null) {
            for (var i = 0; i < firstPlats0.size(); i++) {
                var pk0 = stationKey(firstPlats0.get(i));
                if (stopSet[pk0] !== true) { stopSet[pk0] = true; stopCount++; }
            }
        }
    }

    var firstColor = null;
    if (firstRoute != null) {
        try { firstColor = String(firstRoute.getColor()); } catch (e) { firstColor = null; }
    }

    var firstSize = 0;
    if (firstRoute != null) {
        var firstPlatsS = firstRoute.getPlatforms();
        if (firstPlatsS != null) firstSize = firstPlatsS.size();
    }

    var best = null, bestCount = firstSize;
    var pass = 0;
    var anyColorRt = (state != null && state.rt != null && state.rt.anyColor != null)
        ? state.rt.anyColor : LINE_FALLBACK_ANY_COLOR;
    var passMax = anyColorRt ? 2 : 1;
    for (pass = 0; pass < passMax && best == null; pass++) {
        for (var i = 0; i < all.length; i++) {
            var candRoute = safeRoute(all[i]);
            if (candRoute == null) continue;
            var candPlats = candRoute.getPlatforms();
            if (candPlats == null) continue;
            var candSize = candPlats.size();
            if (candSize <= bestCount) continue;   
            if (pass === 0 && firstColor != null) {
                var candColor = null;
                try { candColor = String(candRoute.getColor()); } catch (e2) { candColor = null; }
                if (candColor == null || candColor !== firstColor) continue;   
            }
            if (stopCount > 0 && !routeCovers(candPlats, stopSet)) continue;   
            bestCount = candSize;
            best = candRoute;
        }
    }
    if (best == null) best = firstRoute;
    if (best == null) return null;

    var stations = [];
    var seen = {};
    var linePlats = best.getPlatforms();
    for (var i = 0; i < linePlats.size(); i++) {
        var linePlat = linePlats.get(i);
        var skey = stationKey(linePlat);
        var pidStr = "";
        try { pidStr = "" + linePlat.getPlatformId(); } catch (e3) { pidStr = skey; }
        if (seen[skey] === true) {
            for (var j = 0; j < stations.length; j++) {
                if (stations[j].id === skey) { stations[j].pids[pidStr] = true; break; }
            }
            continue;
        }
        seen[skey] = true;
        var pidsMap = {};
        pidsMap[pidStr] = true;
        stations.push({ id: skey, pids: pidsMap,
                        name: stripExtra(safeStr(linePlat.getStationName())) });
    }

    var cached = state.lineStations;
    if (cached != null && cached.length > 0 && stations.length < cached.length) {
        var cacheIds = {};
        for (var i = 0; i < cached.length; i++) cacheIds[cached[i].id] = true;
        var cacheOk = true;
        for (var k in stopSet) {
            if (stopSet[k] === true && cacheIds[k] !== true) { cacheOk = false; break; }
        }
        if (cacheOk) stations = cached;
    }
    state.lineStations = stations;

    var stopsOf = {};
    for (var i = 0; i < stations.length; i++) {
        stopsOf[stations[i].id] = stopSet[stations[i].id] === true;
    }

    var majors = {};
    if (stations.length > 0) {
        majors[stations[0].id] = true;
        majors[stations[stations.length - 1].id] = true;
    }

    var hereId = CURRENT_STATION_MARK ? currentStationId(pids, stations) : null;
    if (hereId != null) majors[hereId] = true;

    var terminusId = null;
    if (stations.length > 0) {
        var destCjk = cjkPart(stripExtra(safeStr(all[0].destination())));
        if (destCjk !== "") {
            for (var i = 0; i < stations.length; i++) {
                if (cjkPart(stations[i].name) === destCjk) { terminusId = stations[i].id; break; }
            }
        }
        if (terminusId == null) terminusId = stations[stations.length - 1].id;
    }

    return { stations: stations, stopsOf: stopsOf, majors: majors,
             terminusId: terminusId, hereId: hereId, route: best };
}

//region safeRoute
function safeRoute(arrival) {
    try {
        return arrival.route();
    } catch (e) {
        return null;
    }
}

//region drawMixed
function drawMixed(g, text, x, baseY, latinFont, cjkFont, colorCjk, colorLatin, gap) {
    if (text == null || text === "") return x;
    var c1 = col(colorCjk);
    var c2 = colorLatin == null ? c1 : col(colorLatin);
    var rs = splitRuns(text, latinFont, cjkFont);
    var cx = x;
    for (var i = 0; i < rs.length; i++) {
        var w = runWidth(g, rs[i]) / T.k;
        g.setFont(rs[i].font);
        g.setColor(rs[i].cjk ? c1 : c2);
        g.drawString(rs[i].text, px(cx), py(baseY));
        cx += w;
    }
    return cx + (gap || 0);
}

//region drawMixerCentered
function drawMixedCentered(g, zh, en, centerX, baseY, latinFont, cjkFont, colorCjk, colorLatin, gap) {
    var w = mixedWidth(g, zh, en, latinFont, cjkFont, gap);
    var startX = centerX - w / 2;
    var wZh = zh === "" ? 0 : textWidth(g, zh, cjkFont, cjkFont) / T.k;
    drawMixed(g, zh, startX, baseY, latinFont, cjkFont, colorCjk, colorCjk, 0);
    if (en !== "") {
        drawMixed(g, en, startX + wZh + (gap || 0), baseY, latinFont, cjkFont, colorLatin, colorLatin, 0);
    }
}

//region drawMixedRight
function drawMixedRight(g, zh, en, rightX, baseY, latinFont, cjkFont, colorCjk, colorLatin, gap) {
    var w = mixedWidth(g, zh, en, latinFont, cjkFont, gap);
    var startX = rightX - w;
    var wZh = zh === "" ? 0 : textWidth(g, zh, cjkFont, cjkFont) / T.k;
    drawMixed(g, zh, startX, baseY, latinFont, cjkFont, colorCjk, colorCjk, 0);
    if (en !== "") {
        drawMixed(g, en, startX + wZh + (gap || 0), baseY, latinFont, cjkFont, colorLatin, colorLatin, 0);
    }
}

//region mixedWidth
function mixedWidth(g, zh, en, latinFont, cjkFont, gap) {
    var w = 0;
    if (zh != null && zh !== "") w += textWidth(g, zh, cjkFont, cjkFont) / T.k;
    if (en != null && en !== "") {
        if (zh != null && zh !== "") w += (gap || 0);
        w += textWidth(g, en, latinFont, latinFont) / T.k;
    }
    return w;
}

//region drawCentered
function drawCentered(g, text, centerX, baseY, font, color) {
    var w = textWidth(g, text, font, font) / T.k;
    drawMixed(g, text, centerX - w / 2, baseY, font, font, color, color, 0);
}

//region textWidth
function textWidth(g, text, latinFont, cjkFont) {
    if (text == null || text === "") return 0;
    var rs = splitRuns(text, latinFont, cjkFont);
    var w = 0;
    for (var i = 0; i < rs.length; i++) w += runWidth(g, rs[i]);
    return w;
}

//region runWidth
function runWidth(g, run) {
    g.setFont(run.font);
    return g.getFontMetrics(run.font).stringWidth(run.text);
}

//region splitRuns
function splitRuns(text, latinFont, cjkFont) {
    var out = [];
    if (text == null || text === "") return out;
    var cur = null, curCjk = false, buf = "";
    for (var i = 0; i < text.length; i++) {
        var ch = text.charAt(i);
        var cjk = isCjk(ch) && cjkFont != null;
        var f = cjk ? cjkFont : latinFont;
        if (cur == null || f !== cur) {
            if (buf !== "") out.push({ text: buf, font: cur, cjk: curCjk });
            cur = f; curCjk = cjk; buf = "";
        }
        buf += ch;
    }
    if (buf !== "") out.push({ text: buf, font: cur, cjk: curCjk });
    return out;
}

//region isCjk
function isCjk(ch) {
    var c = ch.charCodeAt(0);
    return (c >= 0x2E80 && c <= 0x9FFF) ||
           (c >= 0x3400 && c <= 0x4DBF) ||
           (c >= 0xF900 && c <= 0xFAFF) ||
           (c >= 0xFE30 && c <= 0xFE4F) ||
           (c >= 0xFF00 && c <= 0xFF60) ||
           (c >= 0x3000 && c <= 0x303F);
}

//region px
function px(x) { return Math.round(x * T.k + T.ox); }

//region py
function py(y) { return Math.round(y * T.k + T.oy); }

//region fRect
function fRect(g, x0, y0, x1, y1) {
    var a = px(x0), b = py(y0), c = px(x1), d = py(y1);
    g.fillRect(a, b, Math.max(1, c - a), Math.max(1, d - b));
}

//region fRound
function fRound(g, x0, y0, x1, y1, rad) {
    if (rad <= 0) {                       
        fRect(g, x0, y0, x1, y1);
        return;
    }
    var a = px(x0), b = py(y0), c = px(x1), d = py(y1);
    var arc = Math.max(1, Math.round(rad * 2 * T.k));
    g.fillRoundRect(a, b, Math.max(1, c - a), Math.max(1, d - b), arc, arc);
}

//region fOval
function fOval(g, cx, cy, rx, ry) {
    var a = px(cx - rx), b = py(cy - ry), c = px(cx + rx), d = py(cy + ry);
    g.fillOval(a, b, Math.max(1, c - a), Math.max(1, d - b));
}

//region dashedFrame
function dashedFrame(g, x0, y0, x1, y1) {
    var t = L.frameThick, dash = 0.6, gap = 1.0;
    g.setColor(col(C_WHITE));
    var p = x0;
    while (p < x1) { var dTop = Math.min(dash, x1 - p); fRect(g, p, y0, p + dTop, y0 + t); p += dash + gap; }
    p = x0;
    while (p < x1) { var dBot = Math.min(dash, x1 - p); fRect(g, p, y1 - t, p + dBot, y1); p += dash + gap; }
    p = y0;
    while (p < y1) { var dLeft = Math.min(dash, y1 - p); fRect(g, x0, p, x0 + t, p + dLeft); p += dash + gap; }
    p = y0;
    while (p < y1) { var dRight = Math.min(dash, y1 - p); fRect(g, x1 - t, p, x1, p + dRight); p += dash + gap; }
}

//region mk
function mk(base, style, size) {
    return base.deriveFont(style, size * T.k);
}

//region makeFonts
function makeFonts() {
    var cjk  = sysFont(F_CJK);
    var lat  = sysFont(F_LATIN);
    var mono = sysFont(F_MONO);
    var B = Font.BOLD, P = Font.PLAIN;
    return {
        titleCjk:    mk(cjk,  B, L.titleCjkSize),
        titleLat:    mk(lat,  B, L.titleLatSize),
        col:         mk(lat,  P, L.colLatSize),   
        colCjk:      mk(cjk,  P, L.colSize),
        badge:       mk(cjk,  B, BADGE_CJK_SIZE),   
        badgeEn:     mk(lat,  B, BADGE_EN_SIZE),
        destCjkBig:  mk(cjk,  B, 5.40),
        destLatBig:  mk(lat,  P, 3.10),
        destCjk:     mk(cjk,  B, 4.00),
        destLat:     mk(lat,  P, 2.40),
        platBig:     mk(lat,  B, 3.40),
        plat:        mk(lat,  B, 2.70),
        timeNumBig:  mk(lat,  B, 5.60),
        timeUnitBig: mk(lat,  B, 3.20),
        unitCjkBig:  mk(cjk,  B, 3.20),
        timeNum:     mk(lat,  B, 4.30),
        timeUnit:    mk(lat,  B, 2.60),
        unitCjk:     mk(cjk,  B, 2.60),
        clockBig:    mk(lat, B, 5.00),
        clock:       mk(lat, B, 4.00),
        stnCjk:      mk(cjk,  B, L.stnCjkSize),
        stnLat:      mk(lat,  P, L.stnLatSize)
    };
}

//region sysFont
function sysFont(name) {
    var f = null;
    try { f = Resources.getSystemFont(name); } catch (e) { f = null; }
    if (f == null) {
        try { f = Resources.getSystemFont("Noto Sans CJK TC Medium"); } catch (e2) { f = null; }
    }
    if (f == null) f = new Font("SansSerif", Font.PLAIN, 12);
    return f;
}

//region col
function col(rgb) {
    return new Color((rgb[0] << 16) | (rgb[1] << 8) | rgb[2]);
}

//region intColor
function intColor(v, fallback) {
    var n = Number(v);
    if (!isFinite(n) || n < 0) return col(fallback);
    var rgb = Math.floor(n) & 0xFFFFFF;
    if (rgb === 0) return col(fallback);
    return new Color(rgb);
}

//region pickColor
function pickColor(from, arrival, line, svc, fallback) {
    if (from === "service" && svc != null && svc.color != null) {
        return new Color(svc.color);
    }
    if (from === "line" || from === "service") {
        if (line != null && line.route != null) {
            return intColor(line.route.getColor(), fallback);
        }
    }
    if (from !== "fixed" && arrival != null) {
        return intColor(arrival.routeColor(), fallback);
    }
    if (from === "line" && line != null && line.route != null) {
        return intColor(line.route.getColor(), fallback);
    }
    return col(fallback);
}

//region parseHex
function parseHex(s) {
    var t = String(s).replace("#", "").replace(/\s/g, "");
    var n = parseInt(t, 16);
    if (!isFinite(n)) return 0;
    return n & 0xFFFFFF;
}

//region resolveService
function resolveService(arrival, rt) {
    var name = safeStr(arrival.routeName());
    var full = serviceLabelSource(arrival);
    var base = stripExtra(full);
    var extra = extraPart(full).trim();
    if (isDirectionExtra(extra)) extra = "";
    var num = safeStr(arrival.routeNumber()).replace(/\s/g, "");
    var haystack = name + "|" + safeStr(arrival.routeNumber());

    var svcTable = serviceTable(rt);

    for (var i = 0; i < svcTable.length; i++) {
        var rule = svcTable[i];
        var hit = false;

        if (rule.number != null && String(rule.number) !== "" && String(rule.number) === num) {
            hit = true;
        }
        if (!hit && matchAnyKeyword(rule.name, haystack)) {
            hit = true;
        }
        if (!hit) continue;

        var rz = rule.zh != null ? String(rule.zh) : cjkPart(extra);
        var re = rule.en != null ? String(rule.en) : nonCjkPart(extra);
        if (rz === "" && re === "") { rz = cjkPart(base); re = nonCjkPart(base); }
        var rc = rule.color != null ? parseHex(rule.color) : null;
        return {zh: rz, en: re, color: rc, order: rule.order};
    }

    if (extra !== "") {
        var ez = cjkPart(extra);
        var ee = nonCjkPart(extra);
        if (ez !== "" || ee !== "") return { zh: ez, en: ee, color: null, order: null };
    }

    var zh = cjkPart(base);
    var en = nonCjkPart(base);
    if (zh === "" && en === "") {
        zh = cjkPart(num);
        en = nonCjkPart(num);
    }
    if (zh === "" && en === "") {
        zh = "各停";
        en = "Local";
    }
    return { zh: zh, en: en, color: null, order: null };
}

//region clamp
function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
}

//region splitName
function splitName(name) {
    var base = stripExtra(name);
    return { cjk: cjkPart(base), latin: nonCjkPart(base) };
}

//region stripExtra
function stripExtra(s) {
    if (s == null) return "";
    var t = String(s);
    var i = t.indexOf("||");
    return i < 0 ? t : t.substring(0, i);
}

//region extraPart
function extraPart(s) {
    if (s == null) return "";
    var t = String(s);
    var i = t.indexOf("||");
    return i < 0 ? "" : t.substring(i + 2);
}

//region cjkPart
function cjkPart(s) {
    if (s == null) return "";
    var parts = String(s).split("|");
    for (var i = 0; i < parts.length; i++) {
        if (containsCjk(parts[i])) return parts[i].trim();
    }
    return "";
}

//region nonCjkPart
function nonCjkPart(s) {
    if (s == null) return "";
    var parts = String(s).split("|");
    for (var i = 0; i < parts.length; i++) {
        if (!containsCjk(parts[i]) && parts[i].trim() !== "") return parts[i].trim();
    }
    return "";
}

//region containsCjk
function containsCjk(s) {
    for (var i = 0; i < s.length; i++) if (isCjk(s.charAt(i))) return true;
    return false;
}

//region extractPlatformNo
function extractPlatformNo(name) {
    var m = String(name).match(/[0-9]+/);
    if (m != null) return m[0];
    var p = String(name).split("|");
    return p[0] === "" ? "-" : p[0];
}

//region pad2
function pad2(n) {
    return (n < 10 ? "0" : "") + n;
}

//region nowMs
function nowMs() {
    try { return Timing.currentTimeMillis(); } catch (e) { return new Date().getTime(); }
}

//region safeStr
function safeStr(s) {
    return s == null ? "" : String(s);
}
//region num
function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
}