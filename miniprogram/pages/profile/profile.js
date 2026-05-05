Page({
  data: {
    userData: {},
    medals: [
      { name: '忠烈传承者', route: 1, unlocked: false },
      { name: '东征星火', route: 2, unlocked: false },
      { name: '隐秘交通员', route: 3, unlocked: false }
    ]
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const username = wx.getStorageSync('username')
    const savedData = wx.getStorageSync('userData_' + username) || { name: username, points: 0 }
    this.setData({ userData: savedData })
    this.updateMedals()
  },

  updateMedals() {
    const completedRoutes = this.data.userData.completedRoutes || []
    const medals = this.data.medals.map((medal, index) => {
      const routeId = `route_0${index + 1}`
      return {
        ...medal,
        unlocked: completedRoutes.includes(routeId)
      }
    })
    this.setData({ medals })
  },

  handleLogout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('token')
          wx.removeStorageSync('username')
          wx.redirectTo({ url: '/pages/login/login' })
        }
      }
    })
  }
})
