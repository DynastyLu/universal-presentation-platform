# Universal Presentation Platform

基于 React 19 + TypeScript + Vite 的通用前端工程脚手架，内置路由、权限、状态管理、请求层、国际化、主题系统、Mock、单元测试、E2E、Storybook、CI/CD 及 Docker 部署方案。

## 技术栈

- **核心**: React 19 + TypeScript 5 + Vite 8
- **路由**: React Router 7
- **状态管理**: Zustand 5
- **数据请求**: TanStack React Query 5
- **UI 组件**: shadcn/ui + Radix UI + Tailwind CSS 4
- **动画**: Framer Motion
- **表单**: React Hook Form + Zod
- **国际化**: i18next + react-i18next
- **测试**: Vitest + Testing Library + Playwright
- **Mock**: MSW 2
- **文档**: Storybook 8
- **监控**: Sentry
- **包管理**: pnpm

## 项目结构

```
src/
├── main.tsx                     # 应用入口，主题/路由/请求/Sentry 初始化
├── index.css                    # 全局样式 + Tailwind + 主题变量
├── animations.css               # 全局动画
├── components/
│   ├── ui/                      # shadcn/ui 基础组件
│   ├── Layout/                  # 全局布局（Header + Sidebar + TabBar + Footer）
│   ├── Header/                  # 顶部导航
│   ├── Sidebar/                 # 侧边栏（路由分类 + 权限过滤）
│   ├── TabBar/                  # 多标签页管理（持久化到 localStorage）
│   ├── Footer/                  # 页脚
│   ├── ProtectedRoute/          # 路由守卫（鉴权 + 角色检查）
│   ├── PermissionGate/          # 权限门控组件
│   ├── ErrorBoundary/           # 全局错误边界
│   ├── PageTransition/          # 页面过渡动画
│   └── UpdateNotifier/          # 版本更新通知
├── pages/                       # 页面组件（按需扩展）
├── router/
│   └── routes.ts                # 路由配置（分类 + 图标 + 权限）
├── stores/                      # Zustand 状态
│   ├── auth.ts                  # 认证状态模板
│   ├── theme.ts                 # 主题切换
│   └── toast.ts                 # 全局提示
├── hooks/                       # 自定义 Hooks
│   ├── useRequest.ts            # 请求封装
│   ├── usePermission.ts         # 权限检查
│   ├── useWebSocket.ts          # WebSocket 连接
│   └── useOnlineStatus.ts       # 在线状态
├── lib/                         # 工具库
│   ├── request.ts               # HTTP 请求层（token 注入 / 401 刷新 / 错误归一化）
│   ├── config.ts                # 运行时配置读取
│   ├── i18n.ts                  # 国际化初始化
│   ├── socket.ts                # WebSocket 客户端
│   ├── motion.ts                # Framer Motion 变体
│   └── utils.ts                 # 通用工具
├── providers/
│   └── AuthProvider.tsx          # 认证 Provider（请求层配置注入）
├── mocks/                       # MSW Mock
│   ├── browser.ts               # 浏览器端 Worker
│   ├── server.ts                # 测试端 Server
│   └── handlers/                # Mock Handler（按模块拆分）
├── locales/                     # 国际化文案
├── constants/                   # 常量
│   ├── routes.ts                # 路由路径常量
│   └── roles.ts                 # 角色/权限定义
├── schemas/                     # Zod Schema（按需扩展）
└── types/                       # TypeScript 类型
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

默认地址 http://localhost:5173 。开发环境默认启用 MSW Mock；如需直连后端：

```bash
# .env.local
VITE_USE_MOCK=false
VITE_API_BASE_URL=http://localhost:3000
```

## 常用命令

```bash
pnpm dev               # 开发模式
pnpm build             # 生产构建
pnpm preview           # 预览构建产物
pnpm check             # 全量检查（lint + typecheck + test + build + storybook）
pnpm lint              # ESLint
pnpm typecheck         # TypeScript 类型检查
pnpm test              # 单元测试
pnpm test:coverage     # 覆盖率报告
pnpm test:e2e          # Playwright E2E
pnpm storybook         # Storybook 开发
pnpm build-storybook   # Storybook 构建
pnpm analyze           # Bundle 分析
```

## 核心能力

### 运行时配置

`public/config.js` 可在部署后直接修改，无需重新打包：

```js
window.__APP_CONFIG__ = {
  apiBaseUrl: 'https://api.example.com',
  wsUrl: 'wss://api.example.com',
  sentryDsn: '...',
};
```

### 请求层

`src/lib/request.ts` 提供统一的 HTTP 客户端：
- 自动注入 `Authorization` token
- 401 时自动 refresh token 并重试
- 错误归一化处理
- `/api/...` 路径自动解析到运行时 `apiBaseUrl`

### 权限系统

- **角色定义**：`src/constants/roles.ts` 定义角色和权限
- **路由守卫**：`ProtectedRoute` 支持 `requireAdmin` 属性
- **组件级权限**：`PermissionGate` 控制组件显隐
- **Hooks**：`usePermission` / `useHasRole` / `usePermissions`

### 主题系统

四种内置主题（世界杯、赛博朋克、深海蓝调、经典简约），通过 CSS 变量驱动，支持自定义扩展。在 `src/stores/theme.ts` 中注册新主题。

### 国际化

基于 i18next，支持语言包按模块拆分，当前内置中英文。在 `src/locales/` 下添加语言目录即可扩展。

### 多标签页

TabBar 自动记录访问历史，关闭标签后智能跳转，状态持久化到 localStorage。

### Mock 服务

MSW 拦截浏览器请求，开发时无需后端即可调试。在 `src/mocks/handlers/` 中按模块添加 Mock。

## 添加新页面

1. 在 `src/pages/` 创建页面组件
2. 在 `src/constants/routes.ts` 添加路由路径
3. 在 `src/router/routes.ts` 注册路由（路径、标题、图标、权限）

## 生产部署

```bash
# 构建静态产物
pnpm build

# Docker 部署
docker build -t universal-presentation-platform .
docker run --rm -p 8080:80 universal-presentation-platform
```

部署后可通过挂载 `config.js` 调整环境配置：

```bash
docker run --rm -p 8080:80 \
  -v /path/to/config.js:/usr/share/nginx/html/config.js \
  universal-presentation-platform
```
