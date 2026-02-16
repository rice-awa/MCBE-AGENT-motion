import { useVideoConfig, interpolate, useCurrentFrame, Easing } from "remotion";

// 命令内容
const COMMAND = "python cli.py serve";

// 日志内容
const LOG_LINES = [
  "2026-02-16 19:27:14         [info] command_registry_loaded        alias_count=18 command_count=10",
  "2026-02-16T11:27:16.602407Z [info] tokens_loaded [services.auth.jwt_handler] count=26",
  "2026-02-16T11:27:16.606375Z [info] application_starting [__main__] default_provider=deepseek dev_mode=True host=0.0.0.0 port=8080 version=2.2.0 worker_count=2",
  "2026-02-16T11:27:16.607468Z [info] llm_warmup_starting [services.agent.providers] default_provider=deepseek",
  "2026-02-16T11:27:16.614014Z [info] creating_deepseek_model [services.agent.providers] model=deepseek-chat",
  "2026-02-16T11:27:25.668803Z [info] llm_warmup_completed [services.agent.providers] model=deepseek-chat provider=deepseek",
  "2026-02-16T11:27:26.487341Z [info] mcp_server_created [services.agent.mcp] args=['-y', '@modelcontextprotocol/server-filesystem', 'E:/Python_JavaScript/mcbe_ai_agent/data'] command=npx mode=stdio server=filesystem",
  "2026-02-16T11:27:26.488155Z [info] mcp_toolsets_loaded [services.agent.mcp] count=1 servers=['filesystem']",
  "2026-02-16T11:27:34.538808Z [info] chat_agent_initialized [services.agent.core] mcp_toolsets_count=1",
  "2026-02-16T11:27:34.539403Z [info] agent_manager_initialized [__main__] mcp_toolsets_count=1",
  "2026-02-16T11:27:42.468373Z [info] worker_started [services.agent.worker] worker_id=0",
  "2026-02-16T11:27:50.888497Z [info] worker_started [services.agent.worker] worker_id=1",
  "2026-02-16T11:27:50.892687Z [info] server listening on 0.0.0.0:8080 [websockets.server]",
  "2026-02-16T11:27:50.893338Z [info] websocket_server_started [services.websocket.server] dev_mode=False host=0.0.0.0 port=8080",
  "2026-02-16T11:27:50.894125Z [info] application_started [__main__]",
  "(.venv) PS E:\\Python_JavaScript\\mcbe_ai_agent> cat",
  "",
  "cmdlet Get-Content at command pipeline position 1",
  "Supply values for the following parameters:",
  "Path[0]:",
  "Get-Content: Cannot bind argument to parameter 'Path' because it is an empty array.",
  "(.venv) PS E:\\Python_JavaScript\\mcbe_ai_agent> cat .\\.env",
  "# MCBE AI Agent 配置",
  "",
  "# 服务器配置",
  "HOST=0.0.0.0",
  "PORT=8080",
  "",
  "# 认证配置",
  "SECRET_KEY=change-me-in-production",
  "WEBSOCKET_PASSWORD=123456",
  "",
  "# DeepSeek 配置",
  "DEEPSEEK_API_KEY=sk-1d7e38dc6c0c4c0faa51e8388c48d332",
  "",
  "# OpenAI 配置 (可选)",
  "# OPENAI_API_KEY=your-api-key-here",
  "",
  "# Anthropic 配置 (可选)",
  "# ANTHROPIC_API_KEY=your-api-key-here",
  "",
  "# 默认 LLM 提供商",
  "DEFAULT_PROVIDER=deepseek",
  "",
  "# Worker 配置",
  "LLM_WORKER_COUNT=2",
  "QUEUE_MAX_SIZE=100",
  "",
  "# 流式输出配置",
  "STREAM_SENTENCE_MODE=true  # true=开启流式并按完整句子输出，false=关闭流式并在完成后按句子分批输出",
  "",
  "# LLM 预热配置",
  "# LLM_WARMUP_ENABLED=true  # 是否在启动时预热 LLM 模型（默认为 true）",
  "",
  "# 日志配置",
  "LOG_LEVEL=INFO",
  "ENABLE_FILE_LOGGING=true",
  "",
  "# WebSocket 消息去重配置",
  "DEDUP_EXTERNAL_MESSAGES=true  # 是否排除sender为\"外部\"且事件为PlayerMessage的重复消息",
  "",
  "# 是否启用 WebSocket 原始日志",
  "ENABLE_WS_RAW_LOG=false",
  "",
  "# 是否启用 LLM 原始日志",
  "ENABLE_LLM_RAW_LOG=false",
  "",
  "# 开发模式 - 跳过身份验证，仅用于本地开发调试",
  "DEV_MODE=true",
  "",
  "# MCP 服务器配置",
  "MCP_ENABLED=false  # 是否启用 MCP 服务器集成",
  "2026-02-16 19:27:14         [info] command_registry_loaded        alias_count=18 command_count=10",
  "2026-02-16T11:27:16.602407Z [info] tokens_loaded [services.auth.jwt_handler] count=26",
  "2026-02-16T11:27:16.606375Z [info] application_starting [__main__] default_provider=deepseek dev_mode=True host=0.0.0.0 port=8080 version=2.2.0 worker_count=2",
  "2026-02-16T11:27:16.607468Z [info] llm_warmup_starting [services.agent.providers] default_provider=deepseek",
  "2026-02-16T11:27:16.614014Z [info] creating_deepseek_model [services.agent.providers] model=deepseek-chat",
  "2026-02-16T11:27:25.668803Z [info] llm_warmup_completed [services.agent.providers] model=deepseek-chat provider=deepseek",
  "2026-02-16T11:27:26.487341Z [info] mcp_server_created [services.agent.mcp] args=['-y', '@modelcontextprotocol/server-filesystem', 'E:/Python_JavaScript/mcbe_ai_agent/data'] command=npx mode=stdio server=filesystem",
  "2026-02-16T11:27:26.488155Z [info] mcp_toolsets_loaded [services.agent.mcp] count=1 servers=['filesystem']",
  "2026-02-16T11:27:34.538808Z [info] chat_agent_initialized [services.agent.core] mcp_toolsets_count=1",
  "2026-02-16T11:27:34.539403Z [info] agent_manager_initialized [__main__] mcp_toolsets_count=1",
  "2026-02-16T11:27:42.468373Z [info] worker_started [services.agent.worker] worker_id=0",
  "2026-02-16T11:27:50.888497Z [info] worker_started [services.agent.worker] worker_id=1",
  "2026-02-16T11:27:50.892687Z [info] server listening on 0.0.0.0:8080 [websockets.server]",
  "2026-02-16T11:27:50.893338Z [info] websocket_server_started [services.websocket.server] dev_mode=False host=0.0.0.0 port=8080",
  "2026-02-16T11:27:50.894125Z [info] application_started [__main__]",
  "(.venv) PS E:\\Python_JavaScript\\mcbe_ai_agent> cat",
  "",
  "cmdlet Get-Content at command pipeline position 1",
  "Supply values for the following parameters:",
  "Path[0]:",
  "Get-Content: Cannot bind argument to parameter 'Path' because it is an empty array.",
  "(.venv) PS E:\\Python_JavaScript\\mcbe_ai_agent> cat .\\.env",
  "# MCBE AI Agent 配置",
  "",
  "# 服务器配置",
  "HOST=0.0.0.0",
  "PORT=8080",
  "",
  "# 认证配置",
  "SECRET_KEY=change-me-in-production",
  "WEBSOCKET_PASSWORD=123456",
  "",
  "# DeepSeek 配置",
  "DEEPSEEK_API_KEY=sk-xxxxxxxxx",
  "",
  "# OpenAI 配置 (可选)",
  "# OPENAI_API_KEY=your-api-key-here",
  "",
  "# Anthropic 配置 (可选)",
  "# ANTHROPIC_API_KEY=your-api-key-here",
  "",
  "# 默认 LLM 提供商",
  "DEFAULT_PROVIDER=deepseek",
  "",
  "# Worker 配置",
  "LLM_WORKER_COUNT=2",
  "QUEUE_MAX_SIZE=100",
  "",
  "# 流式输出配置",
  "STREAM_SENTENCE_MODE=true  # true=开启流式并按完整句子输出，false=关闭流式并在完成后按句子分批输出",
  "",
  "# LLM 预热配置",
  "# LLM_WARMUP_ENABLED=true  # 是否在启动时预热 LLM 模型（默认为 true）",
  "",
  "# 日志配置",
  "LOG_LEVEL=INFO",
  "ENABLE_FILE_LOGGING=true",
  "",
  "# WebSocket 消息去重配置",
  "DEDUP_EXTERNAL_MESSAGES=true  # 是否排除sender为\"外部\"且事件为PlayerMessage的重复消息",
  "",
  "# 是否启用 WebSocket 原始日志",
  "ENABLE_WS_RAW_LOG=false",
  "",
  "# 是否启用 LLM 原始日志",
  "ENABLE_LLM_RAW_LOG=false",
  "",
  "# 开发模式 - 跳过身份验证，仅用于本地开发调试",
  "DEV_MODE=true",
  "",
  "# MCP 服务器配置",
  "MCP_ENABLED=false  # 是否启用 MCP 服务器集成",
];

