# 🎬 MCBE GPT Agent 宣传视频制作纲要

> **项目**: MCBE GPT Agent v2.0 - 现代化重构的 Minecraft Bedrock Edition AI 聊天服务器  
> **视频时长**: 1分33秒 (93秒)  
> **帧率**: 30fps  
> **总帧数**: 2,790帧  
> **分辨率**: 1920×1080 (16:9)  
> **背景音乐**: Deep in the Forest (1:33)  
> **创建日期**: 2026-02-17

---

## 📋 项目核心卖点

基于 README 分析，视频需要突出以下 7 大核心特性：

### 1. 🚀 现代化异步架构（非阻塞设计）
- **生产者-消费者 Worker 架构**: 使用 `asyncio.Queue` 实现消息队列
- **完全解耦**: WebSocket 通信与 LLM 请求分离
- **独立响应协程**: 每个连接有独立的发送协程，不阻塞主循环

### 2. 🤖 PydanticAI 框架集成
- **类型安全**: 全面使用 Pydantic 进行数据验证
- **依赖注入**: `AgentDependencies` 提供运行时依赖
- **结构化输出**: 流式响应按完整句子发送

### 3. 🔌 多 LLM 提供商支持
- **DeepSeek**: deepseek-reasoner (支持思维链)
- **OpenAI**: GPT-5 等模型
- **Anthropic**: Claude Sonnet 4.5
- **Ollama**: 本地模型支持
- **一键切换**: 游戏内实时切换模型

### 4. 🎮 Minecraft 游戏内交互能力
- **WebSocket 连接**: `/wsserver <IP>:8080`
- **游戏内命令**: `AGENT 聊天 <消息>`
- **实时响应**: 流式输出到游戏聊天框
- **命令执行**: Agent 可执行游戏命令

### 5. 🛠️ Agent 工具调用功能
- **Minecraft 命令**: `run_minecraft_command`
- **MCWiki 搜索**: 查询 Minecraft Wiki
- **动态提示词**: 根据玩家信息动态调整
- **模型预热**: 启动时自动预热，提高首次响应速度

### 6. ⚡ 流式响应特性
- **实时流式输出**: 按完整句子发送
- **非阻塞体验**: LLM 请求不影响 MC 连接
- **独立发送协程**: 响应队列独立处理

### 7. 📱 Termux 支持（Android 部署）
- **移动端部署**: 在 Android 手机上运行
- **完整功能**: 支持所有桌面端功能
- **后台运行**: 支持 tmux/nohup 守护进程

---

## 🎵 音乐结构与视频分段

