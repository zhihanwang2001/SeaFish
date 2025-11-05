import { useNavigate } from 'react-router-dom'
import { LeftOutline } from 'antd-mobile-icons'
import './style.css'

const Agreement = () => {
  const navigate = useNavigate()

  return (
    <div className="agreement-page">
      <div className="agreement-header">
        <div className="header-btn" onClick={() => navigate(-1)}>
          <LeftOutline fontSize={24} />
        </div>
        <div className="header-title">用户协议</div>
        <div className="header-btn"></div>
      </div>

      <div className="agreement-content">
        <h1>SeaFish 用户服务协议</h1>

        <div className="notice-box">
          <div className="notice-icon">⚠️</div>
          <div className="notice-text">
            <strong>重要提示</strong>
            <p>请您仔细阅读本协议，特别是免除或限制责任的条款。</p>
          </div>
        </div>

        <section>
          <h2>1. 协议的范围</h2>
          <p>1.1 本协议是您与SeaFish平台之间关于您使用SeaFish服务所订立的协议。</p>
          <p>1.2 本协议内容包括协议正文及所有SeaFish已经发布的或将来可能发布的各类规则。</p>
        </section>

        <section>
          <h2>2. 账号注册</h2>
          <p>2.1 您需要注册一个SeaFish账号才能使用本服务。</p>
          <p>2.2 您应当提供真实、准确、完整的个人资料。</p>
          <p>2.3 您应对账号和密码的安全负责，并对该账号下的所有活动负责。</p>
        </section>

        <section>
          <h2>3. 服务内容</h2>
          <p>3.1 SeaFish提供海钓拼船预订服务，包括但不限于：</p>
          <ul>
            <li>线路信息展示</li>
            <li>在线预订和支付</li>
            <li>拼船撮合服务</li>
            <li>订单管理</li>
          </ul>
          <p>3.2 平台仅提供信息撮合服务，实际海钓活动由船长提供。</p>
        </section>

        <section>
          <h2>4. 使用规则</h2>
          <p>4.1 您承诺不会利用本服务从事违法违规活动。</p>
          <p>4.2 您应遵守拼船规则，配合船长安排。</p>
          <p>4.3 <strong className="highlight">平台内不得私下讨论船费问题，违者可能被封号。</strong></p>
        </section>

        <section>
          <h2>5. 退款政策</h2>
          <p>5.1 退款规则如下：</p>
          <ul>
            <li>出海前3天：全额退款</li>
            <li>出海前1-3天：退50%</li>
            <li>出海当天：不退款</li>
            <li>平台原因取消：全额退款</li>
          </ul>
          <p>5.2 退款将在审核通过后3-7个工作日内原路返回。</p>
        </section>

        <section>
          <h2>6. 安全须知</h2>
          <div className="notice-box warn">
            <div className="notice-icon">⚠️</div>
            <div className="notice-text">
              <p>6.1 海上活动存在一定风险，请您务必听从船长指挥。</p>
              <p>6.2 建议您购买相关保险。</p>
              <p>6.3 如遇恶劣天气，船长有权取消行程。</p>
            </div>
          </div>
        </section>

        <section>
          <h2>7. 责任限制</h2>
          <p>7.1 平台仅提供信息撮合服务，对海钓活动本身不承担责任。</p>
          <p>7.2 因不可抗力导致的损失，平台不承担赔偿责任。</p>
        </section>

        <section>
          <h2>8. 协议的变更</h2>
          <p>8.1 SeaFish有权根据需要修改本协议。</p>
          <p>8.2 协议变更后，如您继续使用服务，视为接受新协议。</p>
        </section>

        <section>
          <h2>9. 其他</h2>
          <p>9.1 本协议的解释、效力及纠纷的解决适用中华人民共和国法律。</p>
          <p>9.2 如有疑问，请联系客服：400-XXX-XXXX</p>
        </section>

        <div className="agreement-footer">
          <p>SeaFish 海钓拼船平台</p>
          <p>最后更新日期：2025年11月5日</p>
        </div>
      </div>
    </div>
  )
}

export default Agreement
