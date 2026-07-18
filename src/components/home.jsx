function Home() {
  return (
    <div>
      <div className="topnav">
        <a className="active" href="#home.jsx">
          CV Application
        </a>
      </div>
      <div className="app">
        <aside className="sidebar">
          <nav>
            <ul>
              <li>
                <a href="#cv_form.jsx">Create CV</a>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="main-content">
          <h1>Welcome</h1>
          <p>This is the main content area.</p>
        </main>
      </div>
    </div>
  );
}

export default Home;
