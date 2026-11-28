
function Dashboard({ onEditMeasurements, onFindSize, onViewHistory, onLogout }) {
  return (
    <div className="dashboard-page">

      <nav className="dashboard-nav">
        <h2 className="brand-logo">UniversalFit<span>.</span></h2>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </nav>

      <main className="dashboard-content">

        <section className="welcome-section">
          <p className="eyebrow">YOUR PERSONAL STYLE COMPANION</p>
          <h1>Find your perfect fit.</h1>
          <p>
            Welcome to UniversalFit. Discover clothing sizes
            that match your measurements across brands.
          </p>
        </section>

        <section className="dashboard-heading">
          <div>
            <p className="eyebrow">YOUR SPACE</p>
            <h2>Dashboard</h2>
          </div>
        </section>

        <section className="dashboard-cards">

          <div className="dashboard-card">
            <span className="card-number">01</span>
            <h3>My Measurements</h3>
            <p>
              Keep your body measurements updated
              for accurate size recommendations.
            </p>
            <button onClick={onEditMeasurements}>
              Edit Measurements →
            </button>
          </div>

          <div className="dashboard-card featured-card">
            <span className="card-number">02</span>
            <h3>Find My Size</h3>
            <p>
              Discover your ideal clothing size
              using your measurements and brand size charts.
            </p>
            <button onClick={onFindSize}>
              Find My Size →
            </button>
          </div>

          <div className="dashboard-card">
            <span className="card-number">03</span>
            <h3>Recommendation History</h3>
            <p>
              Revisit your previous recommendations
              and compare sizes across brands.
            </p>
            <button onClick={onViewHistory}>
              View History →
            </button>
          </div>

        </section>

        <footer className="dashboard-footer">
          <p>UNIVERSALFIT © 2026</p>
          <p>Fit better. Shop smarter.</p>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
