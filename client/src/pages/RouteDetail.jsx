import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { routesAPI } from '../services/api'

function RouteDetail() {
  const { routeId } = useParams()
  const navigate = useNavigate()
  const [route, setRoute] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRoute()
  }, [routeId])

  const loadRoute = async () => {
    try {
      const response = await routesAPI.getRouteById(routeId)
      setRoute(response.data)
    } catch (error) {
      console.error('加载路线失败', error)
    } finally {
      setLoading(false)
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

  if (!route) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <p className="text-gray-500">路线不存在</p>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      <header className="bg-primary text-white p-4 shadow-md flex items-center sticky top-0">
        <button onClick={() => navigate('/')} className="mr-4">
          <i className="fa fa-arrow-left text-xl"></i>
        </button>
        <h1 className="text-xl font-bold">路线详情</h1>
      </header>

      <div className="p-4">
        <img src={route.coverImage} alt={route.title} className="w-full h-40 object-cover rounded-lg mb-4" />

        <h2 className="text-2xl font-bold mb-2">{route.title}</h2>

        <div className="flex items-center gap-2 mb-4">
          {[...Array(5)].map((_, i) => (
            <i
              key={i}
              className={`fa fa-star ${i < route.difficulty ? 'text-yellow-500' : 'text-gray-300'}`}
            ></i>
          ))}
          <span className="text-sm text-gray-600 ml-2">
            {route.difficulty === 5 ? '难度较高' : route.difficulty === 4 ? '难度适中' : '难度较低'}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
          <span>
            <i className="fa fa-map-marker text-primary mr-1"></i>
            共{route.locationCount}个点位
          </span>
          <span>
            <i className="fa fa-clock-o text-primary mr-1"></i>
            {route.estimatedTime}
          </span>
          <span>
            <i className="fa fa-road text-primary mr-1"></i>
            {route.totalDistance}
          </span>
        </div>

        <section className="mb-6">
          <h3 className="font-bold text-lg mb-2">路线地图</h3>
          <div className="bg-red-50 rounded-lg p-4">
            {route.locations.map((loc, index) => (
              <div key={loc.id} className="flex items-center mb-4">
                <div
                  className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs"
                >
                  {index + 1}
                </div>
                {index < route.locations.length - 1 && <div className="w-px h-6 bg-primary mx-2"></div>}
                <div className="flex-1">
                  <p className="font-medium">{loc.name}</p>
                  {loc.transportMode && (
                    <p className="text-xs text-gray-500">{loc.transportMode}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h3 className="font-bold text-lg mb-2">路线背景</h3>
          <p className="text-gray-700 text-sm leading-relaxed">{route.description}</p>
        </section>

        <section className="mb-6">
          <h3 className="font-bold text-lg mb-2">可选角色（{route.characterCount}人）</h3>
          <div className="grid grid-cols-2 gap-3">
            {route.characters.map((char) => (
              <div key={char.id} className="bg-gray-50 rounded-lg p-3 flex items-center">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl">
                  {char.avatar}
                </div>
                <div className="ml-2">
                  <p className="font-medium text-sm">{char.name}</p>
                  <p className="text-xs text-gray-500">{char.skill}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            已有 <span className="font-bold text-primary">{route.completedCount}</span> 人完成
          </p>
          <button
            onClick={() => navigate(`/route/${routeId}/character`)}
            className="bg-primary text-white px-6 py-2 rounded-full font-medium"
          >
            开始研学
          </button>
        </div>
      </div>
    </div>
  )
}

export default RouteDetail
