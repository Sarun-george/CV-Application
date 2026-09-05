function WorkExp({ formData, handleChange }) {
  return (
    <div>
      <div className="work-exp">
        <h3>Work Experience</h3>

        <label htmlFor="company">Company:</label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Company"
        />

        <label htmlFor="position">Position:</label>
        <input
          type="text"
          id="position"
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder="Position"
        />

        <label htmlFor="responsibilities">Responsibilities:</label>
        <textarea
          id="responsibilities"
          name="responsibilities"
          value={formData.responsibilities}
          onChange={handleChange}
          placeholder="Responsibilities"
        ></textarea>

        <label htmlFor="start-date">Start Date:</label>
        <input
          type="date"
          id="start-date"
          name="startdate"
          value={formData.startdate}
          onChange={handleChange}
          placeholder="Start Date"
        />

        <label htmlFor="end-date">End Date:</label>
        <input
          type="date"
          id="end-date"
          name="enddate"
          value={formData.enddate}
          onChange={handleChange}
          placeholder="End Date"
        />
      </div>
    </div>
  );
}

export default WorkExp;
