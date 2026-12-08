import './App.css'
import { TenantDashboard } from './components/TenantDashboard'
import { LandlordDashboard } from './components/LandlordDashboard'
import Login from './components/Login'
import Register from './components/Register'
import { Routes, Route, Link } from 'react-router-dom'

function App() {
  const tenant = "Alex"
  const landLord = "Mohamed"

  return (
    <>
      <header className="main-header">
        <h1>RentEasy</h1>

        <nav className="nav-menu">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          {/* <Link to="/register/sample-token-123">Register</Link> */}
          <Link to="/tenant-dashboard">Tenant Dashboard</Link>
          <Link to="/landlord-dashboard">Landlord Dashboard</Link>
        </nav>

      </header>

      <main className="content-container">
        <Routes>

          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="register/:token" element={<Register />} />
          <Route path="tenant-dashboard" element={
            <TenantDashboard
              name={tenant}
            />
          } />

          <Route path="landlord-dashboard" element={
            <LandlordDashboard
              name={landLord}
            />
          } />

          <Route path="*" element={
            <div className="error-page">
              <h2>404 - Page Not Found</h2>
            </div>
          } />

        </Routes>
      </main>
    </>
  )
}


export default App
