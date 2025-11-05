import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, ProgressCircle, Toast } from 'antd-mobile'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const OrderTrack = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0.5) // 0-1

  // 模拟拼船数据
  const [trackInfo, setTrackInfo] = useState({
    currentPeople: 3,
    maxPeople: 6,
    status: 'matching', // matching, success
    members: [
      { id: 1, name: '张三', avatar: 'https://i.pravatar.cc/100?img=1', gender: 'male', isMe: true },
      { id: 2, name: '李四', avatar: 'https://i.pravatar.cc/100?img=2', gender: 'male', isMe: false },
      { id: 3, name: '王五', avatar: 'https://i.pravatar.cc/100?img=3', gender: 'female', isMe: false },
    ],
    captain: null,
    estimatedTime: '预计2小时内完成拼船',
  })

  // 模拟拼船进度更新
  useEffect(() => {
    const timer = setInterval(() => {
      setTrackInfo(prev => {
        const newPeople = Math.min(prev.currentPeople + 1, prev.maxPeople)
        const newProgress = newPeople / prev.maxPeople

        if (newPeople === prev.maxPeople) {
          clearInterval(timer)
          // 显示拼船成功Toast
          Toast.show({
            icon: 'success',
            content: '拼船成功！',
            position: 'top',
          })
          return {
            ...prev,
            currentPeople: newPeople,
            status: 'success',
            members: [
              ...prev.members,
              {
                id: newPeople,
                name: `钓友${newPeople}`,
                avatar: `https://i.pravatar.cc/100?img=${newPeople + 10}`,
                gender: Math.random() > 0.5 ? 'male' : 'female',
                isMe: false,
              },
            ],
            captain: {
              name: '王船长',
              phone: '138****8888',
              avatar: 'https://i.pravatar.cc/100?img=50',
              boatName: '海钓者号',
            },
          }
        }

        return {
          ...prev,
          currentPeople: newPeople,
          members: [
            ...prev.members,
            {
              id: newPeople,
              name: `钓友${newPeople}`,
              avatar: `https://i.pravatar.cc/100?img=${newPeople + 10}`,
              gender: Math.random() > 0.5 ? 'male' : 'female',
              isMe: false,
            },
          ],
        }
      })

      setProgress(prev => Math.min(prev + 0.17, 1))
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  const handleBack = () => {
    navigate(-1)
  }

  const handleViewOrder = () => {
    navigate(`/order/${id}`)
  }

  return (
    <div className="ordertrack-page">
      {/* 顶部导航 */}
      <div className="track-header">
        <div className="header-btn" onClick={handleBack}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">拼船进度</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      {/* 进度圈 */}
      {trackInfo.status === 'matching' && (
        <div className="progress-section">
          <div className="progress-circle">
            <ProgressCircle
              percent={progress * 100}
              style={{
                '--size': '160px',
                '--track-width': '8px',
              }}
            >
              <div className="progress-content">
                <div className="progress-number">
                  {trackInfo.currentPeople}/{trackInfo.maxPeople}
                </div>
                <div className="progress-label">人</div>
              </div>
            </ProgressCircle>
          </div>
          <div className="progress-tip">
            还差{trackInfo.maxPeople - trackInfo.currentPeople}人即可成团
          </div>
          <div className="estimated-time">{trackInfo.estimatedTime}</div>
        </div>
      )}

      {/* 拼船规则 */}
      {trackInfo.status === 'matching' && (
        <div className="rules-section card">
          <div className="rules-title">拼船规则</div>
          <div className="rules-list">
            <div className="rule-item">
              <span className="rule-icon">📋</span>
              <span>相同套餐</span>
            </div>
            <div className="rule-item">
              <span className="rule-icon">📅</span>
              <span>相同日期</span>
            </div>
            <div className="rule-item">
              <span className="rule-icon">👥</span>
              <span>相同偏好</span>
            </div>
          </div>
        </div>
      )}

      {/* 当前成员 */}
      <div className="members-section card">
        <div className="members-title">
          当前成员 ({trackInfo.currentPeople}人)
        </div>
        <div className="members-grid">
          {trackInfo.members.map(member => (
            <div key={member.id} className={`member-card ${member.isMe ? 'is-me' : ''}`}>
              <div className="member-avatar">
                <img src={member.avatar} alt={member.name} />
                {member.gender === 'male' && <span className="gender-badge male">♂</span>}
                {member.gender === 'female' && <span className="gender-badge female">♀</span>}
              </div>
              <div className="member-name">{member.name}</div>
              {member.isMe && <div className="me-badge">我</div>}
            </div>
          ))}

          {/* 空位占位符 */}
          {Array.from({ length: trackInfo.maxPeople - trackInfo.currentPeople }).map((_, idx) => (
            <div key={`empty-${idx}`} className="member-card empty">
              <div className="member-avatar">
                <div className="avatar-placeholder">?</div>
              </div>
              <div className="member-name">等待中...</div>
            </div>
          ))}
        </div>
      </div>

      {/* 拼船成功信息 */}
      {trackInfo.status === 'success' && trackInfo.captain && (
        <div className="success-section">
          {/* 船长信息 */}
          <div className="captain-info card">
            <div className="captain-title">船长信息</div>
            <div className="captain-content">
              <div className="captain-avatar">
                <img src={trackInfo.captain.avatar} alt={trackInfo.captain.name} />
              </div>
              <div className="captain-details">
                <div className="captain-name">{trackInfo.captain.name}</div>
                <div className="captain-boat">🚢 {trackInfo.captain.boatName}</div>
                <div className="captain-phone">📞 {trackInfo.captain.phone}</div>
              </div>
            </div>
            <Button
              block
              color="primary"
              size="small"
              onClick={() => window.location.href = `tel:${trackInfo.captain.phone}`}
              style={{ marginTop: '12px' }}
            >
              联系船长
            </Button>
          </div>

          {/* 出海倒计时 */}
          <div className="countdown-section card">
            <div className="countdown-title">距离出海还有</div>
            <div className="countdown-time">
              <div className="time-block">
                <span className="time-number">7</span>
                <span className="time-label">天</span>
              </div>
              <span className="time-colon">:</span>
              <div className="time-block">
                <span className="time-number">12</span>
                <span className="time-label">时</span>
              </div>
              <span className="time-colon">:</span>
              <div className="time-block">
                <span className="time-number">30</span>
                <span className="time-label">分</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 等待中动画 */}
      {trackInfo.status === 'matching' && (
        <div className="waiting-animation">
          <div className="fishing-icon">🎣</div>
          <div className="waiting-text">正在为您寻找钓友...</div>
        </div>
      )}

      {/* 底部按钮 */}
      <div className="track-footer">
        <Button
          block
          color="primary"
          onClick={handleViewOrder}
        >
          查看订单详情
        </Button>
        {trackInfo.status === 'success' && (
          <Button
            block
            fill="outline"
            onClick={() => navigate('/home')}
            style={{ marginTop: '6px' }}
          >
            返回首页
          </Button>
        )}
      </div>
    </div>
  )
}

export default OrderTrack
