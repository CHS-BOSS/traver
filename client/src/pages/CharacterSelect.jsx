import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { routesAPI, userAPI } from '../services/api'

function CharacterSelect() {
  const { routeId } = useParams()
  const navigate = useNavigate()
  const [route, setRoute] = useState(null)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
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

  const handleConfirm = async () => {
    if (!selectedCharacter) {
      alert('请选择一个角色')
      return
    }

    try {
      await userAPI.updateUserData({
        currentRoute: routeId,
        selectedCharacter: selectedCharacter.id,
        currentLocationIndex: 0
      })
      navigate('/task')
    } catch (error) {
      console.error('保存失败', error)
      alert('保存失败')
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
      <header className="bg-primary text-white p-4 shadow-md flex items-center sticky top-0">
        <button onClick={() => navigate(`/route/${routeId}`)} className="mr-4">
          <i className="fa fa-arrow-left text-xl"></i>
        </button>
        <h1 className="text-xl font-bold">选择角色</h1>
      </header>

      <div className="p-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold">{route?.title}</h2>
          <p className="text-sm text-gray-600">请选择一个角色开始研学之旅</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {route?.characters.map((char) => (
            <div
              key={char.id}
              onClick={() => setSelectedCharacter(char)}
              className={`bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer transition-all ${
                selectedCharacter?.id === char.id ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className="p-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
                    {char.avatar}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold">{char.name}</h3>
                    <p className="text-xs text-gray-500">{char.skill}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleConfirm}
          disabled={!selectedCharacter}
          className="w-full bg-primary text-white py-3 rounded-lg font-bold disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          确认选择
        </button>
      </div>
    </div>
  )
}

export default CharacterSelect
