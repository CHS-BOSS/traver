const mockRoutes = [
  {
    id: "route_01",
    title: "热血铸忠魂，革命启新程",
    titlePart1: "热血铸忠魂",
    titlePart2: "革命启新程",
    color: "#C41E3A",
    locationCount: 3,
    estimatedTime: "3-4小时",
    completedCount: 0
  },
  {
    id: "route_02",
    title: "东征燃星火，起义续征程",
    titlePart1: "东征燃星火",
    titlePart2: "起义续征程",
    color: "#D4AF37",
    locationCount: 5,
    estimatedTime: "4-5小时",
    completedCount: 0
  },
  {
    id: "route_03",
    title: "隐秘传星火，古道续荣光",
    titlePart1: "隐秘传星火",
    titlePart2: "古道续荣光",
    color: "#2E5A4C",
    locationCount: 4,
    estimatedTime: "3-4小时",
    completedCount: 0
  },
  {
    id: "route_04",
    title: "红色星火向海生",
    titlePart1: "红色星火",
    titlePart2: "向海生",
    color: "#1E90FF",
    locationCount: 3,
    estimatedTime: "3-4小时",
    completedCount: 0
  }
]

Page({
  data: {
    routes: mockRoutes,
    userData: {}
  },

  onShow() {
    this.loadUserData()
  },

  loadUserData() {
    const username = wx.getStorageSync('username')
    const savedData = wx.getStorageSync('userData_' + username)
    this.setData({ userData: savedData || { name: username, points: 0 } })
  },

  goRouteDetail(e) {
    const routeId = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/route-detail/route-detail?id=${routeId}` })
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
