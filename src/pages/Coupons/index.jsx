import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Tabs, Button } from 'antd-mobile'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const Coupons = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('available')

  const availableCoupons = [
    {
      id: 1,
      name: '新人专享券',
      discount: 50,
      minAmount: 299,
      expireDate: '2025-12-31',
      type: 'cash',
    },
    {
      id: 2,
      name: '周末特惠',
      discount: 30,
      minAmount: 199,
      expireDate: '2025-11-30',
      type: 'cash',
    },
    {
      id: 3,
      name: '全场8折',
      discount: 0.8,
      minAmount: 0,
      expireDate: '2025-11-15',
      type: 'discount',
    },
  ]

  const usedCoupons = [
    {
      id: 4,
      name: '新人专享券',
      discount: 50,
      usedDate: '2025-11-01',
      type: 'cash',
    },
  ]

  const expiredCoupons = [
    {
      id: 5,
      name: '双11特惠',
      discount: 100,
      expireDate: '2025-11-11',
      type: 'cash',
    },
  ]

  const renderCoupon = (coupon, status) => (
    <div key={coupon.id} className={`coupon-card ${status}`}>
      <div className="coupon-left">
        <div className="coupon-amount">
          {coupon.type === 'cash' ? (
            <>
              <span className="amount-symbol">¥</span>
              <span className="amount-value">{coupon.discount}</span>
            </>
          ) : (
            <span className="amount-value">{(coupon.discount * 10).toFixed(1)}折</span>
          )}
        </div>
        <div className="coupon-condition">
          {coupon.minAmount > 0 ? `满${coupon.minAmount}可用` : '无门槛'}
        </div>
      </div>
      <div className="coupon-right">
        <div className="coupon-name">{coupon.name}</div>
        {status === 'available' && (
          <>
            <div className="coupon-expire">有效期至 {coupon.expireDate}</div>
            <Button size="small" color="primary" className="use-btn">
              立即使用
            </Button>
          </>
        )}
        {status === 'used' && (
          <div className="coupon-status">已使用 {coupon.usedDate}</div>
        )}
        {status === 'expired' && (
          <div className="coupon-status">已过期 {coupon.expireDate}</div>
        )}
      </div>
      <div className="coupon-circle coupon-circle-left"></div>
      <div className="coupon-circle coupon-circle-right"></div>
    </div>
  )

  return (
    <div className="coupons-page">
      <div className="coupons-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">优惠券</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <Tabs.Tab title="可使用" key="available">
          <div className="coupons-content">
            {availableCoupons.length > 0 ? (
              availableCoupons.map(coupon => renderCoupon(coupon, 'available'))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🎟️</div>
                <div className="empty-text">暂无可用优惠券</div>
              </div>
            )}
          </div>
        </Tabs.Tab>
        <Tabs.Tab title="已使用" key="used">
          <div className="coupons-content">
            {usedCoupons.length > 0 ? (
              usedCoupons.map(coupon => renderCoupon(coupon, 'used'))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🎟️</div>
                <div className="empty-text">暂无已使用优惠券</div>
              </div>
            )}
          </div>
        </Tabs.Tab>
        <Tabs.Tab title="已过期" key="expired">
          <div className="coupons-content">
            {expiredCoupons.length > 0 ? (
              expiredCoupons.map(coupon => renderCoupon(coupon, 'expired'))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🎟️</div>
                <div className="empty-text">暂无已过期优惠券</div>
              </div>
            )}
          </div>
        </Tabs.Tab>
      </Tabs>
    </div>
  )
}

export default Coupons
