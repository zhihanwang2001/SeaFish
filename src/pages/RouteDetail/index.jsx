import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Swiper, Button, Collapse, Toast } from 'antd-mobile'
import { LeftOutline, EnvironmentOutline } from 'antd-mobile-icons'
import './style.css'

const RouteDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedPackage, setSelectedPackage] = useState(null)

  // 模拟数据
  const route = {
    id,
    name: '东海渔港码头',
    address: '浙江省舟山市东海路88号',
    rating: 4.8,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    ],
    packages: [
      {
        id: 1,
        name: '半日游套餐',
        price: 299,
        duration: '4小时',
        maxPeople: 6,
        features: ['渔具提供', '船长指导', '鱼饵包含'],
      },
      {
        id: 2,
        name: '全日游套餐',
        price: 499,
        duration: '8小时',
        maxPeople: 8,
        features: ['渔具提供', '船长指导', '鱼饵包含', '午餐提供'],
      },
    ],
    features: [
      { icon: '🎣', title: '专业装备', desc: '提供专业海钓装备' },
      { icon: '👨‍✈️', title: '资深船长', desc: '10年以上经验船长' },
      { icon: '🐟', title: '渔场优选', desc: '精选优质渔场' },
      { icon: '📸', title: '免费拍照', desc: '专业摄影记录' },
    ],
  }

  const handleBook = () => {
    if (!selectedPackage) {
      return
    }
    navigate('/booking', { state: { routeId: id, packageId: selectedPackage } })
  }

  const handleShare = () => {
    Toast.show({
      icon: 'success',
      content: '分享功能开发中...',
    })
  }

  return (
    <div className="route-detail-page">
      {/* 顶部导航栏 */}
      <div className="detail-header">
        <div className="header-btn back-btn" onClick={() => navigate(-1)}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-btn share-btn" onClick={handleShare}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
        </div>
      </div>

      {/* 轮播图 */}
      <div className="detail-swiper">
        <Swiper autoplay loop>
          {route.images.map((img, index) => (
            <Swiper.Item key={index}>
              <img src={img} alt={`slide-${index}`} />
            </Swiper.Item>
          ))}
        </Swiper>
      </div>

      {/* 基本信息 */}
      <div className="detail-info card">
        <h1 className="route-title">{route.name}</h1>
        <div className="route-address">
          <EnvironmentOutline fontSize={14} />
          <span>{route.address}</span>
          <button className="nav-btn">导航</button>
        </div>
        <div className="route-rating">
          ⭐ {route.rating} 分 · {route.reviewCount} 条评价
        </div>
      </div>

      {/* 套餐选择 */}
      <div className="package-section">
        <h2 className="section-title">选择套餐</h2>
        <div className="package-list">
          {route.packages.map(pkg => (
            <div
              key={pkg.id}
              className={`package-card ${selectedPackage === pkg.id ? 'selected' : ''}`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              <div className="package-header">
                <h3>{pkg.name}</h3>
                <div className="package-price">¥{pkg.price}</div>
              </div>
              <div className="package-meta">
                {pkg.duration} · 最多{pkg.maxPeople}人
              </div>
              <div className="package-features">
                {pkg.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">{feature}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 玩法特色 */}
      <div className="features-section">
        <h2 className="section-title">玩法特色</h2>
        <div className="features-grid">
          {route.features.map((feature, idx) => (
            <div key={idx} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-title">{feature.title}</div>
              <div className="feature-desc">{feature.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 预订须知 */}
      <div className="notice-section">
        <Collapse>
          <Collapse.Panel key="refund" title="退款政策">
            <div className="notice-content">
              <p className="refund-highlight">· 定金¥99不退</p>
              <p>· 出海前7天：除定金外全额退款</p>
              <p>· 出海前7天内：退50%（不含定金）</p>
              <p>· 出海当天：不退款</p>
            </div>
          </Collapse.Panel>
          <Collapse.Panel key="safety" title="安全提示">
            <div className="notice-content">
              <p>· 请穿着舒适防滑鞋</p>
              <p>· 听从船长指挥</p>
              <p>· 晕船者提前准备药物</p>
            </div>
          </Collapse.Panel>
        </Collapse>
      </div>

      {/* 底部操作栏 */}
      <div className="detail-footer">
        <div className="footer-price">
          <span className="label">起步价</span>
          <span className="price">¥299</span>
        </div>
        <Button
          color="primary"
          size="large"
          disabled={!selectedPackage}
          onClick={handleBook}
          className="book-btn"
        >
          立即预订
        </Button>
      </div>
    </div>
  )
}

export default RouteDetail
