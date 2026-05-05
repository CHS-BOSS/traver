const { authAPI } = require('../../utils/api.js')

Page({
  data: {
    username: '',
    password: '',
    confirmPassword: '',
    loading: false
  },

  onUsernameInput(e) {
    this.setData({ username: e.detail.value })
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
  },

  onConfirmPasswordInput(e) {
    this.setData({ confirmPassword: e.detail.value })
  },

  handleRegister() {
    const { username, password, confirmPassword } = this.data
    
    if (!username || !password) {
      wx.showToast({ title: '请输入用户名和密码', icon: 'none' })
      return
    }

    if (password !== confirmPassword) {
      wx.showToast({ title: '两次输入的密码不一致', icon: 'none' })
      return
    }

    this.setData({ loading: true })

    authAPI.register(username, password).then(() => {
      wx.showToast({ title: '注册成功', icon: 'success' })
      
      setTimeout(() => {
        wx.navigateTo({ url: '/pages/login/login' })
      }, 1500)
    }).catch((error) => {
      wx.showToast({ title: error.error || '注册失败', icon: 'none' })
    }).finally(() => {
      this.setData({ loading: false })
    })
  },

  goLogin() {
    wx.navigateTo({ url: '/pages/login/login' })
  }
})
