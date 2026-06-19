import { useState } from 'react'
import {
  ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Plus, FolderOpen, Video, Image, Star, Clock,
  Play, Pause, SkipBack, SkipForward, Volume2,
  Copy, Download, Share2, Settings, Scissors,
  Layers, MessageSquare, Sparkles, Zap, Brain,
  Send, X, Tag, SlidersHorizontal, Film,
  LayoutGrid, FolderPlus, Search, MoreHorizontal
} from 'lucide-react'

// ============ Mock Data ============
const mockAssets = [
  { id: 1, name: '城市夜景延时', type: 'video', meta: '00:32' },
  { id: 2, name: '产品展示动画', type: 'video', meta: '00:15' },
  { id: 3, name: '背景音乐素材', type: 'audio', meta: '02:40' },
  { id: 4, name: '品牌Logo', type: 'image', meta: 'PNG' },
  { id: 5, name: '人物行走素材', type: 'video', meta: '00:08' },
]

const mockProjects = [
  { id: 1, name: '品牌宣传片', count: 3 },
  { id: 2, name: '产品发布视频', count: 5 },
  { id: 3, name: '社交媒体素材', count: 8 },
]

const mockScripts = [
  {
    id: 1, title: '产品开场白', badge: '推荐',
    desc: '镜头从产品特写开始，缓慢拉远展现全貌，配合品牌色调的光影效果。'
  },
  {
    id: 2, title: '场景转换', badge: '常用',
    desc: '通过渐变或模糊效果在不同场景之间平滑过渡，保持视觉连贯性。'
  },
  {
    id: 3, title: '结尾Call to Action', badge: '模板',
    desc: '产品居中展示，配合文字动画引导用户点击或了解更多。'
  },
]

const defaultPrompt = `一个年轻女性站在现代城市的玻璃幕墙前，夕阳的余晖洒在她的脸上。镜头缓慢推进，背景是模糊的城市天际线。电影级质感，浅景深，暖色调，4K画质。`

const defaultTags = [
  { id: 1, text: '电影质感', color: 'purple', weight: 80 },
  { id: 2, text: '暖色调', color: 'orange', weight: 65 },
  { id: 3, text: '浅景深', color: 'blue', weight: 70 },
  { id: 4, text: '4K', color: 'green', weight: 90 },
  { id: 5, text: '人物特写', color: 'pink', weight: 55 },
]

const mockChatMessages = [
  { id: 1, role: 'assistant', text: '你好！我是你的AI视频创作助手。你可以告诉我你想要什么样的视频效果，我来帮你优化Prompt和脚本。' },
  { id: 2, role: 'user', text: '我想生成一个产品宣传视频，要有科技感。' },
  { id: 3, role: 'assistant', text: '好的，我建议使用深蓝色调配合粒子特效来营造科技感。你可以在标签中添加"科技感"和"粒子效果"，我来帮你调整Prompt。' },
]


