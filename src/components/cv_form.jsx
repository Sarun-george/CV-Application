import { Link } from "react-router-dom";

import GeneralInfo from "./General_info";
import Education from "./Education";
import WorkExp from "./Work_exp";

function Cv_Form() {
  return (
    <div>
      <div className="topnav">
        <Link to="/">
          CV Application
        </Link>
      </div>
      <h1 className="cv-form-title">Create Your CV</h1>
      <div className="cv-form">
        <form>
          <GeneralInfo />
          <Education />
          <WorkExp />
          <button className="cv-submit" type="submit">
            Generate CV
          </button>
        </form>
      </div>
    </div>
  );
}

export default Cv_Form;
