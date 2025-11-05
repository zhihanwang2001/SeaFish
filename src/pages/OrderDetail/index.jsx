import { useParams, useNavigate } from 'react-router-dom'
import { Button, Dialog, Toast } from 'antd-mobile'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const OrderDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text).then(() => {
      Toast.show({
        icon: 'success',
        content: `${label}已复制`,
      })
    })
  }

  const orderDetail = {
    orderNo: '202511050001',
    status: 'matched',
    routeName: '东海渔港码头',
    address: '浙江省舟山市东海路88号',
    packageName: '半日游套餐',
    date: '2025-11-12',
    time: '08:00',
    duration: '4小时',
    genderPreference: '不限男女',
    amount: 299,
    payTime: '2025-11-05 11:30:00',
    members: [
      { name: '张三', phone: '138****1234', isMe: true },
      { name: '李四', phone: '139****5678', isMe: false },
      { name: '王五', phone: '136****9012', isMe: false },
      { name: '赵六', phone: '137****3456', isMe: false },
      { name: '钱七', phone: '135****7890', isMe: false },
      { name: '孙八', phone: '133****2345', isMe: false },
    ],
    captain: {
      name: '王船长',
      phone: '138****8888',
      wechat: 'captain_wang88',
      boatName: '海钓者号',
    },
  }

  const handleCancel = async () => {
    const result = await Dialog.confirm({
      content: '确认取消订单吗？',
    })
    if (result) {
      navigate('/order/list')
    }
  }

  return (
    <div className="orderdetail-page">
      <div className="detail-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">订单详情</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      <div className="detail-card">
        <div className="card-title">订单信息</div>
        <div className="info-row">
          <span>订单编号</span>
          <span className="value">{orderDetail.orderNo}</span>
        </div>
        <div className="info-row">
          <span>线路名称</span>
          <span className="value">{orderDetail.routeName}</span>
        </div>
        <div className="info-row">
          <span>码头地址</span>
          <span className="value">{orderDetail.address}</span>
        </div>
      </div>

      <div className="detail-card">
        <div className="card-title">出海信息</div>
        <div className="info-row">
          <span>日期时间</span>
          <span className="value">{orderDetail.date} {orderDetail.time}</span>
        </div>
        <div className="info-row">
          <span>套餐</span>
          <span className="value">{orderDetail.packageName}</span>
        </div>
        <div className="info-row">
          <span>时长</span>
          <span className="value">{orderDetail.duration}</span>
        </div>
        <div className="info-row">
          <span>拼船偏好</span>
          <span className="value">{orderDetail.genderPreference}</span>
        </div>
      </div>

      <div className="detail-card">
        <div className="card-title">拼船成员 ({orderDetail.members.length}人)</div>
        {orderDetail.members.map((member, idx) => (
          <div key={idx} className="member-row">
            <span>{member.name} {member.isMe && <span className="me-tag">我</span>}</span>
            <span className="value">{member.phone}</span>
          </div>
        ))}
      </div>

      <div className="detail-card">
        <div className="card-title">船长信息</div>
        <div className="captain-box">
          <div className="captain-info-row">
            <span>船长姓名</span>
            <span>{orderDetail.captain.name}</span>
          </div>
          <div className="captain-info-row">
            <span>船只</span>
            <span>{orderDetail.captain.boatName}</span>
          </div>
          <div className="captain-info-row">
            <span>联系电话</span>
            <div className="value-with-copy">
              <span>{orderDetail.captain.phone}</span>
              <span
                className="copy-btn"
                onClick={() => handleCopy(orderDetail.captain.phone.replace(/\*/g, ''), '电话号码')}
              >
                复制
              </span>
            </div>
          </div>
          <div className="captain-info-row">
            <span>微信号</span>
            <div className="value-with-copy">
              <span>{orderDetail.captain.wechat}</span>
              <span
                className="copy-btn"
                onClick={() => handleCopy(orderDetail.captain.wechat, '微信号')}
              >
                复制
              </span>
            </div>
          </div>
          <Button
            block
            color="primary"
            size="small"
            style={{ marginTop: '12px' }}
            onClick={() => window.location.href = `tel:${orderDetail.captain.phone}`}
          >
            联系船长
          </Button>
        </div>
      </div>

      <div className="detail-card">
        <div className="card-title">支付信息</div>
        <div className="info-row">
          <span>支付金额</span>
          <span className="value price">¥{orderDetail.amount}</span>
        </div>
        <div className="info-row">
          <span>支付方式</span>
          <span className="value">微信支付</span>
        </div>
        <div className="info-row">
          <span>支付时间</span>
          <span className="value">{orderDetail.payTime}</span>
        </div>
      </div>

      {orderDetail.status === 'matching' && (
        <div className="detail-footer">
          <Button block fill="outline" color="danger" onClick={handleCancel}>
            取消订单
          </Button>
        </div>
      )}
    </div>
  )
}

export default OrderDetail
