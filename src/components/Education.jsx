function Education({ formData, handleChange }) {
  return (
    <div>
      <div className="education">
        <h3>Education</h3>

        <label htmlFor="degree">Title of Study:</label>
        <input
          type="text"
          id="degree"
          name="degree"
          value={formData.degree}
          onChange={handleChange}
          placeholder="Title of Study"
          
        />

        <label htmlFor="institution">School:</label>
        <input
          type="text"
          id="institution"
          name="institution"
          value={formData.institution}
          onChange={handleChange}
          placeholder="School"
          
        />

        <label htmlFor="year">Date of Study:</label>
        <input
          type="text"
          id="year"
          name="year"
          value={formData.year}
          onChange={handleChange}
          placeholder="Date of Study"
          
        />
      </div>
    </div>
  );
}

export default Education;