```
总时长: 01:33 (2,790帧 @ 30fps)

┌─────────────────────────────────────────────────────────────┐
│ ① 00:00-00:17 (0-510帧)     🌲 引子/氛围铺垫段              │
│ ② 00:17-00:22 (510-660帧)   🔥 过渡/Build-up段              │
│ ③ 00:22-00:39 (660-1170帧)  🎵 主体第一段                   │
│ ④ 00:39-01:31 (1170-2730帧) 🌳 主体第二段/展开段            │
│ ⑤ 01:31-01:33 (2730-2790帧) 🌅 尾声/收束段                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📜 详细分镜脚本

### ① 引子/氛围铺垫段 (00:00 – 00:17 | 510帧)

**音乐特征**: 能量低到中等，声音元素逐渐铺开，氛围铺垫

**视觉主题**: 从 Minecraft 世界逐渐过渡到技术架构的神秘感

| 时间 | 帧范围 | 画面内容 | 技术实现 | 对应卖点 |
|------|--------|----------|----------|----------|
| 00:00-00:03 | 0-90 | **开场**: 黑色背景，Minecraft 方块从虚空中逐渐构建出"MCBE"字样 | `spring()`动画，方块逐个出现，带轻微弹跳效果 | 品牌认知 |
| 00:03-00:06 | 90-180 | **项目标题 reveal**: "MCBE GPT Agent"完整显示，副标题淡入"AI-Powered Minecraft Server" | `interpolate`透明度渐变 + `spring`缩放 | 项目定位 |
| 00:06-00:10 | 180-300 | **终端动画嵌入**: 6秒终端视频在此播放（"python cli.py serve"），画面位于中央，周围有发光边框 | `<Video>`组件，`trimBefore`/`trimAfter`控制 | 快速开始 |
| 00:10-00:17 | 300-510 | **架构预告**: 抽象的线条网络图逐渐显现，文字"Modern Async Architecture"逐个字符打出 | Typewriter效果 + SVG路径动画 | 架构预告 |

**Remotion组件建议**:
```tsx
// 组件: IntroSequence
// - AnimatedBlocks: 弹簧动画方块构建
// - TerminalEmbed: 嵌入终端视频 (public/video/terminal-demo.mp4)
// - NetworkPreview: SVG线条网络预览
```

**转场效果**: 在00:17处使用 `clockWipe` 转场，象征"启动/激活"

---

### ② 过渡/Build-up段 (00:17 – 00:22 | 150帧)

**音乐特征**: 能量明显上升，动态变化突然增强，"进入正题"的感觉

**视觉主题**: 技术架构的全面揭示

| 时间 | 帧范围 | 画面内容 | 技术实现 | 对应卖点 |
|------|--------|----------|----------|----------|
| 00:17-00:19 | 510-570 | **架构总览**: 完整的生产者-消费者Worker架构图以爆炸式展开，中心是消息队列，周围是Workers | `spring({damping: 15, stiffness: 80})` 展开动画 | 🚀 异步架构 |
| 00:19-00:22 | 570-660 | **核心亮点快速闪现**: "Async" → "Non-blocking" → "Scalable" 三个关键词快速切换，配合脉冲光效 | `Sequence`快速切换 + 发光效果 | 🚀 架构优势 |

**架构图示意**:
```
┌─────────────┐          ┌──────────────┐         ┌─────────────┐
│  Minecraft  │          │   Message    │         │   Agent     │
│   Client    │◀────────▶│   Broker     │◀───────▶│   Worker    │
│             │          │              │         │             │
│ WebSocket   │          │  Request Q   │         │ PydanticAI  │
│  Handler    │          │ Response Q   │         │   Stream    │
└─────────────┘          └──────────────┘         └─────────────┘
```

**Remotion组件建议**:
```tsx
// 组件: ArchitectureReveal
// - WorkerDiagram: SVG架构图，带流动线条动画
// - KeywordFlash: 关键词脉冲效果
```

**转场效果**: 在00:22处使用 `slide({direction: "from-bottom"})`，象征"深入"

---

### ③ 主体第一段 (00:22 – 00:39 | 510帧)

**音乐特征**: 能量稳定，节奏完整展开，旋律清晰

**视觉主题**: PydanticAI 框架与多 LLM 支持

| 时间 | 帧范围 | 画面内容 | 技术实现 | 对应卖点 |
|------|--------|----------|----------|----------|
| 00:22-00:27 | 660-810 | **PydanticAI集成**: PydanticAI Logo居中，代码片段环绕展示（类型安全、验证、结构化输出） | Logo `spring`入场 + 代码高亮动画 | 🤖 PydanticAI |
| 00:27-00:33 | 810-990 | **多LLM提供商展示**: 四个提供商Logo以2×2网格出现：DeepSeek 🔷、OpenAI 🟢、Anthropic 🟣、Ollama 🟠 | `stagger`延迟动画，每个Logo间隔10帧 | 🔌 多LLM支持 |
| 00:33-00:39 | 990-1170 | **配置演示**: 展示`.env`配置文件的动画，显示如何切换不同提供商，强调"一键切换"的便利性 | 代码打字机效果 + 高亮行动画 | 🔌 灵活配置 |

**代码展示片段**:
```python
# PydanticAI Agent 定义
@chat_agent.tool
async def run_minecraft_command(ctx: RunContext, command: str) -> str:
    """Agent 可以执行 MC 命令"""
    await ctx.deps.run_command(command)
    return f"已执行命令: /{command}"
