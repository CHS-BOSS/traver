import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { routesAPI, userAPI } from '../services/api'

function TaskCenter() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [route, setRoute] = useState(null)
  const [character, setCharacter] = useState(null)
  const [currentLocation, setCurrentLocation] = useState(null)
  const [tasks, setTasks] = useState(null)
  const [loading, setLoading] = useState(true)

  const taskData = {
    route_01: {
      loc_01_01: {
        collective: '集体完成鞠躬致敬仪式',
        quiz: {
          question: '忠烈祠是为了纪念什么而建的？',
          options: ['抗日英烈', '东征将士', '起义烈士', '地下党员'],
          answer: 'A'
        }
      },
      loc_01_02: {
        collective: '两两结对互讲革命故事',
        quiz: {
          question: '杨石魂在潮汕革命中的主要贡献是什么？',
          options: ['领导东征战役', '创建潮汕党组织', '指挥南昌起义', '建立红色交通线'],
          answer: 'B'
        }
      },
      loc_01_03: {
        collective: '全体参与"红色问答"，答对题目可盖章',
        quiz: {
          question: '东征军在潮汕地区的主要革命活动是什么？',
          options: ['建立苏维埃政权', '传播革命思想，推动工农运动', '开展抗日战争', '建立地下交通线'],
          answer: 'B'
        }
      }
    }
  }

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

        const loc = routeRes.data.locations[userRes.data.currentLocationIndex]
        setCurrentLocation(loc)

        const locationTasks = taskData[userRes.data.currentRoute]?.[loc.id]
        setTasks(locationTasks || { collective: '暂无任务' })
      }
    } catch (error) {
      console.error('加载数据失败', error)
    } finally {
      setLoading(false)
    }
  }

  const handleQuiz = () => {
    if (!tasks?.quiz) return

    const answer = window.prompt(`${tasks.quiz.question}\n\nA. ${tasks.quiz.options[0]}\nB. ${tasks.quiz.options[1]}\nC. ${tasks.quiz.options[2]}\nD. ${tasks.quiz.options[3]}\n\n请输入答案（A/B/C/D）：`)

    if (answer?.toUpperCase() === tasks.quiz.answer) {
      alert('回答正确！获得50积分和红色研学印章！')
      userAPI.addPoints(50)
      setUserData(prev => ({ ...prev, points: prev.points + 50 }))
    } else if (answer) {
      alert('回答错误，请再试一次')
    }
  }

  const handleNext = async () => {
    const nextIndex = userData.currentLocationIndex + 1

    if (nextIndex < route.locations.length) {
      await userAPI.updateUserData({ currentLocationIndex: nextIndex })
      const loc = route.locations[nextIndex]
      setCurrentLocation(loc)
      const locationTasks = taskData[userData.currentRoute]?.[loc.id]
      setTasks(locationTasks || { collective: '暂无任务' })
      setUserData(prev => ({ ...prev, currentLocationIndex: nextIndex }))
    } else {
      await userAPI.addPoints(100)
      await routesAPI.completeRoute(userData.currentRoute)
      navigate('/completion')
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

  if (!userData?.currentRoute) {
    return (
      <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
        <i className="fa fa-exclamation-circle text-4xl text-gray-400 mb-4"></i>
        <p className="text-gray-500 mb-4">请先选择路线和角色</p>
        <button onClick={() => navigate('/')} className="bg-primary text-white px-6 py-2 rounded-lg">
          返回首页
        </button>
      </div>
    )
  }

  const progressPercentage = Math.round((userData.currentLocationIndex / route.locations.length) * 100)

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">任务中心</h1>
          <div className="flex items-center">
            <i className="fa fa-star text-yellow-300 mr-1"></i>
            <span>{userData.points}</span>
          </div>
        </div>
      </header>

      <div className="p-4">
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-bold">{route.title}</h2>
              <p className="text-sm text-gray-600">
                第 {userData.currentLocationIndex + 1} 站 / 共 {route.locations.length} 站
              </p>
            </div>
            <span className="text-sm bg-primary text-white px-2 py-1 rounded-full">
              <i className="fa fa-user mr-1"></i>
              {character?.name}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
              <i className="fa fa-map-marker"></i>
            </div>
            <div className="ml-3">
              <h3 className="font-bold">{currentLocation?.name}</h3>
              <p className="text-xs text-green-600">
                <i className="fa fa-check-circle"></i> 已到达
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <h3 className="font-bold mb-2 flex items-center">
            <i className="fa fa-file-text-o text-primary mr-2"></i>
            集体任务
          </h3>
          <p className="text-sm bg-gray-50 p-3 rounded">{tasks?.collective}</p>

          <h3 className="font-bold mb-2 mt-4 flex items-center">
            <i className="fa fa-user-circle-o text-primary mr-2"></i>
            个人任务
          </h3>
          <p className="text-sm bg-gray-50 p-3 rounded">
            {character?.skill}
          </p>
        </div>

        <button
          onClick={handleQuiz}
          className="w-full bg-white shadow-sm rounded-lg p-4 flex flex-col items-center justify-center mb-4"
        >
          <i className="fa fa-question-circle text-2xl text-primary mb-2"></i>
          <span className="text-sm">问答答题</span>
        </button>

        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>任务进度</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-primary text-white py-3 rounded-lg font-bold flex items-center justify-center"
        >
          <i className="fa fa-map-o mr-2"></i>
          <span>
            {userData.currentLocationIndex < route.locations.length - 1 ? '导航到下一站' : '完成研学'}
          </span>
        </button>
      </div>
    </div>
  )
}

export default TaskCenter
