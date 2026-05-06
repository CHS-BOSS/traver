const { taskData } = require('../../utils/tasks.js')

const routesData = {
  route_01: {
    id: "route_01",
    title: "热血铸忠魂，革命启新程",
    locations: [
      { id: "loc_01_01", name: "忠烈祠", type: "起点" },
      { id: "loc_01_02", name: "杨石魂纪念馆", type: "中间点" },
      { id: "loc_01_03", name: "东征军陈列馆", type: "终点" }
    ],
    characters: [
      { id: "char_01_01", name: "抗日英烈后人", skill: "获取英烈事迹细节" },
      { id: "char_01_02", name: "青年学生革命者", skill: "收集分析情报" },
      { id: "char_01_03", name: "地下交通员", skill: "获得交通提示" },
      { id: "char_01_04", name: "东征军文职战士", skill: "了解军事历史" },
      { id: "char_01_05", name: "潮汕工农代表", skill: "与群众交流" },
      { id: "char_01_06", name: "革命史官", skill: "解读历史文献" }
    ]
  },
  route_02: {
    id: "route_02",
    title: "东征燃星火，起义续征程",
    locations: [
      { id: "loc_02_01", name: "东征军陈列馆", type: "起点" },
      { id: "loc_02_02", name: "同文学堂", type: "中间点" },
      { id: "loc_02_03", name: "桂园旧址", type: "中间点" },
      { id: "loc_02_04", name: "南昌起义纪念馆", type: "中间点" },
      { id: "loc_02_05", name: "小公园", type: "终点" }
    ],
    characters: [
      { id: "char_02_01", name: "东征军政治部干事", skill: "了解政治工作" },
      { id: "char_02_02", name: "起义军通讯兵", skill: "传递军事命令" },
      { id: "char_02_03", name: "东江行政公署文员", skill: "熟悉政府流程" },
      { id: "char_02_04", name: "革命进步商人", skill: "筹集资金物资" },
      { id: "char_02_05", name: "青年地下党员", skill: "隐蔽行动" },
      { id: "char_02_06", name: "桂园旧址守护人", skill: "了解桂园历史" },
      { id: "char_02_07", name: "工农运动骨干", skill: "组织群众活动" },
      { id: "char_02_08", name: "红色战地记者", skill: "记录传播事迹" }
    ]
  },
  route_03: {
    id: "route_03",
    title: "隐秘传星火，古道续荣光",
    locations: [
      { id: "loc_03_01", name: "中法药房旧址", type: "起点" },
      { id: "loc_03_02", name: "红色交通线旧址", type: "中间点" },
      { id: "loc_03_03", name: "西堤公园", type: "中间点" },
      { id: "loc_03_04", name: "老火车站旧址", type: "终点" }
    ],
    characters: [
      { id: "char_03_01", name: "交通站站长", skill: "统筹协调资源" },
      { id: "char_03_02", name: "地下情报员", skill: "收集传递情报" },
      { id: "char_03_03", name: "交通线护送员", skill: "安全护送人员" },
      { id: "char_03_04", name: "药房掩护人员", skill: "医疗支持掩护" },
      { id: "char_03_05", name: "铁路工人革命者", skill: "熟悉铁路系统" },
      { id: "char_03_06", name: "码头进步工人", skill: "水上交通搬运" },
      { id: "char_03_07", name: "红色档案管理员", skill: "整理保护文件" }
    ]
  },
  route_04: {
    id: "route_04",
    title: "红色星火向海生——潮汕七日红与澄海革命策应",
    locations: [
      { id: "loc_04_01", name: "后沟红色码头", type: "起点" },
      { id: "loc_04_02", name: "丽泽斋", type: "中间点" },
      { id: "loc_04_03", name: "许氏宗祠（荆祖祠）", type: "终点" }
    ],
    characters: [
      { id: "char_04_01", name: "起义军登陆指挥员", skill: "指挥部队登陆作战" },
      { id: "char_04_02", name: "澄海县委代表", skill: "协调地方武装力量" },
      { id: "char_04_03", name: "海上交通员", skill: "熟悉海上航线" },
      { id: "char_04_04", name: "农民自卫军战士", skill: "了解地方民情" },
      { id: "char_04_05", name: "党员代表", skill: "参与党代会讨论" },
      { id: "char_04_06", name: "红色政权文书", skill: "起草革命文件" },
      { id: "char_04_07", name: "战地医护员", skill: "提供医疗支援" },
      { id: "char_04_08", name: "历史见证者", skill: "讲述革命故事" }
    ]
  }
}

