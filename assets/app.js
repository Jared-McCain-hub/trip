(function () {
  'use strict';

  var ICONS = {
    walk: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8" fill="currentColor"/><path d="M12 8l-2 4 2.5 2.5V19M12 8l4 2 1 3M10 12l-3 2M14.5 14.5L17 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    taxi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l1.6-4.6A2 2 0 0 1 7.5 7h9a2 2 0 0 1 1.9 1.4L20 13v4a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1v-1H7.2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.6" cy="13.6" r="1" fill="currentColor"/><circle cx="16.4" cy="13.6" r="1" fill="currentColor"/></svg>',
    drive: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l1.6-4.6A2 2 0 0 1 7.5 7h9a2 2 0 0 1 1.9 1.4L20 13v4a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1v-1H7.2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.6" cy="13.6" r="1" fill="currentColor"/><circle cx="16.4" cy="13.6" r="1" fill="currentColor"/></svg>',
    metro: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 11h14M9 18l-2 3M15 18l2 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="9" cy="14.5" r="1" fill="currentColor"/><circle cx="15" cy="14.5" r="1" fill="currentColor"/></svg>'
  };

  var COAST_CITY = 'M0,0 H1000 V110 C960,150 920,195 880,245 C850,295 805,345 735,385 C665,425 585,440 485,455 C365,472 225,457 105,445 L0,435 Z';
  var COAST_SOUTH = 'M0,0 H1000 V400 C960,420 910,445 840,462 C760,480 660,492 540,496 C400,503 260,496 150,472 C90,458 40,440 0,430 Z';
  var COAST_REGION = 'M0,0 H1000 V50 C980,120 955,200 915,275 C875,350 800,415 700,455 C600,495 480,515 385,508 C305,502 225,520 155,545 C105,562 50,558 0,540 Z';

  var DAYS = {
    d1: {
      key: 'd1',
      tab: 'D1 · 1/27 周三',
      date: '1月27日',
      weekday: '周三',
      color: 'var(--d1)',
      mapTitle: 'D1 · 抵达日 · 老城与东港',
      mapSub: '机场 → 酒店 → 东关街 → 中山广场 → 晚餐 → 东港',
      locatorLabel: '市区 · 老城与东港',
      locatorFocus: [855, 190],
      title: '抵达 · 老城慢走 + 东港夜色',
      lead: '27 号下午才落地，不排远的地方：放好行李先在老城区走一段，晚上去东港吹吹海风就回。',
      stats: [['落地', '14:30'], ['步行', '约 2.5 km'], ['打车', '3 段 · 约 ¥60']],
      map: {
        coast: COAST_CITY,
        waves: [[300, 505], [500, 525], [700, 512], [160, 500]],
        seaLabel: [560, 535],
        extra: ''
      },
      stops: [
        {
          id: 'd1-1', time: '14:30', name: '周水子机场', dur: '落地', type: 'transit',
          x: 140, y: 90, lx: 0, ly: -22, anchor: 'middle',
          desc: '取行李、出机场直接打车；机场到市区约 35 分钟，车费 ¥35 左右。',
          toNext: { mode: 'taxi', label: '打车', time: '35分钟', cost: '约¥35', short: '打车 35分', mx: 280, my: 160 }
        },
        {
          id: 'd1-2', time: '15:20', name: '酒店 · 青泥洼桥 / 中山广场', mapLabel: '酒店 · 青泥洼桥', dur: '40分钟', type: 'stay',
          x: 420, y: 230, lx: 0, ly: -22, anchor: 'middle',
          desc: '办入住、放行李，稍作休整。四晚都住这一家，不换酒店；出门就是地铁 2 号线，去各条线的起点打车基本 20 分钟内。',
          toNext: { mode: 'walk', label: '步行', time: '15分钟', cost: '', short: '步行 15分', mx: 362, my: 288 }
        },
        {
          id: 'd1-3', time: '16:00', name: '东关街', dur: '45分钟', type: 'sight',
          x: 300, y: 350, lx: 0, ly: 30, anchor: 'middle',
          desc: '老大连的老街巷，老房子和本地小馆混在一起。当街区散步逛，不用当景点打卡。',
          toNext: { mode: 'walk', label: '步行', time: '15分钟', cost: '', short: '步行 15分', mx: 390, my: 322 }
        },
        {
          id: 'd1-4', time: '17:00', name: '中山广场', dur: '40分钟', type: 'sight',
          x: 480, y: 330, lx: 0, ly: -22, anchor: 'middle',
          desc: '一圈近代建筑群，日落前后光线最好。广场不大，慢慢绕一圈约半小时。',
          toNext: { mode: 'walk', label: '步行', time: '5分钟', cost: '', short: '', mx: 0, my: 0 }
        },
        {
          id: 'd1-5', time: '17:50', name: '晚餐 · 本地老菜馆', dur: '75分钟', type: 'food',
          x: 555, y: 395, lx: 0, ly: 30, anchor: 'middle',
          desc: '吃大连老菜：糖醋鱼、全家福、樱桃肉。候选：牟传仁老菜馆、双盛园这类本地老字号，避开网红排队店。',
          toNext: { mode: 'taxi', label: '打车', time: '12分钟', cost: '约¥12', short: '打车 12分', mx: 672, my: 374 }
        },
        {
          id: 'd1-6', time: '19:15', name: '东港海边', dur: '40分钟', type: 'sight',
          x: 790, y: 315, lx: -14, ly: -18, anchor: 'end',
          desc: '海边看夜景，冬天风大别久留，三四十分钟足够。',
          toNext: { mode: 'taxi', label: '打车', time: '12分钟', cost: '约¥12', short: '打车 12分', dash: true, curve: [640, 175], mx: 622, my: 222 }
        },
        {
          id: 'd1-7', time: '20:15', name: '回酒店休息', dur: '', type: 'stay',
          x: 420, y: 230, hideMarker: true,
          desc: '早点休息，第二天全天走滨海路。',
          toNext: null
        }
      ],
      tips: [
        '27 号只有半天，别排远的地方；东港风大，帽子手套带上。',
        '老菜馆分量大，两个人点 2–3 个菜就够，先看菜单价格再点。',
        '如果航班延误，直接砍掉东关街，保留晚餐和东港即可。'
      ]
    },

    d2: {
      key: 'd2',
      tab: 'D2 · 1/28 周四',
      date: '1月28日',
      weekday: '周四',
      color: 'var(--d2)',
      mapTitle: 'D2 · 滨海路 · 从西往东一条线',
      mapSub: '星海广场 → 黑石礁 → 傅家庄 → 北大桥 → 渔人码头',
      locatorLabel: '市区 · 滨海路西段',
      locatorFocus: [835, 225],
      title: '滨海路西段 · 沿海一条线走到底',
      lead: '全天沿滨海路从西往东，不走回头路；午饭在黑石礁海鲜市场自己挑、找店代加工。',
      stats: [['出门', '08:40'], ['步行', '约 4 km'], ['打车', '6 段 · 约 ¥100']],
      map: {
        coast: COAST_SOUTH,
        waves: [[200, 530], [420, 542], [650, 538], [850, 520]],
        seaLabel: [560, 540],
        extra: ''
      },
      stops: [
        {
          id: 'd2-1', time: '08:40', name: '酒店出发', dur: '', type: 'stay',
          x: 720, y: 120, lx: 0, ly: -22, anchor: 'middle',
          desc: '吃完早饭出发，今天一条线从西往东走到底，不走回头路。',
          toNext: { mode: 'taxi', label: '打车', time: '20分钟', cost: '约¥20', short: '打车 20分', mx: 415, my: 220 }
        },
        {
          id: 'd2-2', time: '09:00', name: '星海广场', dur: '50分钟', type: 'sight',
          x: 110, y: 320, lx: 0, ly: -22, anchor: 'middle',
          desc: '看海和跨海大桥；冬天广场空旷，风大但视野好。',
          toNext: { mode: 'walk', label: '步行', time: '15分钟', cost: '', short: '步行 15分', mx: 152, my: 352 }
        },
        {
          id: 'd2-3', time: '09:50', name: '星海公园', dur: '35分钟', type: 'sight',
          x: 200, y: 380, lx: -4, ly: 32, anchor: 'middle',
          desc: '海边公园，和星海广场连着走，顺着海岸慢慢过去。',
          toNext: { mode: 'taxi', label: '打车', time: '8分钟', cost: '约¥10', short: '打车 8分', mx: 250, my: 382 }
        },
        {
          id: 'd2-4', time: '10:35', name: '黑石礁', dur: '40分钟', type: 'sight',
          x: 295, y: 420, lx: -16, ly: -6, anchor: 'end',
          desc: '海边礁石；旁边自然博物馆可以进去取暖，冷了就进馆转一圈。',
          toNext: { mode: 'walk', label: '步行', time: '5分钟', cost: '', short: '', mx: 0, my: 0 }
        },
        {
          id: 'd2-5', time: '11:20', name: '午餐 · 黑石礁海鲜市场', mapLabel: '午餐 · 海鲜市场', dur: '90分钟', type: 'food',
          x: 395, y: 440, lx: 0, ly: 34, anchor: 'middle',
          desc: '本地人买海鲜的市场：自己挑贝类、海胆、鲅鱼，找附近店代加工；先问清时价和加工费再称重。',
          toNext: { mode: 'taxi', label: '打车', time: '15分钟', cost: '约¥18', short: '打车 15分', mx: 472, my: 430 }
        },
        {
          id: 'd2-6', time: '13:05', name: '傅家庄', dur: '45分钟', type: 'sight',
          x: 540, y: 452, lx: 0, ly: -24, anchor: 'middle',
          desc: '滨海路上的海滩，冬天看浪，拍两张照就走。',
          toNext: { mode: 'taxi', label: '打车', time: '8分钟', cost: '约¥10', short: '打车 8分', mx: 612, my: 470 }
        },
        {
          id: 'd2-7', time: '13:58', name: '北大桥 · 燕窝岭', dur: '50分钟', type: 'sight',
          x: 690, y: 455, lx: 0, ly: -24, anchor: 'middle',
          desc: '滨海路风景最集中的一段，车停路边看海，别下到礁石上。',
          toNext: { mode: 'taxi', label: '打车', time: '12分钟', cost: '约¥15', short: '打车 12分', mx: 768, my: 456 }
        },
        {
          id: 'd2-8', time: '15:00', name: '老虎滩渔人码头', dur: '60分钟', type: 'sight',
          x: 830, y: 415, lx: -14, ly: -14, anchor: 'end',
          desc: '渔港和彩色房子，日落前到光线最好。',
          toNext: { mode: 'walk', label: '步行', time: '5分钟', cost: '', short: '', mx: 0, my: 0 }
        },
        {
          id: 'd2-9', time: '16:10', name: '晚餐 · 海肠饺子', dur: '75分钟', type: 'food',
          x: 915, y: 420, lx: 0, ly: -26, anchor: 'middle',
          desc: '海肠饺子、鲅鱼饺子、家常海鲜小炒，挑本地人多的馆子进。',
          toNext: { mode: 'taxi', label: '打车', time: '20分钟', cost: '约¥25', short: '打车 20分', dash: true, curve: [860, 230], mx: 836, my: 252 }
        },
        {
          id: 'd2-10', time: '17:40', name: '回酒店', dur: '', type: 'stay',
          x: 720, y: 120, hideMarker: true,
          desc: '结束一天的滨海路，回酒店泡个热水澡。',
          toNext: null
        }
      ],
      tips: [
        '全天打车 6 段、约 ¥100，比等公交省时间，也符合「方便」这条。',
        '滨海路风比市区大得多，羽绒服 + 帽子 + 围巾，别只穿毛衣。',
        '黑石礁市场买海鲜：先问价、看着称、确认加工费，再让店家做。',
        '不想走太多，可以把傅家庄换成「车里看海」，省 45 分钟。'
      ]
    },

    d3: {
      key: 'd3',
      tab: 'D3 · 1/29 周五',
      date: '1月29日',
      weekday: '周五',
      color: 'var(--d3)',
      mapTitle: 'D3 · 旅顺一日 · 包车',
      mapSub: '酒店 → 白玉山 → 军港 → 太阳沟（午餐）→ 老铁山 → 回市区（日料）',
      locatorLabel: '旅顺 · 市区西南 45 km',
      locatorFocus: [270, 380],
      locatorPos: [220, 14],
      title: '旅顺一日 · 包车从北往南',
      lead: '旅顺离市区约 45 公里，包车一天最省心；路线从白玉山往南到老铁山，回市区吃一顿正宗日料再回酒店。',
      stats: [['出门', '08:00'], ['车程', '约 3.5 小时'], ['包车', '约 ¥400–500 / 天']],
      map: {
        coast: COAST_REGION,
        waves: [[360, 545], [600, 542], [800, 505]],
        seaLabel: [560, 545],
        extra: '<g opacity="0.85"><path d="M905,150 C940,120 965,95 985,70" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-dasharray="6 7" stroke-linecap="round"/><path d="M978,66 L988,66 L985,76" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="990" y="52" text-anchor="end" class="stop-label" style="font-size:12px;fill:var(--muted)">备选：金石滩（地铁 3 号线）</text></g>'
      },
      stops: [
        {
          id: 'd3-1', time: '08:00', name: '酒店出发（包车 / 自驾）', mapLabel: '酒店 · 市区', dur: '', type: 'stay',
          x: 870, y: 170, lx: 0, ly: -22, anchor: 'middle',
          desc: '旅顺距市区约 45 公里。包车一天约 ¥400–500（含等待），或自驾；冬天公交班次少，不建议纯公交。',
          toNext: { mode: 'drive', label: '包车', time: '70分钟', cost: '', short: '包车 70分', mx: 600, my: 230 }
        },
        {
          id: 'd3-2', time: '09:15', name: '白玉山', dur: '50分钟', type: 'sight',
          x: 330, y: 290, lx: 0, ly: -24, anchor: 'middle',
          desc: '俯瞰旅顺军港和城区，能见度好的时候很值。',
          toNext: { mode: 'drive', label: '包车', time: '10分钟', cost: '', short: '包车 10分', mx: 312, my: 320 }
        },
        {
          id: 'd3-3', time: '10:15', name: '旅顺军港', dur: '40分钟', type: 'sight',
          x: 295, y: 350, lx: -18, ly: 4, anchor: 'end',
          desc: '军港公园看港口，军事区不能进。',
          toNext: { mode: 'drive', label: '包车', time: '8分钟', cost: '', short: '包车 8分', mx: 272, my: 370 }
        },
        {
          id: 'd3-4', time: '11:05', name: '太阳沟', dur: '70分钟', type: 'sight',
          x: 250, y: 390, lx: -18, ly: 4, anchor: 'end',
          desc: '老洋房街区，节奏慢，适合散步；冬天人很少。',
          toNext: { mode: 'walk', label: '步行', time: '3分钟', cost: '', short: '', mx: 0, my: 0 }
        },
        {
          id: 'd3-5', time: '12:15', name: '午餐 · 太阳沟本地小馆', mapLabel: '午餐 · 本地小馆', dur: '65分钟', type: 'food',
          x: 220, y: 440, lx: 16, ly: 6, anchor: 'start',
          desc: '家常海鲜、咸鱼饼子、炖菜；挑本地人多的馆子进。',
          toNext: { mode: 'drive', label: '包车', time: '25分钟', cost: '', short: '包车 25分', mx: 165, my: 470 }
        },
        {
          id: 'd3-6', time: '13:45', name: '老铁山 · 黄渤海分界线', mapLabel: '老铁山', dur: '50分钟', type: 'sight',
          x: 110, y: 500, lx: 0, ly: 30, anchor: 'middle',
          desc: '半岛最南端，风非常大；看分界线要天气配合，冷就缩短时间。',
          toNext: { mode: 'drive', label: '包车', time: '80分钟', cost: '', short: '包车 80分 回市区', dash: true, curve: [500, 460], mx: 495, my: 410 }
        },
        {
          id: 'd3-7', time: '17:30', name: '晚餐 · 正宗日料', dur: '80分钟', type: 'food',
          x: 830, y: 235, lx: 0, ly: 32, anchor: 'middle',
          desc: '回市区吃大连最拿手的一顿：本地老牌日料（如红叶日本料理、大名日本料理）。刺身拼盘用本地黄狮鱼、真鲷、赤贝，1 月底黄海胆正当季，可点海胆饭；提前一天电话订位。',
          toNext: { mode: 'walk', label: '步行', time: '10分钟', cost: '', short: '', mx: 0, my: 0 }
        },
        {
          id: 'd3-8', time: '18:55', name: '回酒店', dur: '', type: 'stay',
          x: 870, y: 170, hideMarker: true,
          desc: '早点休息，第二天退房后轻装逛市区。',
          toNext: null
        }
      ],
      tips: [
        '包车提前一天约好，谈清全天价格、等待时间和回程时间。',
        '老铁山风极大，帽子和围巾必须带；天气不好就直接跳过。',
        '不想包车可换金石滩：地铁 3 号线直达约 50 分钟，地质公园 + 黄金海岸，路线更简单。',
        '太阳沟午餐别点太多，晚上回市区还有一顿日料；日料店提前一天订位，点刺身先问是不是本地活海胆。'
      ]
    },

    d4: {
      key: 'd4',
      tab: 'D4 · 1/30 周六',
      date: '1月30日',
      weekday: '周六',
      color: 'var(--d4)',
      mapTitle: 'D4 · 返程日 · 早市与老街',
      mapSub: '酒店 → 桃源早市 → 劳动公园 → 南山老街 → 午餐 → 机场',
      locatorLabel: '市区 · 早市与老街',
      locatorFocus: [855, 195],
      title: '早市 + 老洋房街区 · 下午返程',
      lead: '先退房寄存行李，轻装在市区走一个小圈；下午按航班时间提前 2 小时到机场。',
      stats: [['退房', '08:20'], ['步行', '约 2 km'], ['去机场', '13:45 出发']],
      map: {
        coast: COAST_CITY,
        waves: [[300, 505], [500, 525], [700, 512], [160, 500]],
        seaLabel: [560, 535],
        extra: ''
      },
      stops: [
        {
          id: 'd4-1', time: '08:20', name: '酒店退房 · 寄存行李', mapLabel: '酒店 · 退房寄存', dur: '', type: 'stay',
          x: 450, y: 210, lx: 0, ly: -24, anchor: 'middle',
          desc: '先退房、把行李寄存在前台，轻装出门。',
          toNext: { mode: 'taxi', label: '打车', time: '10分钟', cost: '约¥12', short: '打车 10分', mx: 520, my: 246 }
        },
        {
          id: 'd4-2', time: '08:35', name: '桃源早市', dur: '50分钟', type: 'food',
          x: 640, y: 330, lx: 0, ly: -24, anchor: 'middle',
          desc: '本地早市：海菜包子、芸豆蚬子面、豆腐脑，便宜地道。',
          toNext: { mode: 'taxi', label: '打车', time: '8分钟', cost: '约¥10', short: '打车 8分', mx: 556, my: 322 }
        },
        {
          id: 'd4-3', time: '09:35', name: '劳动公园', dur: '45分钟', type: 'sight',
          x: 470, y: 320, lx: -16, ly: 4, anchor: 'end',
          desc: '市民公园，冬天晨练的人多，逛一圈感受本地节奏。',
          toNext: { mode: 'taxi', label: '打车', time: '8分钟', cost: '约¥10', short: '打车 8分', mx: 545, my: 366 }
        },
        {
          id: 'd4-4', time: '10:50', name: '南山 · 七七街 / 望海街', mapLabel: '南山 · 七七街', dur: '55分钟', type: 'sight',
          x: 620, y: 390, lx: -16, ly: 6, anchor: 'end',
          desc: '老洋房街区，安静好走，咖啡馆和老建筑混在一起。',
          toNext: { mode: 'walk', label: '步行', time: '8分钟', cost: '', short: '', mx: 0, my: 0 }
        },
        {
          id: 'd4-5', time: '12:00', name: '午餐 · 本地小馆', dur: '70分钟', type: 'food',
          x: 690, y: 375, lx: 0, ly: -26, anchor: 'middle',
          desc: '老字号锅贴、焖子、海凉粉，或附近家常小馆。',
          toNext: { mode: 'taxi', label: '打车', time: '10分钟', cost: '约¥12', short: '打车 10分', dash: true, curve: [600, 255], mx: 585, my: 276 }
        },
        {
          id: 'd4-6', time: '13:25', name: '回酒店取行李', dur: '', type: 'stay',
          x: 450, y: 210, hideMarker: true,
          desc: '取行李、整理特产。',
          toNext: { mode: 'taxi', label: '打车', time: '35分钟', cost: '约¥35', short: '打车 35分', mx: 295, my: 150 }
        },
        {
          id: 'd4-7', time: '14:20', name: '周水子机场', dur: '返程', type: 'transit',
          x: 140, y: 90, lx: 0, ly: -24, anchor: 'middle',
          desc: '按航班时间倒推，提前 2 小时到机场；若航班晚，前面可以放慢。',
          toNext: null
        }
      ],
      tips: [
        '返程航班如果在 16:00 之后，这个节奏很宽裕；如果更早，砍掉劳动公园或南山其中一个。',
        '早市 9 点前人最多、东西最全，尽量 8:30 左右到。',
        '海产干货在市区正规市场买，先问价再称；海参别在景区附近买。'
      ]
    }
  };

  var ORDER = ['d1', 'd2', 'd3', 'd4'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ===================== MAP ===================== */

  function mapBase(coast, waves, seaLabel) {
    var out = '';
    out += '<rect x="0" y="0" width="1000" height="560" fill="var(--sea)"/>';
    out += '<path d="' + coast + '" fill="var(--land)" stroke="var(--land2)" stroke-width="2"/>';
    out += '<g fill="none" stroke="var(--sea2)" stroke-width="2" stroke-linecap="round" opacity="0.75">';
    (waves || []).forEach(function (w) {
      out += '<path d="M' + w[0] + ',' + w[1] + ' q10,-6 20,0 t20,0 t20,0"/>';
    });
    out += '</g>';
    out += '<text class="sea-label" x="' + seaLabel[0] + '" y="' + seaLabel[1] + '" text-anchor="middle">黄 海</text>';
    // compass
    out += '<g opacity="0.7"><text x="44" y="34" text-anchor="middle" style="font-family:var(--font-mono);font-size:12px;font-weight:700;fill:var(--muted)">N</text><path d="M44,40 L44,56 M38,46 L44,40 L50,46" fill="none" stroke="var(--muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>';
    return out;
  }

  function locatorInset(day) {
    var p = day.locatorPos || [800, 14];
    var bx = p[0], by = p[1], bw = 180, bh = 138, s = 0.16;
    var f = day.locatorFocus || [855, 190];
    var mx = bx + 10, my = by + 24;
    var hx = mx + f[0] * s, hy = my + f[1] * s;
    var out = '<g class="locator">';
    out += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="12" fill="var(--bg2)" stroke="var(--rule)" stroke-width="1.5"/>';
    out += '<text x="' + (bx + 12) + '" y="' + (by + 17) + '" style="font-family:var(--font);font-size:10.5px;font-weight:700;fill:var(--muted);letter-spacing:0.04em">总行程中的位置</text>';
    out += '<g transform="translate(' + mx + ',' + my + ') scale(' + s + ')"><path d="' + COAST_REGION + '" fill="var(--land)" stroke="var(--land2)" stroke-width="8"/></g>';
    out += '<rect x="' + (hx - 16) + '" y="' + (hy - 12) + '" width="32" height="24" rx="6" fill="' + day.color + '" fill-opacity="0.28" stroke="' + day.color + '" stroke-width="2"/>';
    out += '<text x="' + (bx + bw / 2) + '" y="' + (by + bh - 8) + '" text-anchor="middle" style="font-family:var(--font);font-size:11px;font-weight:700;fill:var(--ink)">' + esc(day.locatorLabel || '') + '</text>';
    out += '</g>';
    return out;
  }

  function renderDayMap(day) {
    var map = day.map;
    var stops = day.stops;
    var visible = stops.filter(function (s) { return !s.hideMarker; });
    var numOf = {};
    visible.forEach(function (s, i) { numOf[s.id] = i + 1; });

    var svg = '<svg viewBox="0 0 1000 560" class="route-svg" role="img" aria-label="' + esc(day.mapTitle) + '">';
    svg += mapBase(map.coast, map.waves, map.seaLabel);
    svg += map.extra || '';

    // route segments
    for (var i = 0; i < stops.length - 1; i++) {
      var a = stops[i], b = stops[i + 1], t = a.toNext || {};
      if (a.x == null || b.x == null) continue;
      var mode = t.mode || 'taxi';
      var d = t.curve
        ? 'M' + a.x + ',' + a.y + ' Q' + t.curve[0] + ',' + t.curve[1] + ' ' + b.x + ',' + b.y
        : 'M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y;
      var stroke = 'stroke="' + day.color + '" stroke-linecap="round" stroke-linejoin="round" fill="none"';
      if (t.dash) {
        svg += '<path d="' + d + '" ' + stroke + ' stroke-width="4" stroke-dasharray="9 8" opacity="0.55"/>';
      } else if (mode === 'walk') {
        svg += '<path d="' + d + '" ' + stroke + ' stroke-width="3.5" stroke-dasharray="1 9" opacity="0.95"/>';
      } else {
        svg += '<path d="' + d + '" ' + stroke + ' stroke-width="4.5" opacity="0.95"/>';
      }
    }

    // transport pills
    for (var j = 0; j < stops.length - 1; j++) {
      var s = stops[j], tn = s.toNext || {};
      if (!tn.short || tn.mx == null) continue;
      var w = tn.short.length * 11.5 + 22;
      var x0 = tn.mx - w / 2, y0 = tn.my - 11;
      svg += '<g class="pill">';
      svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="22" rx="11" fill="var(--bg2)" stroke="var(--rule)" stroke-width="1"/>';
      svg += '<text class="pill-text" x="' + tn.mx + '" y="' + (tn.my + 4) + '" text-anchor="middle">' + esc(tn.short) + '</text>';
      svg += '</g>';
    }

    // markers
    visible.forEach(function (s) {
      var n = numOf[s.id];
      svg += '<g class="mk" data-id="' + s.id + '">';
      svg += '<circle class="halo" cx="' + s.x + '" cy="' + s.y + '" r="24" fill="' + day.color + '"/>';
      if (s.type === 'food') {
        svg += '<circle cx="' + s.x + '" cy="' + s.y + '" r="12.5" fill="var(--bg2)" stroke="var(--accent)" stroke-width="3.5"/>';
        svg += '<text class="num-text" x="' + s.x + '" y="' + (s.y + 4.2) + '" text-anchor="middle" style="fill:var(--accent)">' + n + '</text>';
      } else if (s.type === 'stay') {
        svg += '<rect x="' + (s.x - 13) + '" y="' + (s.y - 13) + '" width="26" height="26" rx="7" fill="var(--ink)"/>';
        svg += '<text class="num-text" x="' + s.x + '" y="' + (s.y + 4.2) + '" text-anchor="middle">' + n + '</text>';
      } else if (s.type === 'transit') {
        svg += '<circle cx="' + s.x + '" cy="' + s.y + '" r="12.5" fill="var(--muted)"/>';
        svg += '<text class="num-text" x="' + s.x + '" y="' + (s.y + 4.2) + '" text-anchor="middle">' + n + '</text>';
      } else {
        svg += '<circle cx="' + s.x + '" cy="' + s.y + '" r="12.5" fill="' + day.color + '" stroke="var(--bg2)" stroke-width="2.5"/>';
        svg += '<text class="num-text" x="' + s.x + '" y="' + (s.y + 4.2) + '" text-anchor="middle">' + n + '</text>';
      }
      svg += '</g>';
    });

    // labels (drawn after markers)
    visible.forEach(function (s) {
      var lx = s.x + (s.lx || 0);
      var ly = s.y + (s.ly || 0);
      svg += '<text class="stop-label" x="' + lx + '" y="' + ly + '" text-anchor="' + (s.anchor || 'middle') + '">' + esc(s.mapLabel || s.name) + '</text>';
    });

    svg += locatorInset(day);

    svg += '</svg>';
    return svg;
  }

  function renderOverviewMap() {
    var svg = '<svg viewBox="0 0 1000 560" class="route-svg" role="img" aria-label="四天路线总览">';
    svg += mapBase(COAST_REGION, [[360, 545], [600, 542], [800, 505]], [560, 545]);

    // 金石滩 alternative
    svg += '<g opacity="0.85"><path d="M930,150 C955,120 970,95 986,68" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-dasharray="6 7" stroke-linecap="round"/><path d="M979,64 L989,64 L986,74" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="992" y="48" text-anchor="end" style="font-family:var(--font);font-size:12.5px;font-weight:700;fill:var(--muted)">备选 · 金石滩（地铁 3 号线）</text></g>';

    // D1 抵达：机场 → 市区
    svg += '<path d="M778,110 L838,176" fill="none" stroke="var(--d1)" stroke-width="4.5" stroke-linecap="round"/>';
    svg += '<path d="M825,169 L838,176 L832,162" fill="none" stroke="var(--d1)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
    svg += '<g class="pill"><rect x="693" y="128" width="80" height="22" rx="11" fill="var(--bg2)" stroke="var(--rule)"/><text class="pill-text" x="733" y="143" text-anchor="middle" style="fill:var(--d1)">D1 抵达</text></g>';

    // D4 返程：市区 → 机场
    svg += '<path d="M868,204 C880,155 830,120 786,104" fill="none" stroke="var(--d4)" stroke-width="4" stroke-dasharray="9 8" opacity="0.85" stroke-linecap="round"/>';
    svg += '<g class="pill"><rect x="878" y="128" width="80" height="22" rx="11" fill="var(--bg2)" stroke="var(--rule)"/><text class="pill-text" x="918" y="143" text-anchor="middle" style="fill:var(--d4)">D4 返程</text></g>';

    // D2 滨海路方向
    svg += '<path d="M812,232 Q788,268 774,296" fill="none" stroke="var(--d2)" stroke-width="4" stroke-linecap="round"/>';
    svg += '<path d="M776,281 L774,296 L785,286" fill="none" stroke="var(--d2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    svg += '<g class="pill"><rect x="697" y="314" width="102" height="22" rx="11" fill="var(--bg2)" stroke="var(--rule)"/><text class="pill-text" x="748" y="329" text-anchor="middle" style="fill:var(--d2)">D2 滨海路</text></g>';

    // D3 route
    var pts = [[855, 190], [330, 290], [295, 350], [250, 390], [110, 500]];
    var d = 'M' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' L');
    svg += '<path d="' + d + '" fill="none" stroke="var(--d3)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
    svg += '<path d="M110,500 Q500,460 855,190" fill="none" stroke="var(--d3)" stroke-width="4" stroke-dasharray="9 8" opacity="0.5" stroke-linecap="round"/>';

    // city cluster
    svg += '<circle cx="855" cy="190" r="72" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5 6" opacity="0.65"/>';
    svg += '<circle cx="832" cy="182" r="8" fill="var(--d1)" stroke="var(--bg2)" stroke-width="2"/>';
    svg += '<circle cx="855" cy="176" r="8" fill="var(--d2)" stroke="var(--bg2)" stroke-width="2"/>';
    svg += '<circle cx="878" cy="182" r="8" fill="var(--d4)" stroke="var(--bg2)" stroke-width="2"/>';
    svg += '<rect x="843" y="194" width="24" height="24" rx="6" fill="var(--ink)"/>';
    svg += '<text x="855" y="210.5" text-anchor="middle" style="font-family:var(--font-mono);font-size:11px;font-weight:700;fill:var(--on-color)">3</text>';
    svg += '<text class="stop-label" x="855" y="290" text-anchor="middle">市区 · 住 3 晚（D1 / D2 / D4）</text>';

    // airport
    svg += '<circle cx="770" cy="100" r="10" fill="var(--muted)" stroke="var(--bg2)" stroke-width="2"/>';
    svg += '<text class="stop-label" x="770" y="78" text-anchor="middle">机场</text>';

    // D3 stops
    var dstops = [
      [330, 290, '白玉山', 0, -20, 'middle'],
      [295, 350, '旅顺军港', -16, 4, 'end'],
      [250, 390, '太阳沟', -16, 4, 'end'],
      [110, 500, '老铁山', 0, 30, 'middle']
    ];
    dstops.forEach(function (p) {
      svg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="var(--d3)" stroke="var(--bg2)" stroke-width="2.5"/>';
    });
    dstops.forEach(function (p) {
      svg += '<text class="stop-label" x="' + (p[0] + p[3]) + '" y="' + (p[1] + p[4]) + '" text-anchor="' + p[5] + '" style="font-size:12.5px">' + p[2] + '</text>';
    });
    svg += '<g class="pill"><rect x="385" y="345" width="126" height="24" rx="12" fill="var(--bg2)" stroke="var(--rule)"/><text class="pill-text" x="448" y="361" text-anchor="middle" style="fill:var(--d3)">D3 · 旅顺一日包车</text></g>';

    svg += '</svg>';
    return svg;
  }

  /* ===================== TIMELINE ===================== */

  function renderTimeline(day) {
    var stops = day.stops;
    var visible = stops.filter(function (s) { return !s.hideMarker; });
    var numOf = {};
    visible.forEach(function (s, i) { numOf[s.id] = i + 1; });

    var html = '<div class="timeline">';
    stops.forEach(function (s) {
      var n = numOf[s.id];
      html += '<div class="stop type-' + s.type + '" data-id="' + s.id + '">';
      html += '<div class="stop-time">' + esc(s.time) + '</div>';
      html += '<div class="stop-body">';
      html += '<div class="stop-head">';
      html += '<span class="stop-name">' + (n ? '<span class="stop-num">' + n + '</span>' : '') + esc(s.name) + '</span>';
      if (s.dur) html += '<span class="stop-dur">' + esc(s.dur) + '</span>';
      if (s.type === 'food') html += '<span class="tag-food">本地吃</span>';
      html += '</div>';
      html += '<p class="stop-desc">' + esc(s.desc) + '</p>';
      html += '</div></div>';

      if (s.toNext) {
        var t = s.toNext;
        html += '<div class="leg">';
        html += '<div class="leg-time"></div>';
        html += '<div class="leg-body">';
        html += '<span class="leg-icon">' + (ICONS[t.mode] || '') + '</span>';
        html += '<span class="leg-text">' + esc(t.label) + ' <em>' + esc(t.time) + '</em>' + (t.cost ? ' · ' + esc(t.cost) : '') + '</span>';
        html += '</div></div>';
      }
    });
    html += '</div>';
    return html;
  }

  function renderDayPanel(day) {
    var html = '<section class="panel" style="--day:' + day.color + '">';
    html += '<div class="day-head">';
    html += '<div class="eyebrow">DAY ' + day.key.slice(1) + ' · ' + esc(day.date) + ' ' + esc(day.weekday) + '</div>';
    html += '<h2>' + esc(day.title) + '</h2>';
    html += '<p class="lead">' + esc(day.lead) + '</p>';
    html += '<div class="stat-row">';
    day.stats.forEach(function (st) {
      html += '<div class="stat"><span>' + esc(st[0]) + '</span><b>' + esc(st[1]) + '</b></div>';
    });
    html += '</div></div>';
    html += renderTimeline(day);
    html += '<div class="tip-box"><h3>当天提醒</h3><ul>';
    day.tips.forEach(function (tip) { html += '<li>' + esc(tip) + '</li>'; });
    html += '</ul></div>';
    html += '</section>';
    return html;
  }

  /* ===================== OVERVIEW ===================== */

  function renderOverviewPanel() {
    var html = '<section class="panel" style="--day:var(--accent2)">';
    html += '<div class="day-head">';
    html += '<div class="eyebrow">OVERVIEW · 四天怎么排</div>';
    html += '<h2>一天一条线，不折返</h2>';
    html += '<p class="lead">住中山区青泥洼桥 / 中山广场一带，四晚不换酒店。每天只走一个方向：D1 老城、D2 滨海路、D3 旅顺、D4 早市老街后返程。上面这张图是四天整体骨架；点任意一天进入当天路线，当天地图的小图会标出它在总行程里的位置。</p>';
    html += '</div>';

    html += '<div class="ov-cards">';
    ORDER.forEach(function (key) {
      var d = DAYS[key];
      html += '<button class="ov-card" data-go="' + key + '" style="--c:' + d.color + '">';
      html += '<span class="ov-day"><b>' + key.toUpperCase() + '</b><span>' + esc(d.date.replace('月', '/').replace('日', '')) + '</span></span>';
      html += '<span class="ov-card-main">';
      html += '<span class="ov-card-title">' + esc(d.title) + '</span>';
      html += '<span class="ov-card-route">' + esc(d.mapSub) + '</span>';
      html += '</span>';
      html += '<span class="ov-arrow">→</span>';
      html += '</button>';
    });
    html += '</div>';

    html += '<div class="ov-section"><h3>路线逻辑</h3><ul class="logic-list">';
    html += '<li><b>01</b><span><strong>住宿基地：</strong>青泥洼桥 / 中山广场，靠近火车站和地铁 2 号线，到每天第一条线的起点打车都在 20 分钟内，四晚不换酒店。</span></li>';
    html += '<li><b>02</b><span><strong>不折返：</strong>D1 老城由西往东；D2 滨海路从星海广场一路向东到渔人码头；D3 旅顺包车从北往南再回市区；D4 市区小圈后直奔机场。</span></li>';
    html += '<li><b>03</b><span><strong>交通：</strong>市区全部打车 / 网约车，单段 ¥10–25；旅顺包车一天 ¥400–500；机场往返打车约 ¥35。每天打车费基本在 ¥60–100。</span></li>';
    html += '<li><b>04</b><span><strong>吃饭不绕路：</strong>每顿饭都落在当天路线中间：D1 老菜馆、D2 黑石礁市场 + 渔人码头饺子、D3 太阳沟小馆 + 回市区日料、D4 桃源早市，全是本地人的地方，不排网红街。</span></li>';
    html += '</ul></div>';

    html += '<div class="tip-box"><h3>备选与提醒</h3><ul>';
    html += '<li>不想包车去旅顺：D3 可换金石滩，地铁 3 号线直达约 50 分钟，地质公园 + 黄金海岸。</li>';
    html += '<li>1 月底是淡季，人少、住宿便宜；海边风大，羽绒服 + 帽子 + 手套 + 围巾。</li>';
    html += '<li>日落约 17:00，看海尽量安排在 16:30 前；部分海上项目冬季停运。</li>';
    html += '<li>点击左侧地图上的圆点，或右侧时间线上的任意一项，可以互相对照。</li>';
    html += '</ul></div>';

    html += '</section>';
    return html;
  }

  /* ===================== APP ===================== */

  var current = 'overview';

  function render(target) {
    current = target;
    var mapEl = document.getElementById('map');
    var detailEl = document.getElementById('detail');
    var titleEl = document.getElementById('map-title');
    var kickerEl = document.getElementById('map-kicker');
    var subL = document.getElementById('map-sub-left');
    var subR = document.getElementById('map-sub-right');
    var crumbsEl = document.getElementById('crumbs');

    document.querySelectorAll('.tab').forEach(function (b) {
      b.classList.toggle('active', b.dataset.target === target);
    });

    if (target === 'overview') {
      mapEl.innerHTML = renderOverviewMap();
      detailEl.innerHTML = renderOverviewPanel();
      titleEl.textContent = '四天路线总览';
      kickerEl.textContent = 'ROUTE MAP · OVERVIEW';
      subL.textContent = '市区 3 天 + 旅顺 1 天，共 4 条线';
      subR.textContent = '住中山区 · 四晚不换酒店';
      crumbsEl.innerHTML = '<span class="cur">四天路线总览</span><span class="sep">/</span><span>整体怎么走</span><span class="pos">点下面任意一天，进入当天路线</span>';
    } else {
      var day = DAYS[target];
      mapEl.innerHTML = renderDayMap(day);
      detailEl.innerHTML = renderDayPanel(day);
      titleEl.textContent = day.mapTitle;
      kickerEl.textContent = 'ROUTE MAP · ' + target.toUpperCase();
      subL.textContent = day.mapSub;
      subR.textContent = day.stats[0][0] + ' ' + day.stats[0][1];
      crumbsEl.innerHTML = '<button type="button" data-go="overview">← 返回四天总览</button><span class="sep">/</span><span class="cur">' + esc(day.tab) + '</span><span class="sep">/</span><span>' + esc(day.locatorLabel || '') + '</span><span class="pos">地图角落小图：当天在总行程中的位置</span>';
    }
    bindMapEvents();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindMapEvents() {
    document.querySelectorAll('#detail .stop').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.dataset.id;
        document.querySelectorAll('#map .mk').forEach(function (m) { m.classList.toggle('hl', m.dataset.id === id); });
        document.querySelectorAll('#detail .stop').forEach(function (s) { s.classList.toggle('hl', s === el); });
      });
    });
    document.querySelectorAll('#map .mk').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.dataset.id;
        document.querySelectorAll('#map .mk').forEach(function (m) { m.classList.toggle('hl', m === el); });
        var st = document.querySelector('#detail .stop[data-id="' + id + '"]');
        if (st) {
          document.querySelectorAll('#detail .stop').forEach(function (s) { s.classList.toggle('hl', s === st); });
          st.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
    document.querySelectorAll('.ov-card').forEach(function (el) {
      el.addEventListener('click', function () { render(el.dataset.go); });
    });
    document.querySelectorAll('#crumbs [data-go]').forEach(function (el) {
      el.addEventListener('click', function () { render(el.dataset.go); });
    });
  }

  document.getElementById('tabs').addEventListener('click', function (e) {
    var btn = e.target.closest('.tab');
    if (btn) render(btn.dataset.target);
  });

  render('overview');
})();
