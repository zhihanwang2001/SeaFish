# SeaFish 用户端 - 开发文档

## 项目简介

SeaFish 海钓拼船预订平台 - 用户端H5应用，基于React + Vite + Ant Design Mobile开发。

## 技术栈

- **框架**: React 18
- **构建工具**: Vite
- **UI组件库**: Ant Design Mobile
- **路由**: React Router DOM v6
- **HTTP客户端**: Axios
- **样式**: CSS Modules + CSS Variables

## 项目结构

```
frontend/
├── src/
│   ├── pages/              # 页面组件
│   │   ├── Login/          # 登录页 ✅
│   │   ├── Home/           # 首页（码头列表）✅
│   │   ├── RouteDetail/    # 线路详情页 ✅
│   │   ├── Booking/        # 预订页面 ✅
│   │   ├── Payment/        # 支付页面 🚧
│   │   ├── OrderList/      # 订单列表 🚧
│   │   ├── OrderDetail/    # 订单详情 🚧
│   │   ├── OrderTrack/     # 拼船追踪 🚧
│   │   ├── UserProfile/    # 个人中心 🚧
│   │   ├── UserOrders/     # 我的订单 🚧
│   │   ├── Settings/       # 设置 🚧
│   │   └── Agreement/      # 用户协议 🚧
│   ├── components/         # 公共组件
│   ├── services/           # API服务
│   ├── utils/              # 工具函数
│   ├── styles/             # 全局样式
│   │   ├── variables.css   # CSS变量定义
│   │   └── global.css      # 全局样式
│   └── App.jsx             # 根组件
├── public/                 # 静态资源
└── package.json
```

## 已完成功能

### ✅ 核心页面
1. **登录页** (`/login`)
   - 微信登录UI
   - 用户协议勾选
   - 动画效果

2. **首页** (`/home`)
   - 码头列表展示
   - 搜索功能
   - 分类Tab筛选
   - 收藏功能
   - 下拉刷新
   - 卡片点击跳转

3. **线路详情页** (`/route/:id`)
   - 轮播图展示
   - 基本信息
   - 套餐选择
   - 玩法特色展示
   - 预订须知折叠面板
   - 底部操作栏

4. **预订页面** (`/booking`)
   - 三步预订流程
   - 日期选择日历
   - 性别偏好设置
   - 订单信息确认
   - 步骤导航

### 🎨 设计系统
- CSS变量统一管理
- 现代简约风格
- 响应式布局
- 统一配色方案
- 标准化间距和圆角

## 开发指南

### 安装依赖

```bash
cd frontend
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问: http://localhost:5174

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 页面路由

| 路由 | 页面 | 状态 |
|------|------|------|
| `/login` | 登录页 | ✅ |
| `/home` | 首页 | ✅ |
| `/route/:id` | 线路详情 | ✅ |
| `/booking` | 预订页面 | ✅ |
| `/payment/:orderId` | 支付页面 | 🚧 |
| `/order/list` | 订单列表 | 🚧 |
| `/order/:id` | 订单详情 | 🚧 |
| `/order/track/:id` | 拼船追踪 | 🚧 |
| `/user/profile` | 个人中心 | 🚧 |
| `/user/orders` | 我的订单 | 🚧 |
| `/user/settings` | 设置 | 🚧 |
| `/agreement` | 用户协议 | 🚧 |

## 待开发功能

### 🚧 支付页面
- [ ] 订单信息展示
- [ ] 支付金额显示
- [ ] 调起微信支付
- [ ] 支付状态反馈

### 🚧 订单管理
- [ ] 订单列表页面
- [ ] 订单状态筛选
- [ ] 订单详情页面
- [ ] 取消订单功能
- [ ] 订单评价

### 🚧 拼船追踪
- [ ] 拼船进度展示
- [ ] 成员列表显示
- [ ] 实时状态更新
- [ ] 拼船成功动画

### 🚧 个人中心
- [ ] 用户信息展示
- [ ] 功能菜单列表
- [ ] 退出登录

### 🚧 其他
- [ ] API集成
- [ ] 微信SDK集成
- [ ] 状态管理（Redux/Zustand）
- [ ] 错误处理
- [ ] 加载状态
- [ ] Toast提示

## 设计规范

### 颜色
- 品牌主色: `#1890FF`
- 成功色: `#52C41A`
- 警告色: `#FAAD14`
- 错误色: `#F5222D`
- 微信绿: `#07C160`

### 字体
- 大标题: 20px / 600
- 标题: 16px / 500
- 正文: 14px / 400
- 辅助: 12px / 400

### 间距
- xs: 4px
- sm: 8px
- md: 16px (标准)
- lg: 24px
- xl: 32px

## 模拟数据

当前使用前端模拟数据，待后端API开发完成后接入真实接口。

模拟数据位置：
- 首页码头数据: `src/pages/Home/index.jsx`
- 线路详情数据: `src/pages/RouteDetail/index.jsx`

## 注意事项

1. **移动端优化**
   - 禁用缩放: `user-scalable=no`
   - 适配安全区域
   - 优化触摸事件

2. **性能优化**
   - 图片懒加载
   - 路由懒加载
   - 列表虚拟化

3. **微信兼容**
   - 测试微信内置浏览器
   - 适配iOS/Android差异
   - 处理微信分享

## 下一步计划

1. 完成支付页面UI
2. 完成订单列表和详情页
3. 实现拼船追踪页面
4. 完成个人中心相关页面
5. 集成后端API
6. 接入微信登录和支付
7. 添加状态管理
8. 完善错误处理和加载状态
9. 性能优化
10. 测试和修复bug

## 开发者

- 开发时间: 2025-11-05
- 技术栈版本: React 18 + Vite 7 + Ant Design Mobile

## 相关文档

- [UI设计Prompts](../UI/UI_DESIGN_PROMPTS.md)
- [项目需求文档](../README.md)

---

**当前开发服务器运行在: http://localhost:5174**
