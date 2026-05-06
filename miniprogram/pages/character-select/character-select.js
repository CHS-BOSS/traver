const mockRoutes = {
  route_01: {
    id: "route_01",
    title: "热血铸忠魂，革命启新程",
    characters: [
      { id: "char_01_01", name: "抗日英烈后人", avatar: "👤", skill: "能够获取更多英烈事迹细节" },
      { id: "char_01_02", name: "青年学生革命者", avatar: "👤", skill: "擅长收集和分析情报" },
      { id: "char_01_03", name: "地下交通员", avatar: "👤", skill: "熟悉路线，可获得交通提示" },
      { id: "char_01_04", name: "东征军文职战士", avatar: "👤", skill: "了解军事历史背景" },
      { id: "char_01_05", name: "潮汕工农代表", avatar: "👤", skill: "擅长与当地群众交流" },
      { id: "char_01_06", name: "革命史官", avatar: "👤", skill: "能够解读历史文献" }
    ]
  },
  route_02: {
    id: "route_02",
    title: "东征燃星火，起义续征程",
    characters: [
      { id: "char_02_01", name: "东征军政治部干事", avatar: "👤", skill: "了解东征军政治工作" },
      { id: "char_02_02", name: "起义军通讯兵", avatar: "👤", skill: "擅长传递和解读军事命令" },
      { id: "char_02_03", name: "东江行政公署文员", avatar: "👤", skill: "熟悉政府运作流程" },
      { id: "char_02_04", name: "革命进步商人", avatar: "👤", skill: "擅长筹集资金和物资" },
      { id: "char_02_05", name: "青年地下党员", avatar: "👤", skill: "擅长隐蔽行动" },
      { id: "char_02_06", name: "桂园旧址守护人", avatar: "👤", skill: "了解桂园历史细节" },
      { id: "char_02_07", name: "工农运动骨干", avatar: "👤", skill: "擅长组织群众活动" },
      { id: "char_02_08", name: "红色战地记者", avatar: "👤", skill: "擅长记录和传播革命事迹" }
    ]
  },
  route_03: {
    id: "route_03",
    title: "隐秘传星火，古道续荣光",
    characters: [
      { id: "char_03_01", name: "交通站站长", avatar: "👤", skill: "统筹协调各方资源" },
      { id: "char_03_02", name: "地下情报员", avatar: "👤", skill: "擅长收集和传递情报" },
      { id: "char_03_03", name: "交通线护送员", avatar: "👤", skill: "擅长安全护送人员" },
      { id: "char_03_04", name: "药房掩护人员", avatar: "👤", skill: "提供医疗支持和掩护" },
      { id: "char_03_05", name: "铁路工人革命者", avatar: "👤", skill: "熟悉铁路运输系统" },
      { id: "char_03_06", name: "码头进步工人", avatar: "👤", skill: "擅长水上交通和搬运" },
      { id: "char_03_07", name: "红色档案管理员", avatar: "👤", skill: "擅长整理和保护重要文件" }
    ]
  },
  route_04: {
    id: "route_04",
    title: "红色星火向海生——潮汕七日红与澄海革命策应",
    characters: [
      { id: "char_04_01", name: "起义军登陆指挥员", avatar: "👤", skill: "指挥部队登陆作战" },
      { id: "char_04_02", name: "澄海县委代表", avatar: "👤", skill: "协调地方武装力量" },
      { id: "char_04_03", name: "海上交通员", avatar: "👤", skill: "熟悉海上航线" },
      { id: "char_04_04", name: "农民自卫军战士", avatar: "👤", skill: "了解地方民情" },
      { id: "char_04_05", name: "党员代表", avatar: "👤", skill: "参与党代会讨论" },
      { id: "char_04_06", name: "红色政权文书", avatar: "👤", skill: "起草革命文件" },
      { id: "char_04_07", name: "战地医护员", avatar: "👤", skill: "提供医疗支援" },
      { id: "char_04_08", name: "历史见证者", avatar: "👤", skill: "讲述革命故事" }
    ]
  }
}

Page({
  data: {
    route: {},
    selectedCharacter: null
  },

  onLoad(options) {
    const routeId = options.id
    this.setData({ route: mockRoutes[routeId] || {} })
  },

  selectCharacter(e) {
    const character = e.currentTarget.dataset.character
    this.setData({ selectedCharacter: character })
  },

  handleConfirm() {
    if (!this.data.selectedCharacter) {
      wx.showToast({ title: '请选择一个角色', icon: 'none' })
      return
    }

    const username = wx.getStorageSync('username')
    const savedData = wx.getStorageSync('userData_' + username) || { name: username, points: 0 }
    
    const newData = {
      ...savedData,
      currentRoute: this.data.route.id,
      selectedCharacter: this.data.selectedCharacter.id,
      currentLocationIndex: 0
    }
    
    wx.setStorageSync('userData_' + username, newData)
    wx.switchTab({ url: '/pages/task-center/task-center' })
  }
})
