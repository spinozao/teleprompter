import { useState, useRef, useEffect } from 'react'
import './index.css'

export default function App() {
  const [text, setText] = useState(`欢迎使用 Antigravity 提词器！

这是一个简单的工具，帮助您录制视频或演讲。

1. 在此处粘贴您的文稿脚本。
2. 在左侧调整【字体大小】和【滚动速度】。
3. 点击“开始提词”按钮进入全屏模式。

💡 小提示：
- 请将设备屏幕尽可能靠近摄像头镜头。
- 支持蓝牙键盘/遥控器操作：
    [空格键] 播放 / 暂停
    [⬆️ / ⬇️] 加速 / 减速
    [Esc] 退出全屏
- 如果使用专业提词器分光镜，请开启“镜像模式”。

祝您拍摄顺利！
`);

  const [isPrompter, setIsPrompter] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Settings
  const [speed, setSpeed] = useState(2);
  const [fontSize, setFontSize] = useState(60);
  const [mirror, setMirror] = useState(false);
  const [bgColor, setBgColor] = useState('#000000');
  const [textColor, setTextColor] = useState('#ffffff');
  const [paddingX, setPaddingX] = useState(10); // in vw

  const scrollerRef = useRef(null);
  const animationRef = useRef(null);
  const scrollPosRef = useRef(0);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isPrompter) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying(p => !p);
      }
      if (e.code === 'Escape') {
        exitPrompter();
      }
      if (e.code === 'ArrowUp') setSpeed(s => Math.min(s + 0.5, 10));
      if (e.code === 'ArrowDown') setSpeed(s => Math.max(s - 0.5, 0));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPrompter]);

  // Scroll Loop
  useEffect(() => {
    if (isPrompter && isPlaying) {
      let lastTime = performance.now();

      const scroll = (time) => {
        const delta = time - lastTime;
        lastTime = time;

        if (scrollerRef.current) {
          // Speed factor customization
          const pixelsPerSecond = speed * 30;
          const move = pixelsPerSecond * (delta / 1000);

          scrollPosRef.current += move;
          scrollerRef.current.scrollTop = scrollPosRef.current;

          // Auto stop at end? Optional. For now let it run.
        }
        animationRef.current = requestAnimationFrame(scroll);
      };

      animationRef.current = requestAnimationFrame(scroll);
    } else {
      cancelAnimationFrame(animationRef.current);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPrompter, isPlaying, speed]);


  const enterPrompter = () => {
    setIsPrompter(true);
    scrollPosRef.current = 0;
    // Attempt fullscreen
    document.documentElement.requestFullscreen().catch(() => { });
  };

  const exitPrompter = () => {
    document.exitFullscreen().catch(() => { });
    setIsPrompter(false);
    setIsPlaying(false);
  };

  // Icons
  const PlayIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
  const PauseIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
  const XIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  const MirrorIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 18h20" /><path d="M12 2v14" /><path d="M9 5l3-3 3 3" /></svg> /* Simplified representation */


  return (
    <div className="h-full flex flex-col">

      {!isPrompter && (
        <div className="flex h-full flex-col md:flex-row">
          {/* Sidebar Controls */}
          <div className="md:w-80 w-full border-r border-border bg-surface p-6 flex flex-col gap-6 overflow-y-auto shrink-0" style={{ background: '#1a1a1d' }}>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.2rem', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>专业提词器</h1>
              <p style={{ fontSize: '0.85rem', color: '#666' }}>直播 / 录课 / 演讲助手</p>
            </div>

            {/* Controls */}
            <div className="flex flex-col gap-5">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="label">字体大小</span>
                  <span className="label">{fontSize}px</span>
                </div>
                <input type="range" className="input-range" min="20" max="200" value={fontSize} onChange={e => setFontSize(Number(e.target.value))} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="label">滚动速度</span>
                  <span className="label">{speed}x</span>
                </div>
                <input type="range" className="input-range" min="0" max="10" step="0.1" value={speed} onChange={e => setSpeed(Number(e.target.value))} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="label">两侧边距</span>
                  <span className="label">{paddingX}%</span>
                </div>
                <input type="range" className="input-range" min="0" max="40" value={paddingX} onChange={e => setPaddingX(Number(e.target.value))} />
              </div>

              <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                <div className="flex items-center justify-between cursor-pointer" onClick={() => setMirror(!mirror)}>
                  <span className="label" style={{ margin: 0, color: 'white' }}>镜像模式</span>
                  <div style={{
                    width: 40, height: 22, background: mirror ? 'var(--primary)' : '#333',
                    borderRadius: 11, position: 'relative', transition: '0.2s', border: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    <div style={{
                      width: 18, height: 18, background: 'white', borderRadius: '50%',
                      position: 'absolute', top: 1, left: mirror ? 19 : 1, transition: '0.2s'
                    }}></div>
                  </div>
                </div>
                <p style={{ fontSize: '0.7rem', color: '#666', marginTop: 6 }}>画面水平翻转，用于专业提词器反射镜。</p>
              </div>
            </div>

            <div className="mt-auto pt-4">
              <button className="btn btn-primary w-full" onClick={enterPrompter} style={{ height: '52px', fontSize: '1.1rem', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)' }}>
                <PlayIcon /> <span style={{ marginLeft: 8 }}>开始提词</span>
              </button>
            </div>
          </div>

          {/* Text Editor Area */}
          <div className="flex-1 flex flex-col h-full relative" style={{ background: '#09090b' }}>
            {/* Editor Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10" style={{ background: '#1a1a1d' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>文稿编辑区</h2>
              <span style={{ fontSize: '0.8rem', color: '#666' }}>在这里输入或粘贴您的台词</span>
            </div>

            {/* TextArea Container */}
            <div className="flex-1 p-6">
              <textarea
                className="w-full h-full p-6 rounded-xl"
                style={{
                  background: '#121214',
                  border: '1px solid #27272a',
                  color: '#e4e4e7',
                  fontSize: '1.25rem',
                  lineHeight: '1.6',
                  resize: 'none',
                  outline: 'none',
                  fontFamily: 'inherit',
                  boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.2)'
                }}
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="在此处输入内容..."
                spellCheck="false"
              />
            </div>

            <div className="absolute bottom-8 right-10 text-xs text-zinc-500 pointer-events-none bg-black/50 px-2 py-1 rounded">
              {text.length} 字符
            </div>
          </div>
        </div>
      )}

      {isPrompter && (
        <div className="prompter-container" style={{ background: bgColor }}>
          <div
            ref={scrollerRef}
            className={`prompter-content`}
            style={{
              paddingLeft: `${paddingX}vw`,
              paddingRight: `${paddingX}vw`,
              paddingTop: '45vh',
              paddingBottom: '45vh'
            }}
          >
            <div
              className={mirror ? 'mirror' : ''}
              style={{
                fontSize: `${fontSize}px`,
                color: textColor,
                lineHeight: 1.5,
                fontWeight: 600,
                textAlign: 'left',
                whiteSpace: 'pre-wrap',
              }}>
              {text}
            </div>
          </div>

          {/* Overlay Controls */}
          <div className="overlay-controls">
            <button className="btn btn-icon" onClick={() => setIsPlaying(!isPlaying)} style={{ width: 44, height: 44, borderRadius: '50%' }}>
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>

            <div className="flex flex-col justify-center" style={{ width: 100 }}>
              <input
                type="range"
                className="input-range"
                min="0"
                max="10"
                step="0.1"
                value={speed}
                onChange={e => setSpeed(Number(e.target.value))}
              />
            </div>
            <div style={{ minWidth: 40, textAlign: 'center', fontSize: '0.9rem', fontWeight: 600 }}>
              {speed}x
            </div>

            <div style={{ width: 1, background: 'rgba(255,255,255,0.2)', margin: '0 4px' }}></div>

            <button className="btn btn-icon" onClick={exitPrompter} title="Exit (Esc)" style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}>
              <XIcon />
            </button>
          </div>

          {/* Tap to toggle play/pause */}
          <div
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 100, zIndex: 10, cursor: isPlaying ? 'none' : 'default' }}
            onClick={() => setIsPlaying(!isPlaying)}
          ></div>
        </div>
      )}

    </div>
  )
}
