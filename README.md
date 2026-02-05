# 儿童识字小报生成器

AI 驱动的教育内容创作工具，输入主题和标题即可自动生成精美的儿童识字小报。

## 功能特点

- 🎨 **一键生成**：输入主题和标题，自动生成识字小报
- 📚 **词汇系统**：内置 5-9 岁儿童常用场景词汇库（超市、医院、公园、动物园、学校、厨房）
- 🖼️ **精美画风**：儿童绘本风格，适合教育场景
- 💾 **方便保存**：支持下载生成的识字小报图片
- 🔄 **可重新生成**：不满意可随时重新生成

## 项目结构

```
shizixiaobao/
├── index.html                    # GitHub Pages 入口（推荐）
├── index-standalone.html       # 独立可用的 HTML 文件（双击即用）
├── package.json                  # 项目配置和依赖
├── vite.config.js               # Vite 构建配置
├── tailwind.config.js           # Tailwind CSS 配置
├── postcss.config.js            # PostCSS 配置
├── .gitignore                  # Git 忽略文件
├── README.md                   # 项目说明文档
│
├── ai-docs/                    # API 文档
│   ├── prompt.md              # 提示词模板
│   └── api-nano-bana-pro.md  # Nano Banana Pro API 文档
│
└── src/                         # 源代码目录
    ├── main.jsx               # 应用入口
    ├── App.jsx                # 根组件
    ├── main.css               # 全局样式
    │
    ├── api/                   # API 客户端
    │   └── imageClient.js     # Nano Banana Pro API
    │
    ├── components/             # UI 组件
    │   ├── Header.jsx
    │   ├── ConfigPanel.jsx
    │   ├── InputForm.jsx
    │   ├── LoadingSpinner.jsx
    │   ├── ResultDisplay.jsx
    │   ├── VocabularyList.jsx
    │   └── ErrorMessage.jsx
    │
    ├── hooks/                 # React Hooks
    │   ├── useApiKey.js
    │   ├── useImageGeneration.js
    │   └── usePolling.js
    │
    ├── store/                 # 状态管理
    │   ├── appStore.js         # Zustand 全局状态
    │   └── constants.js        # 常量定义
    │
    └── utils/                 # 工具函数
        ├── promptBuilder.js    # 提示词构建
        └── wordDatabase.js     # 词汇数据库
```

## 技术栈

- **框架**: React 18 + Vite
- **状态管理**: Zustand
- **样式**: Tailwind CSS
- **HTTP 客户端**: Axios
- **图片生成 API**: Nano Banana Pro

## 使用方法

### 方式一：使用独立 HTML 文件（推荐，无需安装）

直接双击 `index-standalone.html` 文件即可使用，无需任何依赖。

### 方式二：使用源代码版本（开发模式）

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```
   访问 http://localhost:3000

3. 构建生产版本：
   ```bash
   npm run build
   npm run preview
   ```

## 支持的主题场景

| 主题 | 词汇数量 | 类别 |
|------|----------|------|
| 超市 | 16 | 核心角色、常见物品、环境装饰 |
| 医院 | 16 | 核心角色、常见物品、环境装饰 |
| 公园 | 16 | 核心角色、常见物品、环境装饰 |
| 动物园 | 16 | 核心角色、常见物品、环境装饰 |
| 学校 | 16 | 核心角色、常见物品、环境装饰 |
| 厨房 | 16 | 核心角色、常见物品、环境装饰 |

## 配置说明

### API Key 配置

使用前需要先获取 **Nano Banana Pro API Key**：

1. 访问 [https://kie.ai/api-key](https://kie.ai/api-key) 获取 API Key
2. 在应用中配置 API Key
3. API Key 仅存储在您的浏览器本地，不会上传到任何服务器

### 词汇扩展

如需添加新的主题场景，可编辑 `src/utils/wordDatabase.js` 文件，按照现有格式添加词汇数据。

## 部署到 GitHub Pages

### 最简单的部署方式（推荐）

1. **推送代码到 GitHub**：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/shizixiaobao.git
   git push -u origin main
   ```

2. **在 GitHub 仓库设置中启用 GitHub Pages**：
   - 进入仓库 → Settings → Pages
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main`
   - 保存后等待几分钟部署完成

3. **访问你的网站**：
   ```
   https://你的用户名.github.io/shizixiaobao/
   ```

### 说明

- `index.html` 是独立的完整 HTML 文件，无需任何构建
- 包含所有必要的 CSS 和 JavaScript
- 直接双击即可使用，也可部署到任何静态网站托管

### 开发说明

### 添加新主题

在 `src/utils/wordDatabase.js` 中按以下格式添加：

```javascript
新主题: {
  vocabulary: [
    {
      category: "核心角色与设施",
      words: [
        { pinyin: "pīn yīn", chinese: "拼音" },
        // ... 更多词汇
      ]
    },
    // ... 更多类别
  ]
}
```

### 自定义样式

- Tailwind 配置：`tailwind.config.js`
- 全局样式：`src/main.css`
- 组件样式：直接使用 Tailwind 类名

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
