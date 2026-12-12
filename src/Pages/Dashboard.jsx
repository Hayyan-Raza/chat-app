import logo from "../assets/logo_mascot.png";
import mascot from "../assets/mascot-head.png";
import "../css/Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      {/* Top Navbar */}
      <nav className="top-navbar">
        <div className="top-navbar-inner">
          <a className="navbar-brand" href="#">
            <img src={logo} className="brand-logo" alt="Logo" />
          </a>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><input type="text" placeholder="Search..." /></li>
          </ul>
        </div>
      </nav>

      {/* Bottom Area: Narrow Sidebar Rail + Main Content */}
      <div className="dashboard-body">
        <aside className="sidebar-rail">
          {/* Top Icon Group */}
          <ul className="sidebar-top">
            <li className="nav-item active">
              <a href="#" className="icon-btn mascot-btn">
                <img src={mascot} className="mascot-icon" alt="Mascot" />
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="icon-btn" title="Layers">📚</a>
            </li>
            <li className="nav-item">
              <a href="#" className="icon-btn" title="Chat">💬</a>
            </li>
            <li className="nav-item">
              <a href="#" className="icon-btn add-btn" title="Add">+</a>
            </li>
          </ul>

          {/* Bottom Icon Group */}
          <ul className="sidebar-bottom">
            <li className="nav-item">
              <a href="#" className="icon-btn plain-btn" title="Search">🔍</a>
            </li>
            <li className="nav-item">
              <a href="#" className="icon-btn plain-btn" title="Settings">⚙️</a>
            </li>
          </ul>
        </aside>

        <main className="main-content">
          {/* Your dashboard cards/content go here */}
        </main>
      </div>
    </div>
  );
}
