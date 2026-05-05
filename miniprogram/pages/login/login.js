const { authAPI } = require('../../utils/api.js')

Page({
  data: {
    username: '',
    password: '',
    loading: false
  },

  onUsernameInput(e) {
    this.setData({ username: e.detail.value })
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
  },

  handleLogin() {
    const { username, password } = this.data
    
    if (!username || !password) {
      wx.showToast({ title: '请输入用户名和密码', icon: 'none' })
      return
    }

    this.setData({ loading: true })

    authAPI.login(username, password).then((result) => {
      wx.setStorageSync('token', result.token)
      wx.setStorageSync('username', result.user.username)
      
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        wx.switchTab({ url: '/pages/home/home' })
      }, 1500)
    }).catch((error) => {
      wx.showToast({ title: error.error || '登录失败', icon: 'none' })
    }).finally(() => {
      this.setData({ loading: false })
    })
  },

  goRegister() {
    wx.navigateTo({ url: '/pages/register/register' })
  }
})