// 颜色定义
const COLORS = {
  timestamp: "#6b7280",
  info: "#16c60c",
  warning: "#eab308",
  eventName: "#111827",
  modulePath: "#2563eb",
  key: "#2563eb",
  value: "#a855f7",
  text: "#1f2937",
};

// 字体设置 - 使用更好看的等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

type LogSegment = {
  text: string;
  color: string;
};

function parseLogLine(line: string): LogSegment[] {
  const segments: LogSegment[] = [];

  const timestampMatch = line.match(/^(\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+Z)?)/);
  if (!timestampMatch) {
    segments.push({ text: line, color: COLORS.text });
    return segments;
  }

  let remaining = line;
  
  segments.push({ text: timestampMatch[1], color: COLORS.timestamp });
  remaining = remaining.slice(timestampMatch[1].length);

  const levelMatch = remaining.match(/^\s*\[(info|warning|error|debug)\s*\]/);
  if (levelMatch) {
    segments.push({ text: " ", color: COLORS.text });
    segments.push({ text: "[", color: levelMatch[1] === "warning" ? COLORS.warning : COLORS.info });
    segments.push({ text: levelMatch[1].trim(), color: levelMatch[1] === "warning" ? COLORS.warning : COLORS.info });
    const spaces = levelMatch[0].length - levelMatch[1].length - 2;
    if (spaces > 0) {
      segments.push({ text: " ".repeat(spaces), color: levelMatch[1] === "warning" ? COLORS.warning : COLORS.info });
    }
    segments.push({ text: "]", color: levelMatch[1] === "warning" ? COLORS.warning : COLORS.info });
    remaining = remaining.slice(levelMatch[0].length);
  }

  const eventMatch = remaining.match(/^\s+([a-z_]+)/);
  if (eventMatch) {
    segments.push({ text: " ", color: COLORS.text });
    segments.push({ text: eventMatch[1], color: COLORS.eventName });
    remaining = remaining.slice(eventMatch[0].length);
  }

  const processModulePaths = (text: string): { segments: LogSegment[]; remaining: string } => {
    const segs: LogSegment[] = [];
    let rem = text;

    while (rem.length > 0) {
      const moduleMatch = rem.match(/^\s*\[([a-zA-Z0-9_.]+)\]/);
      if (moduleMatch) {
        segs.push({ text: " ", color: COLORS.text });
        segs.push({ text: "[", color: COLORS.modulePath });
        segs.push({ text: moduleMatch[1], color: COLORS.modulePath });
        segs.push({ text: "]", color: COLORS.modulePath });
        rem = rem.slice(moduleMatch[0].length);
      } else {
        break;
      }
    }

    return { segments: segs, remaining: rem };
  };

  const moduleResult = processModulePaths(remaining);
  segments.push(...moduleResult.segments);
  remaining = moduleResult.remaining;

  const processKeyValuePairs = (text: string): LogSegment[] => {
    const segs: LogSegment[] = [];
    const keyValueRegex = /([a-z_]+)=(('[^']*'|\[.*?\]|\S+))/g;
    let lastIndex = 0;
    let match;

    while ((match = keyValueRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        const between = text.slice(lastIndex, match.index);
        segs.push({ text: between, color: COLORS.text });
      }

      const key = match[1];
      const value = match[2];

      segs.push({ text: key, color: COLORS.key });
      segs.push({ text: "=", color: COLORS.text });
      segs.push({ text: value, color: COLORS.value });

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      segs.push({ text: text.slice(lastIndex), color: COLORS.text });
    }

    return segs;
  };

  segments.push(...processKeyValuePairs(remaining));

  return segments;
}

