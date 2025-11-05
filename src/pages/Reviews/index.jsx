import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Rate, TextArea, Button, Toast } from 'antd-mobile'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const Reviews = () => {
  const navigate = useNavigate()

  const myReviews = [
    {
      id: 1,
      routeName: '东海渔港码头',
      orderNo: '202511050001',
      rating: 5,
      content: '非常棒的体验！船长很专业，收获满满。',
      images: [],
      date: '2025-11-01',
    },
    {
      id: 2,
      routeName: '南沙深海码头',
      orderNo: '202510280001',
      rating: 4,
      content: '总体不错，就是天气有点不好，下次天气好再来。',
      images: [],
      date: '2025-10-28',
    },
  ]

  return (
    <div className="reviews-page">
      <div className="reviews-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">我的评价</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      <div className="reviews-content">
        {myReviews.length > 0 ? (
          myReviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="route-info">
                  <div className="route-name">{review.routeName}</div>
                  <div className="order-no">订单号：{review.orderNo}</div>
                </div>
                <div className="review-date">{review.date}</div>
              </div>
              <div className="review-rating">
                <Rate readOnly value={review.rating} />
              </div>
              <div className="review-content">{review.content}</div>
              {review.images && review.images.length > 0 && (
                <div className="review-images">
                  {review.images.map((img, idx) => (
                    <img key={idx} src={img} alt="review" />
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">⭐</div>
            <div className="empty-text">暂无评价</div>
            <div className="empty-desc">完成订单后可以进行评价</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reviews
