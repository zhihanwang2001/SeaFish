import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './styles/global.css'

// Pages
import Login from './pages/Login'
import Home from './pages/Home'
import RouteDetail from './pages/RouteDetail'
import Booking from './pages/Booking'
import Payment from './pages/Payment'
import OrderList from './pages/OrderList'
import OrderDetail from './pages/OrderDetail'
import OrderTrack from './pages/OrderTrack'
import UserProfile from './pages/UserProfile'
import UserOrders from './pages/UserOrders'
import Settings from './pages/Settings'
import Agreement from './pages/Agreement'
import Favorites from './pages/Favorites'
import Coupons from './pages/Coupons'
import Reviews from './pages/Reviews'
import Help from './pages/Help'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/route/:id" element={<RouteDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment/:orderId" element={<Payment />} />
        <Route path="/order/list" element={<UserOrders />} />
        <Route path="/order/:id" element={<OrderDetail />} />
        <Route path="/order/track/:id" element={<OrderTrack />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/orders" element={<UserOrders />} />
        <Route path="/user/settings" element={<Settings />} />
        <Route path="/agreement" element={<Agreement />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/help" element={<Help />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}

export default App
