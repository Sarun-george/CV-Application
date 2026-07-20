function WorkExp() {
  return (
    <div>
      <div className="work-exp">
      <h3>Work Experience</h3>
      
        <label htmlFor="company">Company:</label>
        <input type="text" id="company" name="company" />
       
        <label htmlFor="position">Position:</label>
        <input type="text" id="position" name="position" />
        
        <label htmlFor="responsibilities">Responsibilities:</label>
        <textarea id="responsibilities" name="responsibilities"></textarea>

        <label htmlFor="start-date">Start Date:</label>
        <input type="date" id="start-date" name="start-date" />

        <label htmlFor="end-date">End Date:</label>
        <input type="date" id="end-date" name="end-date" />
        
      </div>
    </div>
  );
}

export default WorkExp;