// 光标组件
const Cursor = ({ visible, opacity }: { visible: boolean; opacity: number }) => {
  if (!visible) return null;

  return (
    <span
      style={{
        display: "inline-block",
        width: "9px",
        height: "17px",
        backgroundColor: "#000000",
        marginLeft: "1px",
        opacity: opacity,
        borderRadius: "1px",
      }}
    />
  );
};

// 终端窗口组件
const TerminalWindow = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // ========== 时间常量 ==========
  const entranceDuration = Math.round(0.8 * fps);
  const entranceEnd = entranceDuration;
  
  const typingStart = entranceEnd + Math.round(0.3 * fps);
  const typingSpeed = Math.round(fps / 10); // 10字符/秒
  const typingEnd = typingStart + COMMAND.length * typingSpeed;
  
  const pauseAfterTyping = Math.round(0.5 * fps);
  const outputStart = typingEnd + pauseAfterTyping;
  
  const outputLineInterval = Math.round(0.1 * fps);// 终端每行输出时间
  
  const rotateDuration = Math.round(8 * fps);

  // ========== 入场动画 - 摄像机推镜效果 ==========
  // 使用 easeInOutCubic 曲线，入场时间延长 1.5 倍
  const entranceProgress = interpolate(
    frame,
    [0, 1.5 * entranceEnd],
    [0, 1],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Y 轴位移 - 终端从屏幕底部外进入
  const translateY = interpolate(
    entranceProgress,
    [0, 1],
    [height + 100, 120],
    { extrapolateRight: "clamp" }
  );

  // ========== 摄像机缩放动画 - 推镜效果 ==========
  // 初始时终端较小（摄像机远），然后放大（摄像机推近）
  const cameraScale = interpolate(
    entranceProgress,
    [0, 0.6, 1],
    [0.6, 1.03, 1],
    { 
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic)
    }
  );

  // 持续的微放大动画
  const scaleBreath = interpolate(
    frame,
    [entranceEnd, entranceEnd + rotateDuration],
    [1, 1.02],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  const scale = cameraScale * scaleBreath;

  // ========== 3D透视旋转 - 使用 easeInOutQuad 曲线 ==========
  const terminalRotateX = 2;
  
  // 旋转进度使用平滑曲线
  const rotateProgress = interpolate(
    frame,
    [entranceEnd, entranceEnd + rotateDuration],
    [0, 1],
    { 
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
      easing: Easing.inOut(Easing.quad)
    }
  );
  
  const terminalRotateY = interpolate(
    rotateProgress,
    [0, 1],
    [10, -10]
  );

  // ========== 打字机效果 ==========
  const charsToShow = Math.max(
    0,
    Math.min(COMMAND.length, Math.floor((frame - typingStart) / typingSpeed))
  );
  const typedCommand = COMMAND.slice(0, charsToShow);
  const isTyping = frame >= typingStart && frame < typingEnd;
  const isPaused = frame >= typingEnd && frame < outputStart;

  // 光标闪烁 - 使用正弦波实现平滑闪烁
  const cursorBlink = Math.sin(frame * Math.PI / (fps / 2)) * 0.5 + 0.5;
  const cursorVisible = isTyping || isPaused;
  const cursorOpacity = isTyping ? 1 : (isPaused ? cursorBlink : 0);

  // ========== 样式常量 ==========
  const terminalWidth = 1200;
  const terminalPadding = 32;
  const lineHeight = 1.5;
  const fontSize = 18;
  const linePxHeight = fontSize * lineHeight;
  const maxVisibleLines = 24; // 最多显示25行日志
  const contentHeight = maxVisibleLines * linePxHeight + 40; // 内容区域高度

  // ========== 日志输出 ==========
  const visibleLogLines = LOG_LINES.map((logLine, index) => {
    const lineStart = outputStart + index * outputLineInterval;
    const lineVisible = frame >= lineStart;
    
    // 日志行淡入动画
    const lineOpacity = lineVisible ? 
      interpolate(
        frame - lineStart,
        [0, 3],
        [0, 1],
        { extrapolateRight: "clamp" }
      ) : 0;
    
    return {
      parsed: parseLogLine(logLine),
      opacity: lineOpacity,
    };
  });

  // ========== 计算可见日志行数和滚动偏移 ==========
  const commandLineCount = 1; // 命令行占1行
  const visibleLogCount = visibleLogLines.filter(l => l.opacity > 0).length;
  const totalVisibleLines = commandLineCount + visibleLogCount;
  
  // 当行数超过最大显示行数时，计算滚动偏移
  const needsScroll = totalVisibleLines > maxVisibleLines;
  const scrollOffset = needsScroll 
    ? (totalVisibleLines - maxVisibleLines) * linePxHeight 
    : 0;

  return (
    <div
      style={{
        width,
        height,
        background: "linear-gradient(180deg, #f5f6f8 0%, #e8eaed 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        overflow: "hidden",
        perspective: "1500px",
      }}
    >
      {/* 终端窗口 */}
      <div
        style={{
          position: "relative",
          marginTop: `${translateY}px`,
          transform: `
            perspective(1500px)
            rotateX(${terminalRotateX}deg) 
            rotateY(${terminalRotateY}deg) 
            scale(${scale})
          `,
          transformStyle: "preserve-3d",
          transformOrigin: "50% 50%",
        }}
      >
        {/* 终端窗口主体 */}
        <div
          style={{
            width: terminalWidth,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: "12px",
            boxShadow: `
              0 30px 80px rgba(0, 0, 0, 0.12),
              0 12px 35px rgba(0, 0, 0, 0.08),
              0 0 0 1px rgba(0, 0, 0, 0.04),
              inset 0 1px 0 rgba(255, 255, 255, 0.8)
            `,
            overflow: "hidden",
          }}
        >
          {/* 标题栏 */}
          <div
            style={{
              height: "46px",
              background: "linear-gradient(180deg, rgba(250, 250, 251, 0.98) 0%, rgba(245, 245, 247, 0.98) 100%)",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: "8px",
              borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
            }}
          >
            {/* macOS 三色按钮 */}
            <div
              style={{
                display: "flex",
                gap: "8px",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a5a 100%)",
                  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                }}
              />
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ffd93d 0%, #f5c400 100%)",
                  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                }}
              />
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #6bcb77 0%, #5ab868 100%)",
                  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                }}
              />
            </div>
            {/* 窗口标题 */}
            <div
              style={{
                flex: 1,
                textAlign: "center",
                fontSize: "13px",
                color: "#8e8e93",
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontWeight: 500,
                letterSpacing: "0.2px",
              }}
            >
              Terminal — python
            </div>
          </div>

          {/* 终端内容 */}
          <div
            style={{
              padding: `${terminalPadding}px`,
              fontFamily: FONT_FAMILY,
              fontSize: `${fontSize}px`,
              lineHeight: lineHeight,
              height: `${contentHeight}px`,
              color: COLORS.text,
              textAlign: "left",
              background: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(252,252,254,0.5) 100%)",
              overflow: "hidden",
            }}
          >
            {/* 滚动容器 */}
            <div
              style={{
                transform: `translateY(${-scrollOffset}px)`,
              }}
            >
              {/* 命令提示符和输入 */}
              <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                <span style={{ color: "#10b981", marginRight: "8px", fontWeight: 600 }}>$</span>
                <span style={{ color: COLORS.text, fontFamily: FONT_FAMILY }}>{typedCommand}</span>
                <Cursor visible={cursorVisible} opacity={cursorOpacity} />
              </div>

              {/* 日志输出 */}
              {visibleLogLines.map(({ parsed, opacity }, index) => (
                <div
                  key={index}
                  style={{
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-all",
                    opacity: opacity,
                    marginBottom: "3px",
                  }}
                >
                  {parsed.map((segment, segIndex) => (
                    <span key={segIndex} style={{ color: segment.color, fontFamily: FONT_FAMILY }}>
                      {segment.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TerminalAnimation = () => {
  return <TerminalWindow />;
};
