import { Link, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Teams from './components/Teams.jsx';
import Users from './components/Users.jsx';
import Workouts from './components/Workouts.jsx';
import './App.css';

function HomePage() {
  return (
    <div className="container py-4">
      <div className="p-4 p-md-5 mb-4 bg-light rounded-3">
        <h1 className="display-6 fw-bold">OctoFit Tracker</h1>
        <p className="lead">A modern multi-tier fitness experience for teams, workouts, and leaderboards.</p>
        <p className="text-muted">
          Define VITE_CODESPACE_NAME in .env.local to use Codespaces URLs such as https://&lt;name&gt;-8000.app.github.dev/api/users/.
        </p>
      </div>
      <div className="row g-3">
        <div className="col-md-4"><div className="card h-100"><div className="card-body"><h2 className="h5">Users</h2><p className="text-muted">Explore members and profile data.</p><Link className="btn btn-outline-primary btn-sm" to="/users">Open users</Link></div></div></div>
        <div className="col-md-4"><div className="card h-100"><div className="card-body"><h2 className="h5">Teams</h2><p className="text-muted">See groups and goals.</p><Link className="btn btn-outline-primary btn-sm" to="/teams">Open teams</Link></div></div></div>
        <div className="col-md-4"><div className="card h-100"><div className="card-body"><h2 className="h5">Activities</h2><p className="text-muted">Review recent activity sessions.</p><Link className="btn btn-outline-primary btn-sm" to="/activities">Open activities</Link></div></div></div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">OctoFit</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/users">Users</Link>
            <Link className="nav-link" to="/teams">Teams</Link>
            <Link className="nav-link" to="/activities">Activities</Link>
            <Link className="nav-link" to="/leaderboard">Leaderboard</Link>
            <Link className="nav-link" to="/workouts">Workouts</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}

export default App
