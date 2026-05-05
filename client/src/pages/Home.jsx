import { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { routesAPI, userAPI } from '../services/api'

function Home() {
  const [routes, setRoutes] = useState([])
  const [loading, setLoading] = useState(true)
  const [userData, setUserData] = useState({ points: 0 })
  const navigate = useNavigate()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const routesRes = await routesAPI.getAllRoutes()
      setRoutes(routesRes.data)
      const userRes = await userAPI.getUserData()
      setUserData(userRes.data)
    } catch (error) {
      console.error('加载数据失败', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    window.location.href = '/login'
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen pb-16">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">游点红</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">
              <i className="fa fa-star text-yellow-300 mr-1"></i>
              {userData.points}
            </span>
            <button onClick={handleLogout}>
              <i className="fa fa-sign-out text-xl"></i>
            </button>
          </div>
        </div>
      </header>

      <main className="p-4">
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-4">三条红色研学路线</h2>
          {loading ? (
            <div className="text-center py-8 text-gray-500">加载中...</div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {routes.map((route) => (
                <Link
                  key={route.id}
                  to={`/route/${route.id}`}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="h-2" style={{ backgroundColor: route.color }}></div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{route.title.split('，')[0]}</h3>
                    <p className="text-sm text-gray-600 mt-1">{route.title.split('，')[1]}</p>
                    <div className="flex justify-between mt-3 text-xs text-gray-500">
                      <span>{route.locationCount}点位</span>
                      <span>{route.estimatedTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">热门推荐</h2>
          <div className="bg-gray-50 rounded-lg p-4">
            {routes.map((route) => (
              <div key={route.id} className="flex justify-between items-center py-2">
                <div>
                  <span className="font-bold">{route.title.split('，')[0]}</span>
                  <p className="text-sm text-gray-600">本周完成{route.completedCount}人</p>
                </div>
                <i className="fa fa-fire text-secondary"></i>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16 max-w-md mx-auto z-10">
        <button className="flex flex-col items-center text-primary">
          <i className="fa fa-home text-xl"></i>
          <span className="text-xs mt-1">首页</span>
        </button>
        <button className="flex flex-col items-center text-gray-400" onClick={() => navigate('/task')}>
          <i className="fa fa-flag-checkered text-xl"></i>
          <span className="text-xs mt-1">任务</span>
        </button>
        <button className="flex flex-col items-center text-gray-400" onClick={() => navigate('/profile')}>
          <i className="fa fa-user text-xl"></i>
          <span className="text-xs mt-1">我的</span>
        </button>
      </nav>

      <Outlet />
    </div>
  )
}

export default Home
