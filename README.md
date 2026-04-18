# 静墨陪伴 · 情感支持类网站前端 Demo

一个为“情感支持体验”设计的桌面端前端项目示例。

项目重点不是普通客服式聊天，而是：

- 用户先登录
- 进入左右分栏聊天页
- 右侧以文本对话为主
- 左侧固定展示“当前国画结果”
- 国画由后端低频触发，且可能比文本更晚返回
- 前端只对接统一聊天 API 层，不直接面向图像工作流系统

本项目已内置可运行的 mock 数据与 mock 服务，因此拿到代码后可直接本地演示整条主链路。

---

## 1. 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- Framer Motion
- lucide-react

选择原则：

- 开发效率高，适合快速搭建 demo
- 状态管理足够轻量
- 组件化清晰，便于后续迭代
- 动画能力足够，但不会把项目做得过重

---

## 2. 项目特性

### 已实现页面

- 登录页
- 聊天页（桌面端重点）
- 404 页面

### 已实现核心体验

- 登录状态管理与路由守卫
- 左侧国画区 / 右侧聊天区分栏布局
- 文本先返回、图片稍后返回的异步体验
- 左侧国画展示区四种状态：
  - 默认状态
  - 生成中状态
  - 生成成功状态
  - 生成失败状态
- 国画大图放大预览
- 自动滚动到底部
- 多行输入、Enter 发送、Shift + Enter 换行
- 重复提交保护
- mock 服务与真实接口替换入口

---

## 3. 安装步骤

确保本地环境：

- Node.js 18+
- npm 9+

执行：

```bash
npm install
```

---

## 4. 启动方法

### 开发环境

```bash
npm run dev
```

默认地址：

```bash
http://localhost:5173
```

### 构建生产包

```bash
npm run build
```

### 本地预览构建结果

```bash
npm run preview
```

---

## 5. 演示账号

当前登录页默认已经填入演示账号：

- 账号：`demo@jingmo.app`
- 密码：`123456`

这些信息定义在：

- `src/app/constants.ts`
- `src/services/mock/mockAuth.ts`

---

## 6. 目录结构

```text
emotion-support-frontend/
├─ public/
│  └─ logo-mark.svg
├─ src/
│  ├─ app/
│  │  ├─ App.tsx
│  │  ├─ ProtectedRoute.tsx
│  │  └─ constants.ts
│  ├─ components/
│  │  ├─ auth/
│  │  │  └─ LoginForm.tsx
│  │  ├─ chat/
│  │  │  ├─ ChatHeader.tsx
│  │  │  ├─ ChatMessageList.tsx
│  │  │  ├─ Composer.tsx
│  │  │  ├─ ImagePanel.tsx
│  │  │  ├─ ImagePreviewModal.tsx
│  │  │  ├─ MessageBubble.tsx
│  │  │  ├─ MusicPlaceholder.tsx
│  │  │  └─ UserMenu.tsx
│  │  ├─ common/
│  │  │  └─ Logo.tsx
│  │  └─ ui/
│  │     ├─ Button.tsx
│  │     ├─ Input.tsx
│  │     └─ Textarea.tsx
│  ├─ hooks/
│  │  └─ useAutoScroll.ts
│  ├─ pages/
│  │  ├─ ChatPage.tsx
│  │  ├─ LoginPage.tsx
│  │  └─ NotFoundPage.tsx
│  ├─ services/
│  │  ├─ api/
│  │  │  ├─ authApi.ts
│  │  │  └─ chatApi.ts
│  │  └─ mock/
│  │     ├─ mockAuth.ts
│  │     ├─ mockChat.ts
│  │     └─ mockPaintings.ts
│  ├─ stores/
│  │  ├─ authStore.ts
│  │  └─ chatStore.ts
│  ├─ types/
│  │  ├─ auth.ts
│  │  └─ chat.ts
│  ├─ utils/
│  │  ├─ cn.ts
│  │  └─ time.ts
│  ├─ index.css
│  ├─ main.tsx
│  └─ vite-env.d.ts
├─ .env.example
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.ts
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
├─ vite.config.ts
├─ README.md
└─ BUILD_REPORT.md
```

---

## 7. 页面说明

### 登录页

包含：

- 网站名称 / Logo
- 一句简短项目说明
- 账号输入框
- 密码输入框
- 登录按钮
- 注册入口占位
- 忘记密码占位

视觉方向：

- 温和
- 安静
- 留白充足
- 避免企业客服后台感