Page({
  data: {
    userData: {},
    route: {},
    character: null,
    currentLocationIndex: 0,
    currentLocation: null,
    tasks: null,
    hasRoute: false,
    progressPercentage: 0,
    isLastLocation: false
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const username = wx.getStorageSync('username')
    const savedData = wx.getStorageSync('userData_' + username) || { name: username, points: 0 }
    
    this.setData({ userData: savedData })

    if (savedData.currentRoute) {
      const route = routesData[savedData.currentRoute]
      if (route) {
        this.setData({ route: route })

        const character = route.characters.find(c => c.id === savedData.selectedCharacter)
        this.setData({ character: character || route.characters[0] })

        const locationIndex = savedData.currentLocationIndex || 0
        const location = route.locations[locationIndex]
        this.setData({ 
          currentLocation: location,
          currentLocationIndex: locationIndex,
          hasRoute: true 
        })

        const routeTasks = taskData[savedData.currentRoute] || {}
        const tasks = routeTasks[location.id] || null
        this.setData({ tasks: tasks })

        this.updateProgress()
      } else {
        this.setData({ hasRoute: false })
      }
    } else {
      this.setData({ hasRoute: false })
    }
  },

  updateProgress() {
    const route = this.data.route
    if (!route || !route.locations) {
      this.setData({ progressPercentage: 0, isLastLocation: false })
      return
    }
    const percentage = Math.round((this.data.currentLocationIndex / route.locations.length) * 100)
    const isLast = this.data.currentLocationIndex >= route.locations.length - 1
    this.setData({ progressPercentage: percentage, isLastLocation: isLast })
  },

  handleQuiz() {
    const tasks = this.data.tasks
    if (!tasks || !tasks.quiz) {
      wx.showToast({ title: '暂无问答题目', icon: 'none' })
      return
    }

    const quiz = tasks.quiz
    
    wx.showModal({
      title: '红色问答',
      content: quiz.question + '\n\n' + quiz.options.join('\n'),
      editable: true,
      placeholderText: '请输入答案（A/B/C/D）',
      success: (res) => {
        if (res.confirm && res.content) {
          if (res.content.toUpperCase() === quiz.answer) {
            const username = wx.getStorageSync('username')
            const savedData = wx.getStorageSync('userData_' + username) || { name: username, points: 0 }
            savedData.points = (savedData.points || 0) + 50
            wx.setStorageSync('userData_' + username, savedData)
            
            wx.showToast({ title: '回答正确！获得50积分', icon: 'success' })
            this.loadData()
          } else {
            wx.showToast({ title: '回答错误，请再试一次', icon: 'none' })
          }
        }
      }
    })
  },

  handleNext() {
    const username = wx.getStorageSync('username')
    const savedData = wx.getStorageSync('userData_' + username) || { name: username, points: 0 }
    const route = this.data.route
    
    const nextIndex = this.data.currentLocationIndex + 1

    if (route && route.locations && nextIndex < route.locations.length) {
      savedData.currentLocationIndex = nextIndex
      wx.setStorageSync('userData_' + username, savedData)
      wx.showToast({ title: '已进入下一站', icon: 'success' })
      this.loadData()
    } else {
      savedData.points = (savedData.points || 0) + 100
      savedData.lastRoute = route ? route.id : null
      savedData.currentRoute = null
      savedData.selectedCharacter = null
      savedData.currentLocationIndex = 0
      
      const completedRoutes = savedData.completedRoutes || []
      if (route && !completedRoutes.includes(route.id)) {
        savedData.completedRoutes = [...completedRoutes, route.id]
      }
      
      wx.setStorageSync('userData_' + username, savedData)
      wx.redirectTo({ url: '/pages/completion/completion' })
    }
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' })
  }
})