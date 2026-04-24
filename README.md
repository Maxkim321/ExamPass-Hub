# ExamPass Hub
大学生资料共享与刷题平台

## 项目简介

ExamPass Hub 是一个专为大学生设计的资料共享与刷题平台，旨在帮助学生更好地准备考试，分享学习资料，并通过刷题提高考试成绩。

## 功能特性

- 📚 **资料共享** - 上传和下载各类学习资料
- 📝 **刷题练习** - 在线刷题，提升应试能力
- 💬 **消息系统** - 实时消息通知与交流
- 👤 **用户认证** - 完善的登录注册系统
- 🎨 **现代化界面** - 简洁美观的用户界面设计

## 技术栈

### 前端

- **Vue 3** - 渐进式 JavaScript 框架
- **Vue Router** - 官方路由管理器
- **Vite** - 下一代前端构建工具
- **GSAP** - 高性能动画库

### 后端

- **Express** - Node.js Web 应用框架
- **MySQL** - 关系型数据库
- **Sequelize** - Node.js ORM 框架
- **JWT** - 身份认证
- **bcryptjs** - 密码加密
- **Swagger** - API 文档

## 项目结构
```
ExamPass Hub/
├── public/                 # 静态资源
│   └── images/            # 图片资源
├── server/                # 后端服务
│   ├── src/
│   │   └── config/       # 配置文件
│   └── package.json
├── src/                   # 前端源码
│   ├── router/           # 路由配置
│   ├── views/            # 页面组件
│   ├── App.vue           # 根组件
│   ├── main.js           # 入口文件
│   └── style.css         # 全局样式
├── images/                # 图片资源
├── index.html             # HTML 模板
├── package.json           # 前端依赖配置
└── vite.config.js         # Vite 配置
```

## 安装与运行

### 前端

1. 安装依赖

```bash
npm install
```

2. 启动开发服务器

```bash
npm run dev
```

3. 构建生产版本

```bash
npm run build
```

4. 预览生产构建

```bash
npm run preview
```

### 后端

1. 进入后端目录

```bash
cd server
```

2. 安装依赖

```bash
npm install
```

3. 配置数据库

   - 在 `server/src/config/database.js` 中配置数据库连接信息

4. 启动开发服务器

```bash
npm run dev
```

5. 启动生产服务器

```bash
npm start
```

## 页面路由

- `/` - 登录/注册页
- `/home` - 首页
- `/materials` - 资料页
- `/practice` - 刷题页
- `/messages` - 消息页
- `/login` - 登录页
- `/register` - 注册页

## 开发说明

### 前端开发

- 使用 Vue 3 Composition API
- 遵循 Vue 风格指南
- 组件化开发，保持代码可维护性

### 后端开发

- RESTful API 设计
- 使用 Sequelize 进行数据库操作
- JWT 身份认证
- CORS 跨域支持

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎通过以下方式联系：
- 提交 Issue
- 发送邮件
