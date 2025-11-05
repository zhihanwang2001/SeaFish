import { useNavigate } from 'react-router-dom'
import { LeftOutline } from 'antd-mobile-icons'
import OrderList from '../OrderList'
import './style.css'

const UserOrders = () => {
  const navigate = useNavigate()

  return (
    <div className="userorders-page">
      <div className="orders-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">我的订单</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>
      <OrderList />
    </div>
  )
}

export default UserOrders
