import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <div className="topnav">
        <Link to="/">CV Application</Link>
      </div>
      <div className="app">
        <aside className="sidebar">
          <nav>
            <ul>
              <li>
                <Link to="/cv_form">Create CV</Link>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="main-content">
          <h1>Welcome</h1>
          <div className="home-content"></div>
        </main>
      </div>
    </div>
  );
}

export default Home;
