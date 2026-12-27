import { useEffect, useRef, useState } from 'react'
import { getApiHealth } from './lib/api'
import '../../styles.css'

const currentDate = new Date()
const dateLabel = new Intl.DateTimeFormat('en', {
  weekday: 'short',
  month: 'short',
  day: '2-digit',
  year: 'numeric',
})
  .format(currentDate)
  .toUpperCase()
const greeting =
  currentDate.getHours() < 12
    ? 'Good morning'
    : currentDate.getHours() < 18
      ? 'Good afternoon'
      : 'Good evening'

const alerts = [
  {
    icon: '◒',
    iconClass: 'orange-symbol',
    title: 'Reduced feeding activity',
    location: 'Cow #024 · Feeding area',
    time: '12 min ago',
    severity: 'medium',
  },
  {
    icon: '⌁',
    iconClass: 'blue-symbol',
    title: 'Unusual inactivity',
    location: 'Cow #011 · North barn',
    time: '38 min ago',
    severity: 'high',
  },
  {
    icon: '◉',
    iconClass: 'green-symbol',
    title: 'Changed water visits',
    location: 'Cow #037 · Water station',
    time: '1 hr ago',
    severity: 'low',
  },
]

const herdActivity = [
  { icon: '◒', iconClass: 'feeding-icon', name: 'Feeding', count: 18, fill: 'fill-feeding' },
  { icon: '⌁', iconClass: 'moving-icon', name: 'Moving', count: 12, fill: 'fill-moving' },
  { icon: '◡', iconClass: 'resting-icon', name: 'Resting', count: 15, fill: 'fill-resting' },
  { icon: '·', iconClass: 'other-icon', name: 'Other', count: 5, fill: 'fill-other' },
]

const navigation = [
  { href: '#overview', icon: '▦', label: 'Overview' },
  { href: '#camera', icon: '▣', label: 'Camera & video' },
  { href: '#herd', icon: '♧', label: 'Herd activity' },
  { href: '#alerts', icon: '!', label: 'Alerts', count: alerts.length },
]

