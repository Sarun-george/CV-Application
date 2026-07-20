function Education() {
  return (
    <div>
      <div className="education">
        <h3>Education</h3>
        <form>
          <label htmlFor="degree">Title of Study:</label>
          <input type="text" id="degree" name="degree" required />

          <label htmlFor="institution">School:</label>
          <input type="text" id="institution" name="institution" required />

          <label htmlFor="year">Date of Study:</label>
          <input type="text" id="year" name="year" required />
        </form>
      </div>
    </div>
  );
}

export default Education;
