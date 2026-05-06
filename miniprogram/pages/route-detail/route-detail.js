const mockRoutes = {
  route_01: {
    id: "route_01",
    title: "热血铸忠魂，革命启新程",
    color: "#C41E3A",
    coverImage: "https://p26-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/e5e9711327c54091aff58149e95de0a4~tplv-a9rns2rl98-image.image",
    totalDistance: "约5公里（含公交骑行）",
    estimatedTime: "3-4小时",
    locationCount: 3,
    characterCount: 6,
    difficulty: 4,
    description: "本路线聚焦潮汕抗日英烈与早期革命先驱事迹，通过参观忠烈祠、杨石魂纪念馆和东征军革命史迹陈列馆，深入了解潮汕地区革命历史，缅怀革命先烈的英勇事迹。",
    locations: [
      { id: "loc_01_01", name: "忠烈祠", type: "起点", nextLocation: "loc_01_02", transportMode: "公交", transportTime: "30分钟" },
      { id: "loc_01_02", name: "杨石魂纪念馆", type: "中间点", nextLocation: "loc_01_03", transportMode: "骑行", transportTime: "14分钟" },
      { id: "loc_01_03", name: "东征军革命史迹陈列馆", type: "终点", transportMode: "", transportTime: "" }
    ],
    characters: [
      { id: "char_01_01", name: "抗日英烈后人", avatar: "👤", skill: "能够获取更多英烈事迹细节" },
      { id: "char_01_02", name: "青年学生革命者", avatar: "👤", skill: "擅长收集和分析情报" },
      { id: "char_01_03", name: "地下交通员", avatar: "👤", skill: "熟悉路线，可获得交通提示" },
      { id: "char_01_04", name: "东征军文职战士", avatar: "👤", skill: "了解军事历史背景" },
      { id: "char_01_05", name: "潮汕工农代表", avatar: "👤", skill: "擅长与当地群众交流" },
      { id: "char_01_06", name: "革命史官", avatar: "👤", skill: "能够解读历史文献" }
    ],
    completedCount: 0
  },
  route_02: {
    id: "route_02",
    title: "东征燃星火，起义续征程",
    color: "#D4AF37",
    coverImage: "https://p26-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/86145ad404954bbda863a79132983ea5~tplv-a9rns2rl98-image.image",
    totalDistance: "约2.5公里（全程骑行+步行）",
    estimatedTime: "4-5小时",
    locationCount: 5,
    characterCount: 8,
    difficulty: 3,
    description: "本路线以东征和南昌起义为主题，通过参观东征馆、同文学堂、桂园、起义纪念馆和小公园，重现革命先辈们在潮汕地区开展革命活动的历史场景，感受革命星火燎原之势。",
    locations: [
      { id: "loc_02_01", name: "东征军革命史迹陈列馆", type: "起点", nextLocation: "loc_02_02", transportMode: "骑行", transportTime: "6分钟" },
      { id: "loc_02_02", name: "广东东江各属行政委员公署旧址（同文学堂）", type: "中间点", nextLocation: "loc_02_03", transportMode: "骑行", transportTime: "5分钟" },
      { id: "loc_02_03", name: "桂园旧址", type: "中间点", nextLocation: "loc_02_04", transportMode: "骑行", transportTime: "4分钟" },
      { id: "loc_02_04", name: "汕头市八一南昌起义纪念馆", type: "中间点", nextLocation: "loc_02_05", transportMode: "步行", transportTime: "5分钟" },
      { id: "loc_02_05", name: "小公园", type: "终点", transportMode: "", transportTime: "" }
    ],
    characters: [
      { id: "char_02_01", name: "东征军政治部干事", avatar: "👤", skill: "了解东征军政治工作" },
      { id: "char_02_02", name: "起义军通讯兵", avatar: "👤", skill: "擅长传递和解读军事命令" },
      { id: "char_02_03", name: "东江行政公署文员", avatar: "👤", skill: "熟悉政府运作流程" },
      { id: "char_02_04", name: "革命进步商人", avatar: "👤", skill: "擅长筹集资金和物资" },
      { id: "char_02_05", name: "青年地下党员", avatar: "👤", skill: "擅长隐蔽行动" },
      { id: "char_02_06", name: "桂园旧址守护人", avatar: "👤", skill: "了解桂园历史细节" },
      { id: "char_02_07", name: "工农运动骨干", avatar: "👤", skill: "擅长组织群众活动" },
      { id: "char_02_08", name: "红色战地记者", avatar: "👤", skill: "擅长记录和传播革命事迹" }
    ],
    completedCount: 0
  },
  route_03: {
    id: "route_03",
    title: "隐秘传星火，古道续荣光",
    color: "#2E5A4C",
    coverImage: "https://p11-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/1c98bd9243814af887ec9ca239371b99~tplv-a9rns2rl98-image.image",
    totalDistance: "约2.5公里（步行+骑行）",
    estimatedTime: "3-4小时",
    locationCount: 4,
    characterCount: 7,
    difficulty: 4,
    description: "本路线以隐秘的红色交通线为主题，通过参观小公园、交通线旧址、西堤公园和火车站，重现革命战争年代地下工作者冒着生命危险传递情报、护送革命同志的英勇事迹。",
    locations: [
      { id: "loc_03_01", name: "小公园·镇邦街7号中法药房旧址", type: "起点", nextLocation: "loc_03_02", transportMode: "步行", transportTime: "3分钟" },
      { id: "loc_03_02", name: "中央红色交通线旧址", type: "中间点", nextLocation: "loc_03_03", transportMode: "骑行", transportTime: "4分钟" },
      { id: "loc_03_03", name: "西堤公园", type: "中间点", nextLocation: "loc_03_04", transportMode: "骑行/步行", transportTime: "15分钟/20分钟" },
      { id: "loc_03_04", name: "潮汕铁路汕头老火车站旧址", type: "终点", transportMode: "", transportTime: "" }
    ],
    characters: [
      { id: "char_03_01", name: "交通站站长", avatar: "👤", skill: "统筹协调各方资源" },
      { id: "char_03_02", name: "地下情报员", avatar: "👤", skill: "擅长收集和传递情报" },
      { id: "char_03_03", name: "交通线护送员", avatar: "👤", skill: "擅长安全护送人员" },
      { id: "char_03_04", name: "药房掩护人员", avatar: "👤", skill: "提供医疗支持和掩护" },
      { id: "char_03_05", name: "铁路工人革命者", avatar: "👤", skill: "熟悉铁路运输系统" },
      { id: "char_03_06", name: "码头进步工人", avatar: "👤", skill: "擅长水上交通和搬运" },
      { id: "char_03_07", name: "红色档案管理员", avatar: "👤", skill: "擅长整理和保护重要文件" }
    ],
    completedCount: 0
  },
  route_04: {
    id: "route_04",
    title: "红色星火向海生——潮汕七日红与澄海革命策应",
    color: "#1E90FF",
    coverImage: "https://p11-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/1c98bd9243814af887ec9ca239371b99~tplv-a9rns2rl98-image.image",
    totalDistance: "约3公里（步行+骑行）",
    estimatedTime: "3-4小时",
    locationCount: 3,
    characterCount: 8,
    difficulty: 4,
    description: "本路线以\"潮汕七日红\"为主题，体验南昌起义军援澄部队登陆、策应战备会议，以及中共澄海县第一次党员代表大会召开三大历史场景，感受\"三日红\"的壮烈历史，了解南昌起义军策应作战与澄海第一个红色政权的建立历程。",
    locations: [
      { id: "loc_04_01", name: "后沟红色码头", type: "起点", nextLocation: "loc_04_02", transportMode: "步行", transportTime: "15分钟" },
      { id: "loc_04_02", name: "丽泽斋", type: "中间点", nextLocation: "loc_04_03", transportMode: "步行", transportTime: "10分钟" },
      { id: "loc_04_03", name: "许氏宗祠（荆祖祠）", type: "终点", transportMode: "", transportTime: "" }
    ],
    characters: [
      { id: "char_04_01", name: "起义军登陆指挥员", avatar: "👤", skill: "指挥部队登陆作战" },
      { id: "char_04_02", name: "澄海县委代表", avatar: "👤", skill: "协调地方武装力量" },
      { id: "char_04_03", name: "海上交通员", avatar: "👤", skill: "熟悉海上航线" },
      { id: "char_04_04", name: "农民自卫军战士", avatar: "👤", skill: "了解地方民情" },
      { id: "char_04_05", name: "党员代表", avatar: "👤", skill: "参与党代会讨论" },
      { id: "char_04_06", name: "红色政权文书", avatar: "👤", skill: "起草革命文件" },
      { id: "char_04_07", name: "战地医护员", avatar: "👤", skill: "提供医疗支援" },
      { id: "char_04_08", name: "历史见证者", avatar: "👤", skill: "讲述革命故事" }
    ],
    completedCount: 0
  }
}

Page({
  data: {
    route: {}
  },

  onLoad(options) {
    const routeId = options.id
    this.setData({ route: mockRoutes[routeId] || {} })
  },

  goCharacterSelect() {
    const routeId = this.data.route.id
    wx.navigateTo({ url: `/pages/character-select/character-select?id=${routeId}` })
  }
})
