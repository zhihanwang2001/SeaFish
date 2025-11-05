import { useNavigate } from 'react-router-dom'
import { RightOutline } from 'antd-mobile-icons'
import './style.css'

const UserProfile = () => {
  const navigate = useNavigate()

  const menuItems = [
    { icon: '📋', title: '我的订单', path: '/order/list', badge: 2 },
    { icon: '❤️', title: '收藏的线路', path: '/favorites' },
    { icon: '🎟️', title: '优惠券', path: '/coupons', badge: 3 },
    { icon: '⭐', title: '我的评价', path: '/reviews' },
    { icon: '❓', title: '帮助中心', path: '/help' },
    { icon: '⚙️', title: '设置', path: '/user/settings' },
  ]

  return (
    <div className="userprofile-page">
      {/* 用户信息卡片 */}
      <div className="user-header">
        <div className="user-info">
          <div className="avatar">
            <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Felix&backgroundColor=b6e3f4" alt="avatar" />
          </div>
          <div className="user-details">
            <div className="username">海钓爱好者</div>
            <div className="user-phone">138****1234</div>
          </div>
        </div>
        <div className="settings-btn" onClick={() => navigate('/user/settings')}>
          ⚙️
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="stats-card">
        <div className="stat-item" onClick={() => navigate('/order/list')}>
          <div className="stat-number">12</div>
          <div className="stat-label">我的订单</div>
        </div>
        <div className="stat-item" onClick={() => navigate('/favorites')}>
          <div className="stat-number">5</div>
          <div className="stat-label">我的收藏</div>
        </div>
        <div className="stat-item" onClick={() => navigate('/coupons')}>
          <div className="stat-number">3</div>
          <div className="stat-label">优惠券</div>
        </div>
      </div>

      {/* 功能菜单 */}
      <div className="menu-section">
        {menuItems.map((item, idx) => (
          <div key={idx} className="menu-item" onClick={() => navigate(item.path)}>
            <div className="menu-icon">{item.icon}</div>
            <div className="menu-title">{item.title}</div>
            {item.badge && <div className="menu-badge">{item.badge}</div>}
            <RightOutline className="menu-arrow" />
          </div>
        ))}
      </div>

      {/* 退出登录 */}
      <div className="logout-section">
        <button className="logout-btn" onClick={() => navigate('/login')}>
          退出登录
        </button>
      </div>
    </div>
  )
}

export default UserProfile