```

**Remotion组件建议**:
```tsx
// 组件: FrameworkShowcase
// - PydanticAILogo: 带发光效果的Logo
// - CodeSnippet: 语法高亮代码块
// - ProviderGrid: 2×2提供商Logo网格
// - ConfigDemo: 配置文件动画展示
```

**转场效果**: 在00:39处使用 `wipe` 转场，象征"擦除/切换场景"

---

### ④ 主体第二段/展开段 (00:39 – 01:31 | 1,560帧)

**音乐特征**: 结构变化点，新层次加入，中高能量维持

**视觉主题**: Minecraft 游戏内交互与 Agent 能力展示（**最长段落，核心内容**）

| 时间 | 帧范围 | 画面内容 | 技术实现 | 对应卖点 |
|------|--------|----------|----------|----------|
| 00:39-00:50 | 1170-1500 | **Minecraft实机演示**: 游戏画面展示，玩家输入"AGENT: 帮我建一个房子"，AI开始执行 | 游戏录屏 + 聊天框高亮 | 🎮 MC交互 |
| 00:50-01:00 | 1500-1800 | **工具调用展示**: 分屏显示，左侧游戏画面，右侧显示Agent思考过程和工具调用（get_blocks, place_block等） | 分屏布局 + 思考过程打字机效果 | 🛠️ 工具调用 |
| 01:00-01:15 | 1800-2250 | **流式响应特性**: 展示AI响应实时流式输出到游戏聊天框的过程，文字逐字出现的效果 | 流式文字动画 + 进度指示器 | ⚡ 流式响应 |
| 01:15-01:25 | 2250-2550 | **Termux支持/Android部署**: 展示手机屏幕上的Termux运行界面，强调"随时随地运行AI Agent" | 手机 mockup + 屏幕录制嵌入 | 📱 Termux支持 |
| 01:25-01:31 | 2550-2730 | **功能总结**: 所有核心功能图标环绕展示，中心是项目Logo | 轨道动画 + 图标脉冲 | 综合展示 |

**游戏内命令展示**:
```
AGENT 聊天 你好，请介绍一下自己
AGENT 上下文 启用
切换模型 openai
运行命令 time set day
```

**工具调用流程展示**:
```
🤔 Agent 思考中...
🔧 调用工具: get_blocks
📍 位置: (100, 64, 200)
🔧 调用工具: place_block
✅ 放置: oak_plank at (100, 65, 200)
```

**Remotion组件建议**:
```tsx
// 组件: MinecraftShowcase
// - GameplayWindow: 游戏画面容器
// - ChatOverlay: 聊天框覆盖层
// - ToolCallPanel: 工具调用展示面板
// - SplitScreen: 分屏布局组件
// - StreamingText: 流式文字效果
// - PhoneMockup: 手机mockup框架
// - FeatureOrbit: 轨道环绕动画
```

**转场效果**: 
- 00:50处: `fade` 淡入分屏
- 01:15处: `slide({direction: "from-right"})` 滑入手机界面
- 01:25处: `flip` 翻转进入总结页面

---

### ⑤ 尾声/收束段 (01:31 – 01:33 | 60帧)

**音乐特征**: 能量快速下降，声音元素减少，收尾淡出

**视觉主题**: 项目信息与号召行动

| 时间 | 帧范围 | 画面内容 | 技术实现 | 对应卖点 |
|------|--------|----------|----------|----------|
| 01:31-01:33 | 2730-2790 | **结尾卡片**: 项目Logo + GitHub仓库链接 + "Star us on GitHub"号召，配合Minecraft风格的粒子效果 | Logo居中 + 粒子背景 + 链接打字机 | CTA |

**结尾信息**:
- 项目名称: MCBE GPT Agent v2.0
- GitHub: https://github.com/rice-awa/MCBE-AI-Agent
- 标签: #Minecraft #AI #PydanticAI #LLM

**Remotion组件建议**:
```tsx
// 组件: OutroCard
// - ProjectLogo: 带发光的项目Logo
// - GitHubLink: 可点击链接展示（视频中的文字）
// - ParticleBackground: Minecraft风格粒子效果
```

---

## 🛠️ Remotion 项目结构

```
mcbe-promo-video/
├── src/
│   ├── index.tsx                    # 入口文件
│   ├── Root.tsx                     # 根组件
│   ├── compositions/
│   │   ├── MainVideo.tsx            # 主视频组合 (93秒)
│   │   └── ShortTeaser.tsx          # 短版本 (可选)
│   ├── scenes/
│   │   ├── 01-Intro/
│   │   │   ├── IntroSequence.tsx
│   │   │   ├── AnimatedBlocks.tsx
│   │   │   └── TerminalEmbed.tsx
│   │   ├── 02-Architecture/
│   │   │   ├── ArchitectureReveal.tsx
│   │   │   ├── WorkerDiagram.tsx
│   │   │   └── KeywordFlash.tsx
│   │   ├── 03-Framework/
│   │   │   ├── FrameworkShowcase.tsx
│   │   │   ├── ProviderGrid.tsx
│   │   │   └── ConfigDemo.tsx
│   │   ├── 04-Gameplay/
│   │   │   ├── MinecraftShowcase.tsx
│   │   │   ├── SplitScreen.tsx
│   │   │   ├── ToolCallPanel.tsx
│   │   │   ├── StreamingText.tsx
│   │   │   ├── PhoneMockup.tsx
│   │   │   └── FeatureOrbit.tsx
│   │   └── 05-Outro/
│   │       └── OutroCard.tsx
│   ├── components/
│   │   ├── TypewriterText.tsx       # 打字机效果
│   │   ├── CodeHighlight.tsx        # 代码高亮
│   │   ├── ParticleBackground.tsx   # 粒子背景
│   │   ├── GlowEffect.tsx           # 发光效果
│   │   └── Logo.tsx                 # 项目Logo
│   ├── hooks/
│   │   ├── useTypewriter.ts         # 打字机hook
│   │   └── useScrollVelocity.ts     # 滚动速度检测
│   └── styles/
│       └── global.css
├── public/
│   ├── audio/
│   │   └── deep-in-the-forest.mp3   # 背景音乐
│   ├── video/
│   │   └── terminal-demo.mp4        # 终端动画 (6秒)
│   ├── images/
│   │   ├── pydanticai-logo.png
│   │   ├── deepseek-logo.png
│   │   ├── openai-logo.png
│   │   ├── anthropic-logo.png
│   │   ├── ollama-logo.png
│   │   └── minecraft-bg.jpg
│   └── fonts/
│       └── minecraft-font.woff2
├── remotion.config.ts
└── package.json
```

---

## 🎨 视觉风格指南 (Vercel / Geist Design System)

> 基于 **Vercel Design System (Geist 风格)** 的重构方案。强调**极致的黑白灰单色美学**，利用高对比度、精细的 1px 边框、几何线条和排版来构建视觉张力。
>
> 严格遵守"无蓝紫、无绿色"限制，使用**纯白光**作为主要视觉引导，辅以极少量的**琥珀橙**（象征 Minecraft 的火把/熔岩/红石能量）作为唯一交互点缀。

### 🌑 色彩方案 (Extreme Minimalist & Industrial)

这套配色完全摒弃了传统的"科技蓝/紫"，转而使用黑、白、深灰构建严谨的工程感。

```css
:root {
  /* 基底 - 极致深黑 */
  --geist-background: #000000;     /* 纯黑背景 */
  --geist-surface: #0A0A0A;        /* 组件背景 */
  --geist-accents-1: #111111;      /* 极深灰（用于次级背景） */
  --geist-accents-2: #333333;      /* 边框色 (1px Border) */
  --geist-accents-5: #888888;      /* 辅助文字/图标 */

  /* 前景 - 纯粹对比 */
  --geist-foreground: #FFFFFF;     /* 主标题/高亮内容 */

  /* 唯一强调色 - 能量/警示 (替代原本的绿/蓝) */
  /* 选用琥珀橙/熔岩色，既符合Minecraft元素，又是Vercel风格中常用的高亮色 */
  --geist-highlight: #F5A623;      /* Amber - 用于光标/运行状态/重点 */
  --geist-error: #FF0000;          /* Red - 仅用于错误演示 */

  /* 品牌色映射 (去色处理) */
  --brand-mcbe: #FFFFFF;           /* Minecraft 转为纯白几何体 */
  --brand-pydantic: #FFFFFF;       /* Logo转为单色白或灰 */
}
```

### 📐 视觉元素与材质

| 元素 | 规范 | 说明 |
|------|------|------|
| **极细边框** | `1px solid #333` | 所有的卡片、窗口、代码块必须有此边框，代表精确 |
| **网格背景** | `#333` `20px × 20px` 细线 | 透明度极低（5%-10%），创造工程蓝图感 |
| **纯色遮罩** | `linear-gradient(180deg, #fff, #888)` | 大标题使用渐变填充，`-webkit-background-clip: text` |
| **无模糊** | Sharp Edges | 去除玻璃拟态的模糊效果，强调锐利边缘 |
| **光线追踪线条** | White Glow on Gray Path | 架构图中连接线使用白色流光在灰色轨道上移动 |

