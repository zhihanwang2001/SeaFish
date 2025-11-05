import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LeftOutline, HeartFill } from 'antd-mobile-icons'
import './style.css'

const Favorites = () => {
  const navigate = useNavigate()
  const [favorites] = useState([
    {
      id: 1,
      name: '东海渔港码头',
      address: '浙江省舟山市东海路88号',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      price: 299,
      rating: 4.8,
    },
    {
      id: 2,
      name: '南沙深海码头',
      address: '广东省广州市南沙区海滨路66号',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      price: 399,
      rating: 4.9,
    },
  ])

  const handleCardClick = (id) => {
    navigate(`/route/${id}`)
  }

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">收藏的线路</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      <div className="favorites-content">
        {favorites.length > 0 ? (
          favorites.map(item => (
            <div key={item.id} className="favorite-card" onClick={() => handleCardClick(item.id)}>
              <div className="card-image">
                <img src={item.image} alt={item.name} />
                <div className="like-badge">
                  <HeartFill fontSize={20} color="#ff4d4f" />
                </div>
              </div>
              <div className="card-info">
                <div className="card-header">
                  <h3 className="card-title">{item.name}</h3>
                  <div className="card-price">
                    <span className="price-label">¥</span>
                    <span className="price-value">{item.price}</span>
                    <span className="price-unit">/人起</span>
                  </div>
                </div>
                <div className="card-address">{item.address}</div>
                <div className="card-footer">
                  <div className="rating">
                    <span className="rating-icon">⭐</span>
                    <span className="rating-value">{item.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">💙</div>
            <div className="empty-text">暂无收藏</div>
            <div className="empty-desc">快去收藏你喜欢的线路吧</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites
