import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Steps, Calendar, Button, Radio, Space } from 'antd-mobile'
import './style.css'

const { Step } = Steps

const Booking = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedDate, setSelectedDate] = useState(null)
  const [timeSlot, setTimeSlot] = useState(null) // 时段选择: 'morning', 'afternoon', 'fullday'
  const [genderPreference, setGenderPreference] = useState('any')
  const [experienceLevel, setExperienceLevel] = useState('any')
  const [ageGroup, setAgeGroup] = useState('any')

  // 模拟套餐类型（实际应该从路由参数或上下文获取）
  const packageType = 'halfday' // 'halfday' 或 'fullday'

  // 模拟获取当天船只库存（实际应该根据selectedDate从后端获取）
  const getAvailableBoats = () => {
    // 这里模拟返回剩余可用船只数量
    // 实际开发时应该根据选中的日期调用API获取
    return 3 // 剩余3艘船可预订
  }

  const steps = [
    { title: '选择日期' },
    { title: '拼船设置' },
    { title: '确认订单' },
  ]

  const handleNext = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1)
    } else {
      // 创建订单
      navigate('/payment/12345')
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      navigate(-1)
    }
  }

  return (
    <div className="booking-page">
      <div className="booking-header">
        <Steps current={currentStep}>
          {steps.map((step, index) => (
            <Step key={index} title={step.title} />
          ))}
        </Steps>
      </div>

      <div className="booking-content">
        {currentStep === 0 && (
          <div className="step-content">
            <Calendar
              selectionMode="single"
              value={selectedDate}
              onChange={setSelectedDate}
              min={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)}
            />
            {selectedDate && (
              <>
                <div className="inventory-tip">
                  <span className="tip-icon">⛵</span>
                  <span className="tip-text">剩余 <strong>{getAvailableBoats()}</strong> 艘船可预订</span>
                  <span className="tip-subtext">（每艘船6人拼船出海）</span>
                </div>

                {/* 时段选择 */}
                <div className="timeslot-section">
                  <h3 className="timeslot-title">选择出海时段</h3>
                  {packageType === 'halfday' ? (
                    <Radio.Group value={timeSlot} onChange={setTimeSlot}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Radio value="morning" className="timeslot-radio">
                          <div className="radio-content">
                            <span className="radio-icon">🌅</span>
                            <div>
                              <div className="radio-title">上午场</div>
                              <div className="radio-desc">08:00 - 12:00</div>
                            </div>
                          </div>
                        </Radio>
                        <Radio value="afternoon" className="timeslot-radio">
                          <div className="radio-content">
                            <span className="radio-icon">🌇</span>
                            <div>
                              <div className="radio-title">下午场</div>
                              <div className="radio-desc">13:00 - 17:00</div>
                            </div>
                          </div>
                        </Radio>
                      </Space>
                    </Radio.Group>
                  ) : (
                    <div className="fullday-notice">
                      <span className="notice-icon">☀️</span>
                      <span>全日游套餐：08:00 - 17:00</span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {currentStep === 1 && (
          <div className="step-content">
            <h2>设置拼船偏好</h2>
            <p className="step-desc">我们将为您匹配相同偏好的钓友</p>

            {/* 性别偏好 */}
            <div className="preference-section">
              <h3 className="preference-title">性别偏好</h3>
              <Radio.Group value={genderPreference} onChange={setGenderPreference}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Radio value="any" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">👥</span>
                      <div>
                        <div className="radio-title">不限男女</div>
                        <div className="radio-desc">接受任何性别的钓友</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="male" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">👨</span>
                      <div>
                        <div className="radio-title">仅限男性</div>
                        <div className="radio-desc">只与男性钓友拼船</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="female" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">👩</span>
                      <div>
                        <div className="radio-title">仅限女性</div>
                        <div className="radio-desc">只与女性钓友拼船</div>
                      </div>
                    </div>
                  </Radio>
                </Space>
              </Radio.Group>
            </div>

            {/* 经验水平 */}
            <div className="preference-section">
              <h3 className="preference-title">经验水平</h3>
              <Radio.Group value={experienceLevel} onChange={setExperienceLevel}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Radio value="any" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">🎯</span>
                      <div>
                        <div className="radio-title">不限水平</div>
                        <div className="radio-desc">新手老手都欢迎</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="beginner" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">🌱</span>
                      <div>
                        <div className="radio-title">新手友好</div>
                        <div className="radio-desc">适合初次海钓的钓友</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="experienced" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">⭐</span>
                      <div>
                        <div className="radio-title">经验丰富</div>
                        <div className="radio-desc">有一定海钓经验的钓友</div>
                      </div>
                    </div>
                  </Radio>
                </Space>
              </Radio.Group>
            </div>

            {/* 年龄段偏好 */}
            <div className="preference-section">
              <h3 className="preference-title">年龄段偏好</h3>
              <Radio.Group value={ageGroup} onChange={setAgeGroup}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Radio value="any" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">🌈</span>
                      <div>
                        <div className="radio-title">不限年龄</div>
                        <div className="radio-desc">各年龄段都可以</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="young" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">🎮</span>
                      <div>
                        <div className="radio-title">年轻人群</div>
                        <div className="radio-desc">18-35岁的年轻钓友</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="middle" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">💼</span>
                      <div>
                        <div className="radio-title">中年人群</div>
                        <div className="radio-desc">35-55岁的成熟钓友</div>
                      </div>
                    </div>
                  </Radio>
                  <Radio value="senior" className="preference-radio">
                    <div className="radio-content">
                      <span className="radio-icon">🎩</span>
                      <div>
                        <div className="radio-title">中老年人群</div>
                        <div className="radio-desc">55岁以上的资深钓友</div>
                      </div>
                    </div>
                  </Radio>
                </Space>
              </Radio.Group>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="step-content">
            <h2>确认订单信息</h2>
            <div className="order-summary card">
              <div className="summary-item">
                <span className="label">线路</span>
                <span className="value">东海渔港码头</span>
              </div>
              <div className="summary-item">
                <span className="label">套餐</span>
                <span className="value">半日游套餐</span>
              </div>
              <div className="summary-item">
                <span className="label">日期</span>
                <span className="value">{selectedDate?.toLocaleDateString()}</span>
              </div>
              <div className="summary-item">
                <span className="label">偏好</span>
                <span className="value">
                  {genderPreference === 'any' ? '不限男女' :
                   genderPreference === 'male' ? '仅限男性' : '仅限女性'}
                </span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-item price-item">
                <span className="label">应付金额</span>
                <span className="value price">¥299</span>
              </div>
              <div className="summary-tip">
                <p>其中定金 ¥99（不退），船费 ¥200</p>
                <p>🎣 渔具、鱼饵等费用钓点自费</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="booking-footer">
        <Button onClick={handlePrev} fill="outline">
          {currentStep === 0 ? '返回' : '上一步'}
        </Button>
        <Button
          color="primary"
          onClick={handleNext}
          disabled={
            currentStep === 0 &&
            (!selectedDate || (packageType === 'halfday' && !timeSlot))
          }
        >
          {currentStep === 2 ? '提交订单' : '下一步'}
        </Button>
      </div>
    </div>
  )
}

export default Booking
