Page({
  data: {
    userData: {},
    route: {},
    character: null,
    medalName: '',
    currentDate: ''
  },

  onLoad() {
    this.setData({ currentDate: new Date().toLocaleDateString() })
    this.loadData()
  },

  loadData() {
    const username = wx.getStorageSync('username')
    const savedData = wx.getStorageSync('userData_' + username) || { name: username, points: 0 }
    this.setData({ userData: savedData })

    if (savedData.lastRoute) {
      this.setData({ medalName: this.getMedalName(savedData.lastRoute) })
    }
  },

  getMedalName(routeId) {
    if (routeId === 'route_01') return '忠烈传承者'
    if (routeId === 'route_02') return '东征星火'
    if (routeId === 'route_03') return '隐秘交通员'
    if (routeId === 'route_04') return '红色星火向海生'
    return ''
  },

  handleShare() {
    wx.showToast({ title: '分享功能开发中', icon: 'none' })
  },

  handleSave() {
    wx.showToast({ title: '保存功能开发中', icon: 'none' })
  },

  handleContinue() {
    wx.switchTab({ url: '/pages/home/home' })
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' })
  }
})
