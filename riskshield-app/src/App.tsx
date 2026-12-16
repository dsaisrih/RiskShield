import { useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  Boxes,
  CircleGauge,
  Download,
  Factory,
  LayoutDashboard,
  Map,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Zap,
} from 'lucide-react'
import './App.css'

type Severity = 'Critical' | 'Warning' | 'Normal'
type Asset = {
  id: string
  name: string
  area: string
  type: 'Temperature' | 'Electrical' | 'Chemical' | 'Mechanical'
  severity: Severity
  value: string
  position: { left: string; top: string }
  mitigated: boolean
}

const assets: Asset[] = [
  { id: 'PRS-042', name: 'Hydraulic Press A1', area: 'Production · Bay 1', type: 'Mechanical', severity: 'Critical', value: '87%', position: { left: '27%', top: '54%' }, mitigated: false },
  { id: 'FUR-018', name: 'Electric Furnace A2', area: 'Production · Bay 1', type: 'Temperature', severity: 'Warning', value: '742 °C', position: { left: '51%', top: '34%' }, mitigated: false },
  { id: 'PAN-104', name: 'Main Switchgear', area: 'Electrical · Room 2', type: 'Electrical', severity: 'Normal', value: '68% load', position: { left: '67%', top: '58%' }, mitigated: false },
  { id: 'CHM-011', name: 'Chemical Tank C1', area: 'Storage · Zone C', type: 'Chemical', severity: 'Warning', value: '118 ppm', position: { left: '78%', top: '29%' }, mitigated: false },
  { id: 'WLD-033', name: 'Welding Station W2', area: 'Fabrication · Bay 2', type: 'Temperature', severity: 'Critical', value: '1,040 °C', position: { left: '39%', top: '71%' }, mitigated: false },
]

const alerts = [
  { time: '10:42', title: 'Temperature threshold exceeded', asset: 'Furnace A2', severity: 'Warning' },
  { time: '10:38', title: 'Pressure anomaly detected', asset: 'Press A1', severity: 'Critical' },
  { time: '10:31', title: 'Personnel in restricted zone', asset: 'Bay 2', severity: 'Warning' },
  { time: '10:17', title: 'Inspection completed', asset: 'Switchgear E1', severity: 'Normal' },
]

