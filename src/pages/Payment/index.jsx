import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Toast, Result } from 'antd-mobile'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const Payment = () => {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const [paymentStatus, setPaymentStatus] = useState('pending') // pending, processing, success, failed
  const [loading, setLoading] = useState(false)
  const [countdown, setCountdown] = useState(5) // 倒计时秒数

  // 模拟订单数据
  const orderInfo = {
    orderNo: orderId || '202511050001',
    routeName: '东海渔港码头',
    packageName: '半日游套餐',
    date: '2025-11-12',
    time: '08:00',
    totalAmount: 299,  // 套餐总价
    deposit: 99,       // 定金
    boatFee: 200,      // 船费
  }

  const handlePay = async () => {
    setLoading(true)
    setPaymentStatus('processing')

    try {
      // 模拟微信支付
      await new Promise(resolve => setTimeout(resolve, 2000))

      // 模拟支付成功
      setPaymentStatus('success')
      setCountdown(5) // 重置倒计时
      Toast.show({
        icon: 'success',
        content: '支付成功',
      })
    } catch (error) {
      setPaymentStatus('failed')
      Toast.show({
        icon: 'fail',
        content: '支付失败，请重试',
      })
    } finally {
      setLoading(false)
    }
  }

  // 支付成功后的倒计时
  useEffect(() => {
    if (paymentStatus === 'success') {
      if (countdown > 0) {
        const timer = setTimeout(() => {
          setCountdown(countdown - 1)
        }, 1000)
        return () => clearTimeout(timer)
      } else {
        navigate(`/order/track/${orderId}`)
      }
    }
  }, [paymentStatus, countdown, orderId, navigate])

  const handleRetry = () => {
    setPaymentStatus('pending')
  }

  const handleCancel = () => {
    navigate(-1)
  }

  // 支付成功页面
  if (paymentStatus === 'success') {
    return (
      <div className="payment-page">
        <Result
          status="success"
          title="支付成功"
          description={
            <div className="success-desc">
              <p>订单编号：{orderInfo.orderNo}</p>
              <p>已支付金额：¥{orderInfo.totalAmount}</p>
              <p className="countdown-tip">{countdown}秒后自动跳转到拼船进度页面</p>
            </div>
          }
        />
        <div className="payment-footer">
          <Button
            block
            color="primary"
            size="large"
            onClick={() => navigate(`/order/track/${orderId}`)}
          >
            查看拼船进度
          </Button>
          <Button
            block
            fill="outline"
            size="large"
            onClick={() => navigate('/order/list')}
            style={{ marginTop: '6px' }}
          >
            查看我的订单
          </Button>
        </div>
      </div>
    )
  }

  // 支付失败页面
  if (paymentStatus === 'failed') {
    return (
      <div className="payment-page">
        <Result
          status="error"
          title="支付失败"
          description="支付过程中出现问题，请重试"
        />
        <div className="payment-footer">
          <Button
            block
            color="primary"
            onClick={handleRetry}
          >
            重新支付
          </Button>
          <Button
            block
            fill="outline"
            onClick={handleCancel}
            style={{ marginTop: '12px' }}
          >
            取消订单
          </Button>
        </div>
      </div>
    )
  }

  // 支付处理中页面
  if (paymentStatus === 'processing') {
    return (
      <div className="payment-page">
        <Result
          status="waiting"
          title="支付处理中"
          description="请稍候..."
        />
      </div>
    )
  }

  // 待支付页面
  return (
    <div className="payment-page">
      {/* 顶部导航栏 */}
      <div className="payment-header">
        <div className="header-btn" onClick={() => navigate(-1)}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">支付页面</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      {/* 订单信息 */}
      <div className="order-info card">
        <div className="info-item">
          <span className="label">订单编号</span>
          <span className="value">{orderInfo.orderNo}</span>
        </div>
        <div className="info-item">
          <span className="label">线路名称</span>
          <span className="value">{orderInfo.routeName}</span>
        </div>
        <div className="info-item">
          <span className="label">套餐</span>
          <span className="value">{orderInfo.packageName}</span>
        </div>
        <div className="info-item">
          <span className="label">出海日期</span>
          <span className="value">{orderInfo.date} {orderInfo.time}</span>
        </div>
      </div>

      {/* 支付金额 */}
      <div className="amount-section">
        <div className="amount-label">应付金额</div>
        <div className="amount-value">
          <span className="currency">¥</span>
          <span className="number">{orderInfo.totalAmount}</span>
        </div>
        <div className="amount-breakdown">
          <p>其中定金 ¥{orderInfo.deposit}（不退），船费 ¥{orderInfo.boatFee}（上船支付）</p>
        </div>
      </div>

      {/* 支付方式 */}
      <div className="payment-method card">
        <div className="method-title">支付方式</div>
        <div className="method-item selected">
          <div className="method-icon wechat">📱</div>
          <div className="method-name">微信支付</div>
          <div className="method-check">✓</div>
        </div>
      </div>

      {/* 底部支付按钮 */}
      <div className="payment-footer">
        <div className="footer-amount">
          <span className="amount-label">应付金额</span>
          <span className="amount-value">¥{orderInfo.totalAmount}</span>
        </div>
        <Button
          color="primary"
          size="large"
          loading={loading}
          onClick={handlePay}
          className="pay-btn"
        >
          确认支付
        </Button>
      </div>
    </div>
  )
}

export default Payment