// ============ App Component ============
function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('project')
  const [activePanelTab, setActivePanelTab] = useState('script')
  const [genMode, setGenMode] = useState('lightweight')
  const [selectedScript, setSelectedScript] = useState(1)
  const [prompt, setPrompt] = useState(defaultPrompt)
  const [tags, setTags] = useState(defaultTags)
  const [tagInput, setTagInput] = useState('')
  const [genState, setGenState] = useState('idle') // idle | generating | done
  const [genProgress, setGenProgress] = useState(0)
  const [showNewProject, setShowNewProject] = useState(false)
  const [showEditPanel, setShowEditPanel] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState(mockChatMessages)
  const [activeAsset, setActiveAsset] = useState(null)

  // Generate simulation
  const handleGenerate = () => {
    setGenState('generating')
    setGenProgress(0)
    const interval = setInterval(() => {
      setGenProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setGenState('done')
          return 100
        }
        return prev + Math.random() * 8 + 2
      })
    }, 200)
  }

  // Tag operations
  const addTag = () => {
    if (!tagInput.trim()) return
    const colors = ['purple', 'blue', 'green', 'orange', 'pink']
    const newTag = {
      id: Date.now(),
      text: tagInput.trim(),
      color: colors[Math.floor(Math.random() * colors.length)],
      weight: 50
    }
    setTags([...tags, newTag])
    setTagInput('')
  }

  const removeTag = (id) => {
    setTags(tags.filter(t => t.id !== id))
  }

  const updateTagWeight = (id, weight) => {
    setTags(tags.map(t => t.id === id ? { ...t, weight } : t))
  }

  // Chat
  const sendChat = () => {
    if (!chatInput.trim()) return
    const newMsg = { id: Date.now(), role: 'user', text: chatInput }
    setChatMessages([...chatMessages, newMsg])
    setChatInput('')
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        text: '收到你的需求，我来帮你优化一下当前的配置。建议在Prompt中加入更多关于光线和构图的具体描述。'
      }])
    }, 800)
  }

  const handleDuplicate = () => {
    alert('已创建副本！')
  }

  return (
    <div className="app-container">
      <div className="app">
        {/* ===== LEFT SIDEBAR ===== */}
        <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-header">
            {!sidebarCollapsed && <h2>工作空间</h2>}
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>

          <div className="sidebar-content">
            {/* New Project Button */}
            <div className="sidebar-section">
              <button className="sidebar-new-btn" onClick={() => setShowNewProject(true)}>
                <Plus size={16} />
                新建项目
              </button>
            </div>

            {/* Projects */}
            <div className="sidebar-section">
              <div className="sidebar-section-title">项目</div>
              {mockProjects.map(project => (
                <div
                  key={project.id}
                  className={`sidebar-item ${activeAsset === `project-${project.id}` ? 'active' : ''}`}
                  onClick={() => setActiveAsset(`project-${project.id}`)}
                >
                  <div className="sidebar-item-icon" style={{ background: 'rgba(108, 92, 231, 0.12)' }}>
                    <FolderOpen size={16} style={{ color: '#a29bfe' }} />
                  </div>
                  <div className="sidebar-item-info">
                    <div className="sidebar-item-name">{project.name}</div>
                    <div className="sidebar-item-meta">{project.count} 个资产</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Assets */}
            <div className="sidebar-section">
              <div className="sidebar-section-title">资产库</div>
              {mockAssets.map(asset => (
                <div
                  key={asset.id}
                  className={`sidebar-item ${activeAsset === `asset-${asset.id}` ? 'active' : ''}`}
                  onClick={() => setActiveAsset(`asset-${asset.id}`)}
                >
                  <div className="sidebar-item-icon" style={{
                    background: asset.type === 'video' ? 'rgba(9, 132, 227, 0.12)' :
                      asset.type === 'image' ? 'rgba(253, 203, 110, 0.12)' :
                        'rgba(0, 184, 148, 0.12)'
                  }}>
                    {asset.type === 'video' ? <Video size={16} style={{ color: '#74b9ff' }} /> :
                      asset.type === 'image' ? <Image size={16} style={{ color: '#fdcb6e' }} /> :
                        <Layers size={16} style={{ color: '#55efc4' }} />}
                  </div>
                  <div className="sidebar-item-info">
                    <div className="sidebar-item-name">{asset.name}</div>
                    <div className="sidebar-item-meta">{asset.meta}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent */}
            <div className="sidebar-section">
              <div className="sidebar-section-title">最近生成</div>
              <div className="sidebar-item">
                <div className="sidebar-item-icon" style={{ background: 'rgba(253, 121, 168, 0.12)' }}>
                  <Clock size={16} style={{ color: '#fd79a8' }} />
                </div>
                <div className="sidebar-item-info">
                  <div className="sidebar-item-name">科技感开场</div>
                  <div className="sidebar-item-meta">2分钟前</div>
                </div>
              </div>
              <div className="sidebar-item">
                <div className="sidebar-item-icon" style={{ background: 'rgba(253, 121, 168, 0.12)' }}>
                  <Clock size={16} style={{ color: '#fd79a8' }} />
                </div>
                <div className="sidebar-item-info">
                  <div className="sidebar-item-name">自然风景</div>
                  <div className="sidebar-item-meta">1小时前</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== MAIN CONTENT ===== */}
        <div className="main-content">
          {/* Top Bar */}
          <div className="top-bar">
            <div className="top-bar-left">
              <div className="mode-switch">
                <button
                  className={`mode-switch-btn ${genMode === 'lightweight' ? 'active' : ''}`}
                  onClick={() => setGenMode('lightweight')}
                >
                  <Zap size={14} />
                  轻量模式
                </button>
                <button
                  className={`mode-switch-btn ${genMode === 'deep' ? 'active' : ''}`}
                  onClick={() => setGenMode('deep')}
                >
                  <Brain size={14} />
                  深度模式
                </button>
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {genMode === 'lightweight' ? '快速预览，低消耗' : '高质量输出，完整生成'}
              </span>
            </div>
            <div className="top-bar-right">
              <button className="top-bar-btn" onClick={handleDuplicate}>
                <Copy size={14} />
                创建副本
              </button>
              <button className="top-bar-btn">
                <Share2 size={14} />
                分享
              </button>
              <button className="top-bar-btn">
                <Download size={14} />
                导出
              </button>
            </div>
          </div>

          {/* Workspace */}
          <div className="workspace">
            {/* Left Panel - Script / Prompt / Tags */}
            <div className="left-panel">
              <div className="panel-tabs">
                <button
                  className={`panel-tab ${activePanelTab === 'script' ? 'active' : ''}`}
                  onClick={() => setActivePanelTab('script')}
                >
                  <LayoutGrid size={14} style={{ marginRight: 4 }} />
                  脚本
                </button>
                <button
                  className={`panel-tab ${activePanelTab === 'prompt' ? 'active' : ''}`}
                  onClick={() => setActivePanelTab('prompt')}
                >
                  <Sparkles size={14} style={{ marginRight: 4 }} />
                  Prompt
                </button>
                <button
                  className={`panel-tab ${activePanelTab === 'tags' ? 'active' : ''}`}
                  onClick={() => setActivePanelTab('tags')}
                >
                  <Tag size={14} style={{ marginRight: 4 }} />
                  标签
                </button>
              </div>

              <div className="panel-content">
                {/* Script Tab */}
                {activePanelTab === 'script' && (
                  <>
                    <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>选择脚本模板</span>
                      <button className="prompt-action-btn" style={{ padding: '4px 8px' }}>
                        <Plus size={12} />
                        新建
                      </button>
                    </div>
                    {mockScripts.map(script => (
                      <div
                        key={script.id}
                        className={`script-card ${selectedScript === script.id ? 'selected' : ''}`}
                        onClick={() => setSelectedScript(script.id)}
                      >
                        <div className="script-card-header">
                          <span className="script-card-title">{script.title}</span>
                          <span className="script-card-badge">{script.badge}</span>
                        </div>
                        <div className="script-card-desc">{script.desc}</div>
                      </div>
                    ))}
                    <div style={{ marginTop: 16, padding: 12, background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
                        选择视频风格
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {['电影级', '动画', '写实', '赛博朋克', '水彩', '极简'].map(style => (
                          <span
                            key={style}
                            style={{
                              padding: '4px 10px',
                              borderRadius: 20,
                              fontSize: 11,
                              background: 'var(--bg-hover)',
                              color: 'var(--text-secondary)',
                              cursor: 'pointer',
                              border: '1px solid var(--border-color)'
                            }}
                          >
                            {style}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Prompt Tab */}
                {activePanelTab === 'prompt' && (
                  <>
                    <textarea
                      className="prompt-area"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="描述你想要生成的视频内容..."
                    />
                    <div className="prompt-actions">
                      <button className="prompt-action-btn">
                        <Sparkles size={12} />
                        AI 优化
                      </button>
                      <button className="prompt-action-btn">
                        <Copy size={12} />
                        复制
                      </button>
                      <button className="prompt-action-btn">
                        <RotateCcw size={12} />
                        重置
                      </button>
                    </div>
                    <div style={{
                      marginTop: 16,
                      padding: 12,
                      background: 'var(--bg-card)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)'
                    }}>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
                        Prompt 检查
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                          <span style={{ color: '#00b894' }}>&#10003;</span>
                          <span>包含场景描述</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                          <span style={{ color: '#00b894' }}>&#10003;</span>
                          <span>包含画质要求</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                          <span style={{ color: '#00b894' }}>&#10003;</span>
                          <span>包含色调风格</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ color: '#fdcb6e' }}>&#9679;</span>
                          <span>建议添加镜头运动描述</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Tags Tab */}
                {activePanelTab === 'tags' && (
                  <>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                      添加标签来强化你想表达的核心意图，AI 会根据标签权重调整生成效果。
                    </div>
                    <div className="tags-container">
                      {tags.map(tag => (
                        <span key={tag.id} className={`tag tag-${tag.color}`}>
                          {tag.text}
                          <span className="tag-remove" onClick={() => removeTag(tag.id)}>×</span>
                        </span>
                      ))}
                    </div>

                    <div className="tag-input-row">
                      <input
                        className="tag-input"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addTag()}
                        placeholder="输入新标签..."
                      />
                      <button className="tag-add-btn" onClick={addTag}>
                        添加
                      </button>
                    </div>

                    <div className="weight-slider">
                      <label>
                        <span>标签权重调整</span>
                        <span style={{ color: 'var(--accent-purple-light)' }}>
                          {tags.length > 0 ? tags[0].weight : 50}%
                        </span>
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={tags.length > 0 ? tags[0].weight : 50}
                        onChange={(e) => tags.length > 0 && updateTagWeight(tags[0].id, parseInt(e.target.value))}
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                        <span>弱影响</span>
                        <span>强影响</span>
                      </div>
                    </div>

                    <div style={{ marginTop: 20, padding: 12, background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
                        标签说明
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.8 }}>
                        标签用于告诉 AI 你最想表达的核心意图。当 Prompt 无法精确传达你的想法时，标签可以帮助 AI 更准确地理解你的需求。权重越高，该标签对生成结果的影响越大。
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Center Panel - Generation */}
            <div className="center-panel">
              <div className="generation-area">
                {/* Placeholder / Empty State */}
                {genState === 'idle' && (
                  <div className="gen-placeholder">
                    <div className="gen-placeholder-icon">
                      <Film size={28} />
                    </div>
                    <div className="gen-placeholder-text">
                      选择脚本和 Prompt 后，点击下方「生成视频」
                    </div>
                    <div className="gen-placeholder-hint">
                      支持 {genMode === 'lightweight' ? '轻量快速预览' : '深度高质量生成'} 模式
                    </div>
                  </div>
                )}

                {/* Generating State */}
                {genState === 'generating' && (
                  <div className="gen-preview">
                    <div className="gen-preview-video">
                      <div className="gen-progress-overlay">
                        <div className="gen-spinner" />
                        <div className="gen-progress-text">正在生成视频...</div>
                        <div className="gen-progress-percent">{Math.min(Math.round(genProgress), 100)}%</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {genMode === 'lightweight' ? '轻量模式 · 预计 30 秒' : '深度模式 · 预计 3 分钟'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Done State */}
                {genState === 'done' && (
                  <div className="gen-preview">
                    <div className="gen-preview-video">
                      <button className="gen-play-btn">
                        <Play size={24} />
                      </button>
                    </div>
                    <div className="gen-preview-controls">
                      <button className="gen-tool-btn">
                        <SkipBack size={14} />
                      </button>
                      <button className="gen-tool-btn">
                        <Play size={14} />
                      </button>
                      <button className="gen-tool-btn">
                        <SkipForward size={14} />
                      </button>
                      <div className="gen-progress">
                        <div className="gen-progress-bar" />
                      </div>
                      <span className="gen-time">00:07 / 00:20</span>
                      <div className="gen-toolbar">
                        <button className="gen-tool-btn" onClick={() => setShowEditPanel(!showEditPanel)}>
                          <Scissors size={14} />
                        </button>
                        <button className="gen-tool-btn">
                          <Volume2 size={14} />
                        </button>
                        <button className="gen-tool-btn">
                          <Settings size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Edit Panel */}
                    {showEditPanel && (
                      <div className="edit-panel">
                        <div className="edit-panel-header">
                          <h4>视频编辑</h4>
                          <button className="edit-panel-close" onClick={() => setShowEditPanel(false)}>
                            <X size={16} />
                          </button>
                        </div>
                        <div className="edit-params">
                          <div className="edit-param">
                            <label>帧率 (FPS)</label>
                            <select defaultValue="24">
                              <option value="24">24 fps</option>
                              <option value="30">30 fps</option>
                              <option value="60">60 fps</option>
                            </select>
                          </div>
                          <div className="edit-param">
                            <label>分辨率</label>
                            <select defaultValue="1080">
                              <option value="720">720p</option>
                              <option value="1080">1080p</option>
                              <option value="4k">4K</option>
                            </select>
                          </div>
                          <div className="edit-param">
                            <label>时长 (秒)</label>
                            <input type="number" defaultValue="20" min="1" max="120" />
                          </div>
                          <div className="edit-param">
                            <label>裁剪</label>
                            <select defaultValue="16:9">
                              <option value="16:9">16:9 横屏</option>
                              <option value="9:16">9:16 竖屏</option>
                              <option value="1:1">1:1 方形</option>
                              <option value="4:3">4:3</option>
                            </select>
                          </div>
                          <div className="edit-param">
                            <label>播放速度</label>
                            <select defaultValue="1">
                              <option value="0.5">0.5x</option>
                              <option value="0.75">0.75x</option>
                              <option value="1">1x</option>
                              <option value="1.5">1.5x</option>
                              <option value="2">2x</option>
                            </select>
                          </div>
                          <div className="edit-param">
                            <label>画面亮度</label>
                            <input type="range" min="0" max="100" defaultValue="50" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Generate Bar */}
              <div className="generate-bar">
                <div className="generate-bar-left">
                  <div className="gen-param">
                    <span>比例</span>
                    <select defaultValue="16:9">
                      <option>16:9</option>
                      <option>9:16</option>
                      <option>1:1</option>
                      <option>4:3</option>
                    </select>
                  </div>
                  <div className="gen-param">
                    <span>时长</span>
                    <select defaultValue="20s">
                      <option>5s</option>
                      <option>10s</option>
                      <option>20s</option>
                      <option>30s</option>
                      <option>60s</option>
                    </select>
                  </div>
                  <div className="gen-param">
                    <span>模型</span>
                    <select defaultValue="v2">
                      <option>v1</option>
                      <option>v2</option>
                      <option>v2-pro</option>
                    </select>
                  </div>
                </div>
                <button className="generate-btn" onClick={handleGenerate}>
                  <Sparkles size={16} />
                  生成视频
                </button>
              </div>
            </div>

            {/* Right Panel - Dialog */}
            <div className="right-panel">
              <div className="right-panel-header">
                <h3>对话框</h3>
                <div className="model-selector">
                  <Brain size={14} />
                  <span>GPT-4o</span>
                  <ChevronDown size={12} />
                </div>
              </div>

              <div className="chat-messages">
                {chatMessages.map(msg => (
                  <div key={msg.id} className={`chat-msg ${msg.role}`}>
                    {msg.text}
                  </div>
                ))}
              </div>

              <div className="chat-input-area">
                <div className="chat-input-row">
                  <input
                    className="chat-input"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                    placeholder="和 AI 助手对话..."
                  />
                  <button className="chat-send-btn" onClick={sendChat}>
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM NAV ===== */}
      <div className="bottom-nav">
        <button
          className={`nav-item ${activeNav === 'style' ? 'active' : ''}`}
          onClick={() => setActiveNav('style')}
        >
          <LayoutGrid size={20} />
          <span className="nav-item-label">风格</span>
        </button>
        <button
          className={`nav-item ${activeNav === 'new' ? 'active' : ''}`}
          onClick={() => setShowNewProject(true)}
        >
          <Plus size={20} />
          <span className="nav-item-label">新建</span>
        </button>
        <button
          className={`nav-item ${activeNav === 'project' ? 'active' : ''}`}
          onClick={() => setActiveNav('project')}
        >
          <FolderOpen size={20} />
          <span className="nav-item-label">项目</span>
        </button>
        <button
          className={`nav-item ${activeNav === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveNav('generate')}
        >
          <Sparkles size={20} />
          <span className="nav-item-label">生成</span>
        </button>
        <button
          className={`nav-item ${activeNav === 'assets' ? 'active' : ''}`}
          onClick={() => setActiveNav('assets')}
        >
          <Star size={20} />
          <span className="nav-item-label">资产</span>
        </button>
      </div>

      {/* ===== NEW PROJECT MODAL ===== */}
      {showNewProject && (
        <div className="modal-overlay" onClick={() => setShowNewProject(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>新建项目</h3>
            <div className="modal-field">
              <label>项目名称</label>
              <input placeholder="输入项目名称..." />
            </div>
            <div className="modal-field">
              <label>项目分类</label>
              <select>
                <option>品牌宣传</option>
                <option>产品展示</option>
                <option>社交媒体</option>
                <option>教育培训</option>
                <option>其他</option>
              </select>
            </div>
            <div className="modal-field">
              <label>生成模式</label>
              <select>
                <option>轻量模式 - 快速预览</option>
                <option>深度模式 - 高质量输出</option>
              </select>
            </div>
            <div className="modal-field">
              <label>备注</label>
              <textarea placeholder="可选：添加项目备注..." rows={3} />
            </div>
            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={() => setShowNewProject(false)}>取消</button>
              <button className="modal-btn confirm" onClick={() => setShowNewProject(false)}>创建</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Need RotateCcw icon
function RotateCcw(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  )
}

export default App
