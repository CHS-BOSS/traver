const BASE_URL = 'http://localhost:3000/api'

const getRegisteredUsers = () => {
  const users = wx.getStorageSync('registeredUsers') || []
  return users
}

const saveRegisteredUser = (username, password) => {
  const users = getRegisteredUsers()
  users.push({ username, password })
  wx.setStorageSync('registeredUsers', users)
}

const isRegistered = (username) => {
  const users = getRegisteredUsers()
  return users.some(user => user.username === username)
}

const validateLogin = (username, password) => {
  const users = getRegisteredUsers()
  return users.find(user => user.username === username && user.password === password)
}

const mockRoutes = [
  {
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
  {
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
  {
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
  }
]

const mockUserData = {
  name: '游客',
  points: 0,
  currentRoute: null,
  selectedCharacter: null,
  currentLocationIndex: 0,
  completedRoutes: [],
  medals: []
}

const request = (url, method = 'GET', data = {}) => {
  return new Promise((resolve, reject) => {
    try {
      if (url.includes('/routes')) {
        if (url === '/routes') {
          resolve(mockRoutes)
        } else {
          const id = url.split('/')[2]
          const route = mockRoutes.find(r => r.id === id)
          if (route) {
            resolve(route)
          } else {
            reject({ error: '路线不存在' })
          }
        }
      } else if (url.includes('/auth/login')) {
        const user = validateLogin(data.username, data.password)
        if (user) {
          resolve({ 
            token: 'mock_token_' + data.username,
            user: { id: 1, username: data.username }
          })
        } else {
          reject({ error: '用户名或密码错误' })
        }
      } else if (url.includes('/auth/register')) {
        if (isRegistered(data.username)) {
          reject({ error: '用户名已存在' })
        } else {
          saveRegisteredUser(data.username, data.password)
          resolve({ message: '注册成功' })
        }
      } else if (url.includes('/user/data')) {
        if (method === 'GET') {
          const username = wx.getStorageSync('username')
          const savedData = wx.getStorageSync('userData_' + username)
          resolve(savedData || { ...mockUserData, name: username })
        } else if (method === 'PUT') {
          const username = wx.getStorageSync('username')
          const savedData = wx.getStorageSync('userData_' + username) || { ...mockUserData, name: username }
          const newData = { ...savedData, ...data }
          wx.setStorageSync('userData_' + username, newData)
          resolve({ message: '更新成功' })
        }
      } else if (url.includes('/user/points/add')) {
        const username = wx.getStorageSync('username')
        const savedData = wx.getStorageSync('userData_' + username) || { ...mockUserData, name: username }
        savedData.points = (savedData.points || 0) + data.amount
        wx.setStorageSync('userData_' + username, savedData)
        resolve({ message: '积分添加成功', points: savedData.points })
      } else {
        reject({ error: '接口未实现' })
      }
    } catch (e) {
      reject({ error: e.message })
    }
  })
}

const authAPI = {
  register: (username, password) => request('/auth/register', 'POST', { username, password }),
  login: (username, password) => request('/auth/login', 'POST', { username, password })
}

const userAPI = {
  getUserData: () => request('/user/data'),
  updateUserData: (data) => request('/user/data', 'PUT', data),
  addPoints: (amount) => request('/user/points/add', 'POST', { amount })
}

const routesAPI = {
  getAllRoutes: () => request('/routes'),
  getRouteById: (id) => request(`/routes/${id}`),
  completeRoute: (id) => request(`/routes/${id}/complete`, 'POST')
}

module.exports = {
  authAPI,
  userAPI,
  routesAPI
}
