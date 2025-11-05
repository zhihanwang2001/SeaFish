import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { SearchBar, PullToRefresh, TabBar } from 'antd-mobile'
import { HeartOutline, HeartFill, EnvironmentOutline } from 'antd-mobile-icons'
import UserProfile from '../UserProfile'
import './style.css'

// 模拟数据
const mockPiers = [
  {
    id: 1,
    name: '东海渔港码头',
    address: '浙江省舟山市东海路88号',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    price: 299,
    packageCount: 5,
    rating: 4.8,
    reviewCount: 128,
    liked: false,
  },
  {
    id: 2,
    name: '南沙深海码头',
    address: '广东省广州市南沙区海滨路66号',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    price: 399,
    packageCount: 8,
    rating: 4.9,
    reviewCount: 256,
    liked: false,
  },
  {
    id: 3,
    name: '青岛湾渔港',
    address: '山东省青岛市市南区海岸路128号',
    image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=800',
    price: 199,
    packageCount: 6,
    rating: 4.7,
    reviewCount: 98,
    liked: true,
  },
  {
    id: 4,
    name: '厦门海钓基地',
    address: '福建省厦门市思明区环岛路99号',
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800',
    price: 349,
    packageCount: 7,
    rating: 4.9,
    reviewCount: 189,
    liked: false,
  },
  {
    id: 5,
    name: '三亚南海码头',
    address: '海南省三亚市天涯区南海路168号',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    price: 499,
    packageCount: 10,
    rating: 5.0,
    reviewCount: 312,
    liked: false,
  },
]

const Home = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchValue, setSearchValue] = useState('')
  const [piers, setPiers] = useState(mockPiers)
  const [activeTabBar, setActiveTabBar] = useState('fishing')

  useEffect(() => {
    // 如果从其他页面返回时指定了要显示的标签页
    if (location.state?.tab) {
      setActiveTabBar(location.state.tab)
    }
  }, [location.state])

  const handleLike = (id) => {
    setPiers(piers.map(pier =>
      pier.id === id ? { ...pier, liked: !pier.liked } : pier
    ))
  }

  const handleCardClick = (id) => {
    navigate(`/route/${id}`)
  }

  const handleRefresh = async () => {
    // 模拟刷新
    await new Promise(resolve => setTimeout(resolve, 1000))
  }

  const handleTabBarChange = (key) => {
    setActiveTabBar(key)
  }

  return (
    <div className="home-page">
      {/* 顶部导航栏 */}
      {activeTabBar === 'fishing' && (
        <div className="home-header">
          <div className="header-content">
            <div className="logo-section">
              <span className="logo-icon">🐟</span>
              <span className="logo-text">SeaFish 拼船</span>
            </div>
            <div className="avatar">
              <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Felix&backgroundColor=b6e3f4" alt="avatar" />
            </div>
          </div>
        </div>
      )}

      {/* 内容区域 */}
      <div className="home-content">
        {activeTabBar === 'fishing' ? (
          <>
            {/* 搜索栏 */}
            <div className="search-section">
              <SearchBar
                placeholder="搜索码头/线路"
                value={searchValue}
                onChange={setSearchValue}
              />
            </div>

            {/* 线路卡片列表 */}
            <PullToRefresh onRefresh={handleRefresh}>
              <div className="pier-list">
                {piers.map(pier => (
                  <div
                    key={pier.id}
                    className="pier-card"
                    onClick={() => handleCardClick(pier.id)}
                  >
                    {/* 图片区域 */}
                    <div className="card-image">
                      <img src={pier.image} alt={pier.name} />
                      <div
                        className="like-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleLike(pier.id)
                        }}
                      >
                        {pier.liked ? (
                          <HeartFill fontSize={20} color="#F5222D" />
                        ) : (
                          <HeartOutline fontSize={20} color="#fff" />
                        )}
                      </div>
                    </div>

                    {/* 信息区域 */}
                    <div className="card-info">
                      <h3 className="pier-name">{pier.name}</h3>
                      <div className="pier-address">
                        <EnvironmentOutline fontSize={12} />
                        <span>{pier.address}</span>
                      </div>
                      <div className="card-footer">
                        <div className="price-section">
                          <span className="price">¥{pier.price}</span>
                          <span className="price-label">起</span>
                        </div>
                        <div className="meta-info">
                          <span className="package-count">{pier.packageCount}个套餐</span>
                          <span className="rating">
                            ⭐ {pier.rating} ({pier.reviewCount})
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </PullToRefresh>
          </>
        ) : (
          <UserProfile />
        )}
      </div>

      {/* 底部导航栏 */}
      <div className="bottom-tab-bar">
        <TabBar activeKey={activeTabBar} onChange={handleTabBarChange}>
          <TabBar.Item key="fishing" icon="🎣" title="去钓鱼" />
          <TabBar.Item key="profile" icon="👤" title="我的" />
        </TabBar>
      </div>
    </div>
  )
}

export default Home
