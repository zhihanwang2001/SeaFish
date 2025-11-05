import { useNavigate } from 'react-router-dom'
import { Switch, List } from 'antd-mobile'
import { LeftOutline, RightOutline } from 'antd-mobile-icons'
import './style.css'

const Settings = () => {
  const navigate = useNavigate()

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">设置</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      <div className="settings-section">
        <div className="section-title">个人信息</div>
        <div className="settings-list">
          <div className="settings-item">
            <span>头像</span>
            <div className="item-right">
              <img src="https://i.pravatar.cc/64" alt="avatar" className="avatar-thumb" />
              <RightOutline />
            </div>
          </div>
          <div className="settings-item">
            <span>昵称</span>
            <div className="item-right">
              <span className="value">海钓爱好者</span>
              <RightOutline />
            </div>
          </div>
          <div className="settings-item">
            <span>手机号</span>
            <div className="item-right">
              <span className="value">138****1234</span>
              <RightOutline />
            </div>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="section-title">通知设置</div>
        <div className="settings-list">
          <div className="settings-item">
            <span>订单通知</span>
            <Switch defaultChecked />
          </div>
          <div className="settings-item">
            <span>拼船成功通知</span>
            <Switch defaultChecked />
          </div>
          <div className="settings-item">
            <span>优惠活动通知</span>
            <Switch />
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="section-title">其他</div>
        <div className="settings-list">
          <div className="settings-item" onClick={() => navigate('/agreement')}>
            <span>用户协议</span>
            <RightOutline />
          </div>
          <div className="settings-item" onClick={() => navigate('/agreement')}>
            <span>隐私政策</span>
            <RightOutline />
          </div>
          <div className="settings-item">
            <span>清除缓存</span>
            <div className="item-right">
              <span className="value">12.5MB</span>
              <RightOutline />
            </div>
          </div>
          <div className="settings-item">
            <span>当前版本</span>
            <span className="value">v1.0.0</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
