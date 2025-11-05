import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Toast } from 'antd-mobile'
import './style.css'

const Login = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleWechatLogin = async () => {
    setLoading(true)
    try {
      // TODO: 实际微信登录逻辑
      // 模拟登录
      await new Promise(resolve => setTimeout(resolve, 1000))
      Toast.show({
        icon: 'success',
        content: '登录成功',
      })
      navigate('/home')
    } catch (error) {
      Toast.show({
        icon: 'fail',
        content: '登录失败，请重试',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-header">
        <div className="logo-container">
          <div className="logo">🐟</div>
          <h1 className="brand-name">SeaFish 海钓拼船</h1>
          <p className="brand-slogan">一起出海，共享渔获</p>
        </div>
      </div>

      <div className="login-illustration">
        <div className="ocean-wave">
          <svg viewBox="0 0 500 150" preserveAspectRatio="none">
            <path
              d="M0,100 C150,120 350,0 500,80 L500,150 L0,150 Z"
              fill="url(#ocean-gradient)"
            />
            <defs>
              <linearGradient id="ocean-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1890FF" />
                <stop offset="100%" stopColor="#096DD9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="login-actions">
        <Button
          block
          color="success"
          size="large"
          loading={loading}
          onClick={handleWechatLogin}
          className="wechat-login-btn"
        >
          微信一键登录
        </Button>

        <div className="agreement-text">
          <input type="checkbox" id="agree" defaultChecked />
          <label htmlFor="agree">
            登录即同意
            <a href="/agreement">《用户协议》</a>
            和
            <a href="/agreement">《隐私政策》</a>
          </label>
        </div>
      </div>
    </div>
  )
}

export default Login
