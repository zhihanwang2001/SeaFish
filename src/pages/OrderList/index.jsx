import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Tabs, ProgressBar, Empty } from 'antd-mobile'
import './style.css'

const OrderList = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')

  // 模拟订单数据
  const mockOrders = [
    {
      id: 1,
      orderNo: '202511050001',
      routeName: '东海渔港码头',
      packageName: '半日游套餐',
      date: '2025-11-12',
      time: '08:00',
      amount: 299,
      status: 'matching', // pending_pay, matching, matched, completed, cancelled
      matchProgress: 0.5,
      currentPeople: 3,
      maxPeople: 6,
    },
    {
      id: 2,
      orderNo: '202511040002',
      routeName: '南沙深海码头',
      packageName: '全日游套餐',
      date: '2025-11-10',
      time: '07:00',
      amount: 499,
      status: 'matched',
      currentPeople: 8,
      maxPeople: 8,
    },
    {
      id: 3,
      orderNo: '202510280003',
      routeName: '青岛湾渔港',
      packageName: '半日游套餐',
      date: '2025-10-30',
      time: '09:00',
      amount: 199,
      status: 'completed',
    },
  ]

  const tabs = [
    { key: 'all', title: '全部' },
    { key: 'matching', title: '待拼船' },
    { key: 'matched', title: '已拼船' },
    { key: 'completed', title: '已完成' },
    { key: 'cancelled', title: '已取消' },
  ]

  const statusMap = {
    pending_pay: { text: '待支付', color: '#FAAD14' },
    matching: { text: '拼船中', color: '#1890FF' },
    matched: { text: '已拼船', color: '#52C41A' },
    completed: { text: '已完成', color: '#8C8C8C' },
    cancelled: { text: '已取消', color: '#BFBFBF' },
  }

  const filteredOrders = activeTab === 'all'
    ? mockOrders
    : mockOrders.filter(order => order.status === activeTab)

  const handleCardClick = (orderId) => {
    navigate(`/order/${orderId}`)
  }

  const handleTrack = (e, orderId) => {
    e.stopPropagation()
    navigate(`/order/track/${orderId}`)
  }

  const handlePay = (e, orderId) => {
    e.stopPropagation()
    navigate(`/payment/${orderId}`)
  }

  return (
    <div className="orderlist-page">
      {/* 顶部Tab */}
      <div className="order-tabs">
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          {tabs.map(tab => (
            <Tabs.Tab title={tab.title} key={tab.key} />
          ))}
        </Tabs>
      </div>

      {/* 订单列表 */}
      <div className="order-list">
        {filteredOrders.length === 0 ? (
          <Empty
            style={{ padding: '64px 0' }}
            imageStyle={{ width: 128 }}
            description="暂无订单"
          />
        ) : (
          filteredOrders.map(order => (
            <div
              key={order.id}
              className="order-card"
              onClick={() => handleCardClick(order.id)}
            >
              {/* 状态标签 */}
              <div
                className="status-tag"
                style={{ background: statusMap[order.status].color }}
              >
                {statusMap[order.status].text}
              </div>

              {/* 订单信息 */}
              <div className="order-info">
                <h3 className="route-name">{order.routeName}</h3>
                <div className="order-meta">
                  <span className="meta-item">
                    📅 {order.date} {order.time}
                  </span>
                  <span className="meta-item">
                    🎣 {order.packageName}
                  </span>
                </div>
              </div>

              {/* 拼船进度 */}
              {order.status === 'matching' && (
                <div className="match-progress">
                  <div className="progress-text">
                    拼船进度：{order.currentPeople}/{order.maxPeople}人
                  </div>
                  <ProgressBar
                    percent={(order.currentPeople / order.maxPeople) * 100}
                    style={{
                      '--fill-color': '#1890FF',
                    }}
                  />
                </div>
              )}

              {/* 底部操作区 */}
              <div className="order-footer">
                <div className="order-amount">¥{order.amount}</div>
                <div className="order-actions">
                  {order.status === 'pending_pay' && (
                    <button
                      className="action-btn primary"
                      onClick={(e) => handlePay(e, order.id)}
                    >
                      立即支付
                    </button>
                  )}
                  {order.status === 'matching' && (
                    <button
                      className="action-btn outline"
                      onClick={(e) => handleTrack(e, order.id)}
                    >
                      查看进度
                    </button>
                  )}
                  {order.status === 'matched' && (
                    <button
                      className="action-btn outline"
                      onClick={(e) => handleCardClick(order.id)}
                    >
                      查看详情
                    </button>
                  )}
                  {order.status === 'completed' && (
                    <button
                      className="action-btn outline"
                      onClick={(e) => navigate('/home')}
                    >
                      再来一单
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default OrderList