### 聊天页

布局：

- 左侧约 42%：国画展示区
- 右侧约 58%：聊天交互区

#### 左侧国画区

固定显示当前阶段国画，而不是把所有图片塞进消息流。

实现的状态包括：

1. `idle`：默认占位
2. `generating`：显示生成中状态
3. `success`：显示当前国画大图
4. `error`：显示轻提示与回退说明

#### 右侧聊天区

包含：

- 顶部栏（Logo / 当前用户 / 退出登录 / 音乐位占位）
- 中部消息流
- 底部输入区

---

## 8. mock 接口说明

### 8.1 登录 mock

位置：

- `src/services/mock/mockAuth.ts`

行为：

- 校验账号密码
- 返回演示 token 与 user 信息

### 8.2 聊天 mock

位置：

- `src/services/mock/mockChat.ts`

当前 mock 行为：

- 每次发送消息，都会返回文本回复
- 部分轮次会额外返回一个 `imageTask`
- 国画任务不是即时成功，而是通过轮询模拟稍后完成
- 部分任务会模拟失败，用于演示失败态

这套 mock 的意义是让前端完整模拟真实链路：

1. 用户消息先进入右侧消息流
2. 右侧显示文本加载态
3. 文本先返回
4. 若后端决定出图，则左侧进入生成中状态
5. 经过延迟轮询后，左侧更新出图或失败

---

## 9. 如何替换 mock 为真实后端

### 第一步：配置环境变量

复制 `.env.example` 为 `.env`：

```bash
cp .env.example .env
```

修改：

```env
VITE_API_BASE_URL=http://your-api-host
VITE_USE_MOCK=false
```

### 第二步：替换接口地址

当前 API 抽象层位于：

- `src/services/api/authApi.ts`
- `src/services/api/chatApi.ts`

你需要将这些接口与真实后端字段对齐。

### 第三步：对齐返回结构

当前前端假设：

#### 登录接口

```ts
interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    account: string;
    avatar: string;
  };
}
```

#### 聊天发送接口

```ts
interface ChatSendResponse {
  assistantMessage: {
    id: string;
    role: 'assistant';
    content: string;
    createdAt: string;
    status?: 'sent' | 'loading' | 'error';
  };
  imageTask?: {
    taskId: string;
    status: 'queued';
    promptHint: string;
  };
}
```

#### 图片任务查询接口

```ts
interface ImageTaskResponse {
  taskId: string;
  status: 'processing' | 'success' | 'failed';
  image?: {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    promptHint: string;
  };
  errorMessage?: string;
}
```

### 推荐后端职责

后端负责：

- 决定是否出图
- 决定图片任务的状态
- 返回文本结果
- 提供图片任务查询结果

前端负责：

- 管理消息流与界面状态
- 在文本先返回时及时更新右侧 UI
- 在图片稍后返回时更新左侧视觉区
- 处理失败态与过渡动画

---

## 10. 常见问题

### Q1：为什么左侧图片不放进消息流？

因为该产品的视觉设定是“左侧固定主视觉区”。

国画不是普通聊天附件，它承担的是情绪陪伴、沉浸展示与阶段性视觉反馈作用，因此独立于消息流更符合需求。

### Q2：为什么前端要轮询图片任务？

因为需求明确指出：

- 文本和图片返回可能不同步
- 文本可能先返回
- 图片可能稍后才返回

所以前端必须支持异步任务状态更新。

### Q3：为什么没有直接接入 ComfyUI？

因为需求要求：

- 前端只对接统一聊天入口
- 不直接对接图像工作流系统

真实环境下，ComfyUI 或其它图像服务应被收敛在后端统一 API 后面。

### Q4：为什么项目里没有真实音乐播放器？

当前需求明确表示音乐可先做轻量占位或预留接口，因此在顶部栏保留了音乐控件位置，但不绑定复杂播放逻辑。

### Q5：为什么使用本地 SVG 国画占位？

为了保证 demo 稳定运行、不依赖外部图片链接、避免远程资源失效，同时维持国画/东方意境的展示方向。

---

## 11. 后续建议

你可以在这套前端基础上继续扩展：

- 接真实登录鉴权
- 接真实聊天后端
- 接图片任务轮询或 WebSocket 推送
- 接背景音乐 / 音频控制
- 增加会话历史管理
- 增加移动端自适应布局

更多设计说明见：

- `BUILD_REPORT.md`

