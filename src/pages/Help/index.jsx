import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Collapse, SearchBar } from 'antd-mobile'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const Help = () => {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')

  const helpCategories = [
    {
      title: '常见问题',
      items: [
        {
          question: '如何预订拼船？',
          answer: '选择您喜欢的线路和日期，设置拼船偏好后提交订单并支付即可。系统会自动为您匹配符合条件的钓友。'
        },
        {
          question: '拼船需要多久才能成功？',
          answer: '一般情况下，热门线路和日期1-2小时内即可成功拼船。具体时间取决于当前预订人数和您的偏好设置。'
        },
        {
          question: '拼船成功后可以取消吗？',
          answer: '出海前7天可退款（扣除定金），7天内退50%。定金¥99不退。具体退款政策请查看订单详情。'
        },
      ]
    },
    {
      title: '支付相关',
      items: [
        {
          question: '支持哪些支付方式？',
          answer: '目前支持微信支付。后续会陆续支持支付宝、银行卡等多种支付方式。'
        },
        {
          question: '定金是什么？',
          answer: '定金¥99用于平台服务费，不可退还。剩余费用为船费，根据退款政策可退。'
        },
        {
          question: '如何申请退款？',
          answer: '在订单详情页面点击"取消订单"，系统会根据退款政策自动计算退款金额并原路退回。'
        },
      ]
    },
    {
      title: '出海准备',
      items: [
        {
          question: '需要自带渔具吗？',
          answer: '渔具、鱼饵等需要在钓点自费购买或租赁。建议提前咨询船长了解具体情况。'
        },
        {
          question: '出海需要注意什么？',
          answer: '请提前查看天气预报，准备好防晒用品、晕船药等。听从船长安排，注意安全。'
        },
        {
          question: '可以带家人朋友一起吗？',
          answer: '可以的！您可以邀请朋友一起报名同一个线路和日期，系统会优先将您匹配到同一条船。'
        },
      ]
    },
    {
      title: '其他问题',
      items: [
        {
          question: '如何联系客服？',
          answer: '您可以通过"设置-帮助中心-在线客服"联系我们，工作时间为每天9:00-21:00。'
        },
        {
          question: '钓到的鱼归谁？',
          answer: '钓到的鱼归您所有！您可以选择带回家或在码头加工享用。'
        },
        {
          question: '遇到恶劣天气怎么办？',
          answer: '如遇恶劣天气无法出海，船长会提前通知并协调改期或全额退款。'
        },
      ]
    },
  ]

  const filteredCategories = helpCategories.map(category => ({
    ...category,
    items: category.items.filter(item =>
      searchValue === '' ||
      item.question.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchValue.toLowerCase())
    )
  })).filter(category => category.items.length > 0)

  return (
    <div className="help-page">
      <div className="help-header">
        <div className="header-btn" onClick={() => navigate('/home', { state: { tab: 'profile' } })}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">帮助中心</div>
        <div className="header-btn" style={{ visibility: 'hidden' }}></div>
      </div>

      <div className="help-search">
        <SearchBar
          placeholder="搜索问题"
          value={searchValue}
          onChange={setSearchValue}
        />
      </div>

      <div className="help-content">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, idx) => (
            <div key={idx} className="help-category">
              <div className="category-title">{category.title}</div>
              <Collapse>
                {category.items.map((item, itemIdx) => (
                  <Collapse.Panel key={itemIdx} title={item.question}>
                    <div className="answer-content">{item.answer}</div>
                  </Collapse.Panel>
                ))}
              </Collapse>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">❓</div>
            <div className="empty-text">未找到相关问题</div>
            <div className="empty-desc">试试其他关键词或联系在线客服</div>
          </div>
        )}
      </div>

      <div className="help-footer">
        <div className="contact-card">
          <div className="contact-title">没有找到答案？</div>
          <div className="contact-buttons">
            <div className="contact-btn" onClick={() => window.location.href = 'tel:400-888-8888'}>
              <span className="contact-icon">📞</span>
              <span>电话客服</span>
            </div>
            <div className="contact-btn">
              <span className="contact-icon">💬</span>
              <span>在线客服</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help