type ApiStatus = 'checking' | 'connected' | 'unavailable'

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) return 'Duration unavailable'
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')} clip`
}

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')
  const [apiError, setApiError] = useState('')
  const [activeSection, setActiveSection] = useState(
    () => window.location.hash || '#overview',
  )
  const [noticeVisible, setNoticeVisible] = useState(true)
  const [videoUrl, setVideoUrl] = useState('')
  const [videoName, setVideoName] = useState('')
  const [videoDuration, setVideoDuration] = useState('No clip selected')
  const [cameraState, setCameraState] = useState('Waiting for video')
  const videoInputRef = useRef<HTMLInputElement>(null)
  const videoUrlRef = useRef('')

  useEffect(() => {
    let active = true
    void getApiHealth()
      .then(() => {
        if (active) {
          setApiStatus('connected')
          setApiError('')
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setApiStatus('unavailable')
          setApiError(error instanceof Error ? error.message : 'API is unavailable.')
        }
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    function updateActiveSection() {
      setActiveSection(window.location.hash || '#overview')
    }

    window.addEventListener('hashchange', updateActiveSection)
    return () => window.removeEventListener('hashchange', updateActiveSection)
  }, [])

  useEffect(
    () => () => {
      if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current)
    },
    [],
  )

  function refreshApiStatus() {
    setApiStatus('checking')
    setApiError('')
    void getApiHealth()
      .then(() => setApiStatus('connected'))
      .catch((error: unknown) => {
        setApiStatus('unavailable')
        setApiError(error instanceof Error ? error.message : 'API is unavailable.')
      })
  }

  function loadVideo(file?: File) {
    if (!file) return
    if (!file.type.startsWith('video/')) {
      setCameraState('Please choose a video file')
      return
    }

    if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current)
    const nextUrl = URL.createObjectURL(file)
    videoUrlRef.current = nextUrl
    setVideoUrl(nextUrl)
    setVideoName(file.name)
    setCameraState('Local preview only · AI analysis not connected')
    setVideoDuration('Loading duration…')
  }

  function clearVideo() {
    if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current)
    videoUrlRef.current = ''
    setVideoUrl('')
    setVideoName('')
    setVideoDuration('No clip selected')
    setCameraState('Waiting for video')
    if (videoInputRef.current) videoInputRef.current.value = ''
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="LivestockCare AI overview">
          <span className="brand-mark" aria-hidden="true">L</span>
          <span>LivestockCare<span className="brand-ai">AI</span></span>
        </a>

        <div className="farm-switcher">
          <span className="farm-icon" aria-hidden="true">⌂</span>
          <span><strong>Willow Creek Farm</strong><small>Demo workspace</small></span>
          <span className="chevron" aria-hidden="true">⌄</span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              aria-current={activeSection === item.href ? 'page' : undefined}
              className={`nav-item${activeSection === item.href ? ' active' : ''}`}
              href={item.href}
              key={item.href}
              title={item.label}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span className="nav-text">{item.label}</span>
              {item.count !== undefined && <span className="nav-count">{item.count}</span>}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            aria-label={`API status: ${apiStatus}. Refresh connection`}
            className="system-status"
            onClick={refreshApiStatus}
            title={apiError || 'Click to check the backend connection'}
            type="button"
          >
            <span className={`status-dot${apiStatus === 'unavailable' ? ' muted' : ''}`} />
            <span>
              <strong>{apiStatus === 'connected' ? 'API connected' : apiStatus === 'checking' ? 'Checking API' : 'API unavailable'}</strong>
              <small>{apiStatus === 'connected' ? 'AI processing not connected' : apiStatus === 'checking' ? 'Checking backend health' : 'Click to retry connection'}</small>
            </span>
          </button>
          <div className="profile">
            <span className="avatar">JD</span>
            <span><strong>Jordan Davis</strong><small>Farm manager</small></span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb">Willow Creek Farm <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-right">
            <span className="today-label">{dateLabel}</span>
            <a aria-label="View alerts" className="icon-button" href="#alerts">♧<i /></a>
            <span className="avatar small">JD</span>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">FARM MONITORING</p>
            <h1>{greeting}, Jordan <span className="wave">✳</span></h1>
            <p className="subheading">Here’s what’s happening with your herd today.</p>
          </div>
          <div className="heading-actions">
            <span className="demo-pill"><span /> DEMO DATA</span>
            <button className="primary-button" onClick={() => videoInputRef.current?.click()} type="button">
              <span aria-hidden="true">＋</span> Upload video
            </button>
            <input
              accept="video/*"
              hidden
              onChange={(event) => loadVideo(event.currentTarget.files?.[0])}
              ref={videoInputRef}
              type="file"
            />
          </div>
        </section>

        {noticeVisible && (
          <div className="notice" role="note">
            <span className="notice-icon" aria-hidden="true">i</span>
            <span><strong>Prototype preview:</strong> Sample herd metrics below are illustrative. Videos are previewed locally; AI detection and tracking are not connected.</span>
            <button aria-label="Dismiss notice" onClick={() => setNoticeVisible(false)} type="button">×</button>
          </div>
        )}

        <section aria-label="Illustrative herd summary" className="metric-grid">
          <article className="metric-card">
            <div className="metric-top"><span className="metric-label">HERD SIZE · SAMPLE</span><span className="metric-icon green">♧</span></div>
            <div className="metric-value">50 <span className="metric-unit">animals</span></div>
            <div className="metric-foot"><span className="metric-note">Illustrative demo value</span></div>
          </article>
          <article className="metric-card">
            <div className="metric-top"><span className="metric-label">ACTIVE NOW · SAMPLE</span><span className="metric-icon blue">⌁</span></div>
            <div className="metric-value">38 <span className="metric-unit">animals</span></div>
            <div className="metric-foot"><span className="trend positive">↗ 6.2%</span><span className="metric-note">Illustrative only</span></div>
          </article>
          <article className="metric-card">
            <div className="metric-top"><span className="metric-label">FEEDING · SAMPLE</span><span className="metric-icon orange">◒</span></div>
            <div className="metric-value">72<span className="metric-unit">%</span></div>
            <div className="metric-foot"><span className="trend positive">↗ 3.1%</span><span className="metric-note">Illustrative only</span></div>
          </article>
          <article className="metric-card alert-metric">
            <div className="metric-top"><span className="metric-label">REVIEW · SAMPLE</span><span className="metric-icon red">!</span></div>
            <div className="metric-value">3 <span className="metric-unit">alerts</span></div>
            <div className="metric-foot"><span className="metric-note">Illustrative flags</span><a className="text-link" href="#alerts">View alerts →</a></div>
          </article>
        </section>

        <div className="content-grid">
          <section className="panel camera-panel" id="camera">
            <div className="panel-heading">
              <div><h2>Camera preview</h2><p>{videoUrl ? 'Local video · Preview only' : 'Barn camera · Demo preview'}</p></div>
              <span className="live-badge"><span /> PREVIEW</span>
            </div>
            <div className="video-stage">
              {!videoUrl ? (
                <div className="empty-video">
                  <div className="camera-illustration" aria-hidden="true"><span>▣</span></div>
                  <strong>Your farm video goes here</strong>
                  <span>Choose a clip from your device to preview it.</span>
                  <button className="secondary-button" onClick={() => videoInputRef.current?.click()} type="button">Choose a video</button>
                  <small>Video stays in your browser and is not uploaded.</small>
                </div>
              ) : (
                <>
                  <video
                    autoPlay={false}
                    controls
                    id="video-player"
                    onError={() => {
                      setCameraState('This video could not be played in your browser')
                      setVideoDuration('Preview unavailable')
                    }}
                    onLoadedMetadata={(event) => setVideoDuration(formatDuration(event.currentTarget.duration))}
                    playsInline
                    src={videoUrl}
                  />
                  <div className="video-overlay"><span className="overlay-tag">PREVIEW ONLY</span></div>
                  <div className="video-info">
                    <span>{videoName}</span>
                    <button aria-label="Remove video" onClick={clearVideo} type="button">×</button>
                  </div>
                </>
              )}
            </div>
            <div className="camera-footer">
              <span><span className={`status-dot${videoUrl ? '' : ' muted'}`} /> {cameraState}</span>
              <span>{videoDuration}</span>
            </div>
          </section>

          <section aria-label="Illustrative activity overview" className="panel activity-panel">
            <div className="panel-heading"><div><h2>Activity overview</h2><p>Illustrative herd activity throughout the day</p></div><span className="select-button">Today</span></div>
            <div className="chart-legend">
              <span><i className="legend-feeding" /> Feeding</span>
              <span><i className="legend-movement" /> Movement</span>
              <span className="sample-label">Illustrative</span>
            </div>
            <div aria-label="Illustrative feeding and movement activity chart from 6 AM to 6 PM" className="chart-wrap" role="img">
              <div className="y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
              <div className="chart">
                <div className="grid-lines"><i /><i /><i /><i /><i /></div>
                <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 600 180">
                  <defs><linearGradient id="feed-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6eaa7a" stopOpacity=".2" /><stop offset="100%" stopColor="#6eaa7a" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0,111 C35,102 40,68 75,72 S118,100 150,85 S196,42 225,54 S270,92 300,76 S347,48 375,59 S418,105 450,83 S494,47 525,60 S566,75 600,40 L600,180 L0,180 Z" fill="url(#feed-fill)" />
                  <path d="M0,111 C35,102 40,68 75,72 S118,100 150,85 S196,42 225,54 S270,92 300,76 S347,48 375,59 S418,105 450,83 S494,47 525,60 S566,75 600,40" fill="none" stroke="#679c70" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  <path d="M0,140 C40,128 48,119 75,126 S119,140 150,119 S197,104 225,118 S270,133 300,111 S347,119 375,102 S419,124 450,113 S494,126 525,99 S569,108 600,88" fill="none" stroke="#9bb6d7" strokeDasharray="5 5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="x-labels"><span>6 AM</span><span>9 AM</span><span>12 PM</span><span>3 PM</span><span>6 PM</span></div>
              </div>
            </div>
            <div className="activity-summary">
              <div><span className="summary-dot feeding" /><span>Avg. feeding time</span><strong>4h 18m</strong></div>
              <div><span className="summary-dot movement" /><span>Movement events</span><strong>126</strong></div>
            </div>
          </section>
        </div>

        <div className="lower-grid">
          <section className="panel alerts-panel" id="alerts">
            <div className="panel-heading"><div><h2>Recent alerts</h2><p>Illustrative changes for human review</p></div><span className="sample-label">SAMPLE</span></div>
            <div className="alert-list">
              {alerts.map((alert) => (
                <article className="alert-row" key={alert.title}>
                  <span className={`alert-symbol ${alert.iconClass}`}>{alert.icon}</span>
                  <div className="alert-copy"><strong>{alert.title}</strong><span>{alert.location}</span></div>
                  <span className="alert-time">{alert.time}</span>
                  <span className={`severity ${alert.severity}`}>Review</span>
                </article>
              ))}
            </div>
            <p className="medical-note"><span>ⓘ</span> These are illustrative behavioral flags, not disease diagnoses.</p>
          </section>

          <section className="panel herd-panel" id="herd">
            <div className="panel-heading"><div><h2>Herd activity</h2><p>Current distribution · Sample</p></div></div>
            <div className="herd-bars">
              {herdActivity.map((activity) => (
                <div className="herd-bar-row" key={activity.name}>
                  <span className={`bar-icon ${activity.iconClass}`}>{activity.icon}</span>
                  <span className="bar-name">{activity.name}</span>
                  <div className="bar-track"><i className={`bar-fill ${activity.fill}`} /></div>
                  <strong>{activity.count}</strong>
                </div>
              ))}
            </div>
            <div className="herd-foot"><span className="status-dot" /> Sample data · Not connected to a detector</div>
          </section>
        </div>

        <footer className="page-footer">
          <span>LivestockCare AI <span>·</span> Prototype 0.2</span>
          <span>For monitoring support only. Not a substitute for veterinary assessment.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