### ⌨️ 字体与排版

| 用途 | 字体 | 规范 |
|------|------|------|
| **主标题** | `Inter` 或 `Geist Sans` | 紧凑、加粗、负字间距 `letter-spacing: -0.04em` |
| **代码/数字** | `Geist Mono` 或 `JetBrains Mono` | 纯单色配色 |
| **代码高亮** | Grayscale + Bold | 见下方主题 |

**代码高亮主题 (Grayscale + Bold)**:
- 关键字: **Bold White**
- 字符串: `Gray (#888)`
- 注释: `Dark Gray (#444)`
- 光标: **Solid Amber Block (`#F5A623`)** - 高频闪烁

### 🎬 动效与转场 (Snappy & Mechanical)

| 效果类型 | 实现方式 | 参数 |
|----------|----------|------|
| **贝塞尔曲线** | Ease-InOut-Cubic | 快、干脆、机械感 `cubic-bezier(0.65, 0, 0.35, 1)` |
| **蒙版揭示** | Mask Reveal | 矩形蒙版从下向上滑出 + 透明度变化 |
| **边框高亮** | Border Flash | 边框瞬间变为白色 → 慢慢褪回灰色（无光晕） |
| **光标闪烁** | Amber Block | 纯橙色矩形块，高频闪烁模拟终端 |