function App() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [selectedId, setSelectedId] = useState('PRS-042')
  const [mitigatedIds, setMitigatedIds] = useState<string[]>([])
  const [filter, setFilter] = useState('All hazards')

  const selectedAsset = assets.find((asset) => asset.id === selectedId) ?? assets[0]
  const criticalCount = assets.filter((asset) => asset.severity === 'Critical').length
  const totalMitigated = mitigatedIds.length

  const kpis = useMemo(() => [
    { label: 'Active hazards', value: '12', change: '2 new today', tone: 'red', icon: AlertTriangle },
    { label: 'Assets monitored', value: '248', change: '98.4% online', tone: 'blue', icon: Boxes },
    { label: 'Personnel onsite', value: '36', change: '4 in restricted zones', tone: 'amber', icon: Users },
    { label: 'Est. annual exposure', value: '$4.8M', change: totalMitigated ? `$${(totalMitigated * 0.18).toFixed(1)}M reduced` : 'Down 8.2%', tone: 'green', icon: CircleGauge },
  ], [totalMitigated])

  const toggleMitigation = () => {
    setMitigatedIds((current) =>
      current.includes(selectedAsset.id)
        ? current.filter((id) => id !== selectedAsset.id)
        : [...current, selectedAsset.id],
    )
  }

  const exportReport = () => {
    const header = ['Asset ID', 'Asset', 'Area', 'Hazard type', 'Severity', 'Reading']
    const rows = assets.map((asset) => [
      asset.id,
      asset.name,
      asset.area,
      asset.type,
      asset.severity,
      asset.value,
    ])
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'riskshield-facility-report.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={21} /></div>
          <div>
            <strong>RiskShield</strong>
            <span>Facility Intelligence</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="Primary navigation">
          {[
            ['Overview', LayoutDashboard],
            ['Facility map', Map],
            ['Assets', Factory],
            ['Alerts', AlertTriangle],
            ['Controls', SlidersHorizontal],
          ].map(([label, Icon]) => (
            <button
              key={label as string}
              className={activeNav === label ? 'active' : ''}
              onClick={() => setActiveNav(label as string)}
            >
              <Icon size={18} />
              <span>{label as string}</span>
              {label === 'Alerts' && <b className="nav-count">4</b>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span><i /> All systems operational</span>
            <small>Last sync 10:44 AM</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p>Operations / Overview</p>
            <h1>Facility Command Center</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Activity log" onClick={() => setActiveNav('Alerts')}><Activity size={19} /></button>
            <button className="export-button" onClick={exportReport}><Download size={17} /> Export report</button>
          </div>
        </header>

        {activeNav !== 'Overview' && activeNav !== 'Facility map' ? (
          <section className="placeholder-view">
            <div className="placeholder-icon"><Factory size={28} /></div>
            <h2>{activeNav}</h2>
            <p>This portfolio view demonstrates the {activeNav.toLowerCase()} workspace. The live command map remains the primary operational experience.</p>
            <button onClick={() => setActiveNav('Overview')}>Return to overview</button>
          </section>
        ) : (
          <>
            <section className="kpi-grid" aria-label="Key performance indicators">
              {kpis.map((kpi) => (
                <article className="kpi-card" key={kpi.label}>
                  <div className={`kpi-icon ${kpi.tone}`}><kpi.icon size={20} /></div>
                  <div>
                    <p>{kpi.label}</p>
                    <h2>{kpi.value}</h2>
                    <span className={kpi.tone === 'red' ? 'change danger' : 'change'}>{kpi.change}</span>
                  </div>
                </article>
              ))}
            </section>

            <section className="content-grid">
              <div className="facility-panel">
                <div className="panel-header">
                  <div>
                    <h2>Plant 01 — Manufacturing Unit</h2>
                    <p><i className="live-dot" /> Live spatial overview</p>
                  </div>
                  <div className="map-controls">
                    <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter hazards">
                      <option>All hazards</option>
                      <option>Critical only</option>
                      <option>Warnings</option>
                      <option>Normal</option>
                    </select>
                    <button aria-label="Map settings"><SlidersHorizontal size={17} /></button>
                  </div>
                </div>

                <div className="facility-map">
                  <div className="map-grid" />
                  <div className="floor-outline">
                    <div className="zone zone-a">ZONE A</div>
                    <div className="zone zone-b">ZONE B</div>
                    <div className="zone zone-c">ZONE C</div>
                    <div className="machine machine-press"><span>PRESS</span></div>
                    <div className="machine machine-furnace"><span>FURNACE</span></div>
                    <div className="machine machine-panel"><span>PANEL</span></div>
                    <div className="machine machine-tank"><span>TANK C1</span></div>
                    <div className="machine machine-welder"><span>WELD</span></div>
                    {assets.map((asset) => (
                      (filter === 'All hazards' ||
                        (filter === 'Critical only' && asset.severity === 'Critical') ||
                        (filter === 'Warnings' && asset.severity === 'Warning') ||
                        (filter === 'Normal' && asset.severity === 'Normal')) && (
                        <button
                          key={asset.id}
                          className={`asset-marker ${asset.severity.toLowerCase()} ${selectedId === asset.id ? 'selected' : ''}`}
                          style={asset.position}
                          onClick={() => setSelectedId(asset.id)}
                          aria-label={`Select ${asset.name}`}
                        >
                          <span>{asset.id}</span>
                        </button>
                      )
                    ))}
                  </div>
                  <div className="map-legend">
                    <span><i className="legend-dot critical" /> Critical</span>
                    <span><i className="legend-dot warning" /> Warning</span>
                    <span><i className="legend-dot normal" /> Normal</span>
                  </div>
                </div>

                <div className="asset-strip">
                  <div className={`severity-band ${selectedAsset.severity.toLowerCase()}`} />
                  <div className="asset-heading">
                    <span className="asset-code">{selectedAsset.id}</span>
                    <div><h3>{selectedAsset.name}</h3><p>{selectedAsset.area}</p></div>
                  </div>
                  <div className="asset-metric"><span>Current reading</span><strong>{selectedAsset.value}</strong></div>
                  <div className="asset-metric"><span>Risk state</span><strong className={selectedAsset.severity.toLowerCase()}>{selectedAsset.severity}</strong></div>
                  <button className={mitigatedIds.includes(selectedAsset.id) ? 'mitigate active' : 'mitigate'} onClick={toggleMitigation}>
                    {mitigatedIds.includes(selectedAsset.id) ? <ShieldCheck size={16} /> : <Zap size={16} />}
                    {mitigatedIds.includes(selectedAsset.id) ? 'Mitigation active' : 'Apply mitigation'}
                  </button>
                </div>
              </div>

              <aside className="right-column">
                <section className="panel alerts-panel">
                  <div className="panel-header compact">
                    <div><h2>Live alerts</h2><p>{criticalCount} require attention</p></div>
                    <button onClick={() => setActiveNav('Alerts')}>View all</button>
                  </div>
                  <div className="alert-list">
                    {alerts.map((alert) => (
                      <button key={alert.time} className="alert-row">
                        <span className={`alert-severity ${alert.severity.toLowerCase()}`}><AlertTriangle size={14} /></span>
                        <span className="alert-copy"><strong>{alert.title}</strong><small>{alert.asset} · {alert.time}</small></span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="panel trend-panel">
                  <div className="panel-header compact">
                    <div><h2>Risk trend</h2><p>Last 7 days</p></div>
                    <span className="trend-badge">↓ 8.2%</span>
                  </div>
                  <div className="chart">
                    <div className="chart-lines"><i /><i /><i /><i /></div>
                    <svg viewBox="0 0 260 110" role="img" aria-label="Risk trend decreased over seven days">
                      <defs>
                        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity=".28" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M8,82 C28,70 40,76 58,62 C76,48 90,58 108,43 C126,29 140,52 158,38 C178,22 198,33 215,22 C230,14 245,20 252,10 L252,110 L8,110 Z" fill="url(#chartFill)" />
                      <path d="M8,82 C28,70 40,76 58,62 C76,48 90,58 108,43 C126,29 140,52 158,38 C178,22 198,33 215,22 C230,14 245,20 252,10" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                  </div>
                </section>
              </aside>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default App
