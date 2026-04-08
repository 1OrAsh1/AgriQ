import { NavLink, Route, Routes } from 'react-router-dom'
import { AlertsPage } from './pages/AlertsPage'
import { SitesPage } from './pages/SitesPage'
import logo from './assets/AgriQ-logo.png'

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__row">
          <div className="topbar__brand">
            <img className="AgriQ-logo" src={logo} alt="agriQ logo" />
            <div className="brand-copy">
              <div className="brand-title">Operator Dashboard</div>
              <div className="brand-subtitle">Emek Hefer • Wheat storage cell</div>
            </div>
          </div>

          <nav className="topbar__nav" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) => ['navlink', isActive ? 'active' : ''].join(' ')}
            >
              Sites
            </NavLink>
            <NavLink
              to="/alerts"
              className={({ isActive }) => ['navlink', isActive ? 'active' : ''].join(' ')}
            >
              Alerts
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<SitesPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
