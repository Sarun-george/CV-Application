import { Link } from "react-router-dom";

function Home({ cvData }) {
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
          <div className="home-content">
            {cvData && (
              <div className="cv-data">
                <Link to="/cv_form" className="cv-edit">
                  Edit CV
                </Link>
                <div>
                <h1>{cvData.name}</h1>
                <p><span className="cv-label">Email:</span> {cvData.email}</p>
                <p><span className="cv-label">Phone:</span> {cvData.phone}</p>
                <hr />
                <p><span className="cv-label">Title of Study:</span> {cvData.degree}</p>
                <p><span className="cv-label">School:</span> {cvData.institution}</p>
                <p><span className="cv-label">Date of Study:</span> {cvData.year}</p>
                <hr />
                <p><span className="cv-label">Company:</span> {cvData.company}</p>
                <p><span className="cv-label">Position:</span> {cvData.position}</p>
                <p><span className="cv-label">Responsibilities:</span> {cvData.responsibilities}</p>
                <p><span className="cv-label">Start Date:</span> {cvData.startdate}</p>
                <p><span className="cv-label">End Date:</span> {cvData.enddate}</p>
                </div>
              </div>

             
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Home;
