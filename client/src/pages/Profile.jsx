import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { userAPI } from '../services/api'

function Profile({ setIsAuthenticated }) {
  const navigate = useNavigate()
  const [userData, setUserData] = useState({ name: '', points: 0, completedRoutes: [], medals: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const response = await userAPI.getUserData()
      setUserData(response.data)
    } catch (error) {
      console.error('加载数据失败', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    if (confirm('确定要退出登录吗？')) {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      setIsAuthenticated(false)
      navigate('/login')
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <div className="text-center">
          <i className="fa fa-spinner fa-spin text-3xl text-primary"></i>
          <p className="mt-2 text-gray-500">加载中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">我的</h1>
          <button>
            <i className="fa fa-cog text-xl"></i>
          </button>
        </div>
      </header>

      <div className="p-4">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
              <i className="fa fa-user"></i>
            </div>
            <div className="ml-4">
              <h2 className="font-bold text-lg">{userData.name}</h2>
              <p className="text-sm text-gray-600">
                已完成 {userData.completedRoutes.length} 条路线
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <i className="fa fa-star text-yellow-500"></i>
              </div>
              <div className="ml-3">
                <p className="text-sm text-gray-600">我的积分</p>
                <p className="font-bold">{userData.points}</p>
              </div>
            </div>
            <button className="text-primary">
              <i className="fa fa-exchange"></i> 兑换
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h3 className="font-bold mb-4">我的勋章墙</h3>
          <div className="grid grid-cols-3 gap-4">
            {['忠烈传承者', '东征星火', '隐秘交通员'].map((medalName, index) => {
              const hasMedal = userData.medals.some(m => m.name === medalName)
              return (
                <div key={index} className="medal-card bg-gray-50 rounded-lg p-3 text-center">
                  <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
                    hasMedal ? 'bg-yellow-100' : 'bg-gray-200'
                  }`}>
                    <i className={`fa ${hasMedal ? 'fa-medal text-yellow-500' : 'fa-lock text-gray-400'}`}></i>
                  </div>
                  <p className="text-xs mt-2">{medalName}</p>
                  <p className="text-xs text-gray-500">路线{index + 1}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center">
              <i className="fa fa-shopping-bag text-primary mr-3"></i>
              <span>我的订单</span>
            </div>
            <i className="fa fa-angle-right text-gray-400"></i>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center">
              <i className="fa fa-map-marker text-primary mr-3"></i>
              <span>我的足迹</span>
            </div>
            <i className="fa fa-angle-right text-gray-400"></i>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center">
              <i className="fa fa-users text-primary mr-3"></i>
              <span>邀请好友</span>
            </div>
            <i className="fa fa-angle-right text-gray-400"></i>
          </div>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <i className="fa fa-comment text-primary mr-3"></i>
              <span>意见反馈</span>
            </div>
            <i className="fa fa-angle-right text-gray-400"></i>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-3 rounded-lg font-bold flex items-center justify-center"
        >
          <i className="fa fa-sign-out mr-2"></i>
          退出登录
        </button>
      </div>
    </div>
  )
}

export default Profile