---

### 🔄 各段落场景实现规范

#### ① 引子/氛围铺垫段

- **背景**: `#000000` 纯黑 + 极淡网格 `#333` (5% opacity)
- **方块构建**: Minecraft 方块转为白色几何轮廓，无纹理
- **标题**: 纯白渐变文字，负字间距

#### ② 过渡/Build-up段 (架构展示)

- **架构图**: 节点为黑底白边 (`1px solid #333`) 矩形卡片
- **连接线**: 白色光点沿灰色路径 (`#333`) 快速移动
- **强调效果**: 消息到达时边框瞬间变白 → 淡回灰色

#### ③ 主体第一段 (PydanticAI 代码)

- **终端窗口**: `border: 1px solid #444` 黑底白字
- **代码**: 纯黑白灰，光标为橙色闪烁块
- **LLM 图标**: 全部处理为纯白色 SVG 轮廓

#### ④ Minecraft 游戏交互

- **游戏画面**: 背景，上覆半透明黑蒙版 (`#000000` opacity 0.8)
- **聊天框**: Vercel 风格黑底白边浮窗，屏幕底部中央
- **文字流**: 纯白打字机效果，关键信息加粗，无彩色高亮

#### ⑤ 尾声/收束段

- **结尾卡片**: 极简黑底 + 1px 白边
- **粒子效果**: 白色小方块，无模糊，机械感运动

---

## 📦 依赖安装清单

```bash
# 初始化Remotion项目
npx create-video@latest mcbe-promo-video

# 安装转场效果
npx remotion add @remotion/transitions

# 安装媒体支持（视频嵌入）
npx remotion add @remotion/media

# 安装光效覆盖层（可选）
npx remotion add @remotion/light-leaks

# 安装动画工具
npm install @remotion/animation-utils
```

---

## ⏱️ 时间码速查表

| 段落 | 音乐时间 | 帧范围 | 主要内容 | 核心卖点 |
|------|----------|--------|----------|----------|
| ① Intro | 00:00-00:17 | 0-510 | 标题 + 终端演示 | 品牌认知 |
| ② Build-up | 00:17-00:22 | 510-660 | 架构揭示 | 🚀 异步架构 |
| ③ Framework | 00:22-00:39 | 660-1170 | PydanticAI + LLM | 🤖🔌 |
| ④ Gameplay | 00:39-01:31 | 1170-2730 | MC演示 + 工具 + Termux | 🎮🛠️⚡📱 |
| ⑤ Outro | 01:31-01:33 | 2730-2790 | 结尾卡片 | CTA |

---

## 💡 制作建议

1. **Premount所有Sequence**: 每个 `<Sequence>` 都要设置 `premountFor` 确保流畅
2. **视频压缩**: 终端视频建议压缩到H.264编码，减小体积
3. **音频同步**: 使用 `<Audio>` 组件嵌入背景音乐，设置 `volume={0.6}` 避免盖过解说
4. **预览优化**: 使用 `npx remotion preview` 实时预览，调整关键帧
5. **渲染**: 最终使用 `npx remotion render` 输出MP4

---

## 🔗 项目资源

- **GitHub仓库**: https://github.com/rice-awa/MCBE-AI-Agent
- **原项目**: https://github.com/rice-awa/MCBE_WebSocket_gpt
- **PydanticAI**: https://github.com/pydantic/pydantic-ai
- **Termux**: https://github.com/termux/termux-app

---

## ✅ 制作检查清单

### 素材准备
- [x] 终端演示视频 (6秒, H.264编码)
- [x] 背景音乐《Deep in the Forest》(MP3格式)
- [ ] PydanticAI Logo (PNG/SVG)
- [ ] DeepSeek Logo (PNG/SVG)
- [ ] OpenAI Logo (PNG/SVG)
- [ ] Anthropic Logo (PNG/SVG)
- [ ] Ollama Logo (PNG/SVG)
- [ ] Minecraft 游戏录屏素材
- [ ] Termux 界面录屏素材

### 技术实现
- [ ] Remotion项目初始化
- [ ] 所有Scene组件开发
- [ ] 转场效果实现
- [ ] 音频同步
- [ ] 预览测试
- [ ] 最终渲染

### 优化调整
- [ ] 动画节奏与音乐对齐
- [ ] 文字可读性检查
- [ ] 色彩对比度检查
- [ ] 移动端预览测试

---

**版本**: 1.0  
**创建日期**: 2026-02-17  
**最后更新**: 2026-02-17
