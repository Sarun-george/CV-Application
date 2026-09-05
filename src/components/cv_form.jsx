import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import GeneralInfo from "./General_info";
import Education from "./Education";
import WorkExp from "./Work_exp";

function Cv_Form({ cvData, setCvData }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(
    cvData || {
      name: "",
      email: "",
      phone: "",
      degree: "",
      institution: "",
      year: "",
      company: "",
      position: "",
      responsibilities: "",
      startdate: "",
      enddate: "",
    },
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setCvData(formData);

    navigate("/");
  }

  return (
    <div>
      <div className="topnav">
        <Link to="/">CV Application</Link>
      </div>
      <h1 className="cv-form-title">Create Your CV</h1>
      <div className="cv-form">
        <form onSubmit={handleSubmit}>
          <GeneralInfo formData={formData} handleChange={handleChange} />
          <Education formData={formData} handleChange={handleChange} />
          <WorkExp formData={formData} handleChange={handleChange} />
          <button className="cv-submit" type="submit">
            Generate CV
          </button>
        </form>
      </div>
    </div>
  );
}

export default Cv_Form;
