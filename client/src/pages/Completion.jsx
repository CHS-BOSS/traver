import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userAPI, routesAPI } from '../services/api'

function Completion() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [route, setRoute] = useState(null)
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const userRes = await userAPI.getUserData()
      setUserData(userRes.data)

      if (userRes.data.currentRoute) {
        const routeRes = await routesAPI.getRouteById(userRes.data.currentRoute)
        setRoute(routeRes.data)

        const char = routeRes.data.characters.find(c => c.id === userRes.data.selectedCharacter)
        setCharacter(char)
      }
    } catch (error) {
      console.error('加载数据失败', error)
    } finally {
      setLoading(false)
    }
  }

  const getMedalName = () => {
    if (userData?.currentRoute === 'route_01') return '忠烈传承者'
    if (userData?.currentRoute === 'route_02') return '东征星火'
    if (userData?.currentRoute === 'route_03') return '隐秘交通员'
    return ''
  }

  const handleContinue = async () => {
    await userAPI.updateUserData({
      currentRoute: null,
      selectedCharacter: null,
      currentLocationIndex: 0
    })
    navigate('/')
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
        <button onClick={() => navigate('/')} className="mr-4">
          <i className="fa fa-arrow-left text-xl"></i>
        </button>
        <h1 className="text-xl font-bold inline">研学完成</h1>
      </header>

      <div className="p-4">
        <div className="text-center mb-6">
          <div className="inline-block bg-yellow-100 rounded-full p-4">
            <i className="fa fa-trophy text-4xl text-yellow-500"></i>
          </div>
          <h2 className="text-2xl font-bold mt-4">恭喜完成研学！</h2>
          <p className="text-gray-600">你成功完成了所有点位的任务</p>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="bg-primary p-4 text-white text-center">
            <h3 className="text-xl font-bold">红色研学证书</h3>
          </div>
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold mb-4">{route?.title}</h2>
            <div className="mb-4">
              <p className="text-gray-600">
                学员：<span>{userData?.name}</span>
              </p>
              <p className="text-gray-600">
                角色：<span>{character?.name}</span>
              </p>
              <p className="text-gray-600">
                日期：<span>{new Date().toLocaleDateString()}</span>
              </p>
            </div>
            <div className="mt-6">
              <div className="inline-block border-t border-gray-300 pt-2">
                <p className="italic text-gray-500">游点红认证</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h3 className="font-bold mb-3">获得成就</h3>

          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <i className="fa fa-medal text-yellow-500 text-xl"></i>
            </div>
            <div className="ml-3">
              <p className="font-medium">获得勋章</p>
              <p className="text-primary">{getMedalName()}</p>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <i className="fa fa-star text-blue-500 text-xl"></i>
            </div>
            <div className="ml-3">
              <p className="font-medium">获得积分</p>
              <p className="text-primary">+100 积分</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white border border-primary text-primary py-3 rounded-lg font-bold flex items-center justify-center">
            <i className="fa fa-share-alt mr-2"></i>
            分享海报
          </button>
          <button className="bg-white border border-primary text-primary py-3 rounded-lg font-bold flex items-center justify-center">
            <i className="fa fa-download mr-2"></i>
            保存证书
          </button>
          <button
            onClick={handleContinue}
            className="bg-white border border-primary text-primary py-3 rounded-lg font-bold flex items-center justify-center"
          >
            <i className="fa fa-arrow-right mr-2"></i>
            继续研学
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-primary text-white py-3 rounded-lg font-bold flex items-center justify-center"
          >
            <i className="fa fa-home mr-2"></i>
            返回首页
          </button>
        </div>
      </div>
    </div>
  )
}

export default Completion
